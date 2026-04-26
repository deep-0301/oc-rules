// ATU Local 279 Rules Assistant — App Logic

const $ = id => document.getElementById(id);
const messages   = $('messages');
const userInput  = $('user-input');
const sendBtn    = $('send-btn');
const clearBtn   = $('clear-btn');
const apiKeyEl   = $('api-key');
const toggleKey  = $('toggle-key');
const saveKeyBtn = $('save-key-btn');
const keyStatus  = $('key-status');
const chatTitle  = $('chat-title');
const chatSub    = $('chat-subtitle');
const navBtns    = document.querySelectorAll('.nav-btn');
const quickBtns  = document.querySelectorAll('.quick-btn');

let conversationHistory = [];
let currentTopic = 'general';
let isStreaming = false;

// ── API Key ─────────────────────────────────────────────────────────────────

function loadKey() {
  const k = localStorage.getItem('atu279_api_key');
  if (k) {
    apiKeyEl.value = k;
    showKeyStatus('Key loaded', 'ok');
  }
}

function saveKey() {
  const k = apiKeyEl.value.trim();
  if (!k.startsWith('sk-ant-')) {
    showKeyStatus('Key must start with sk-ant-', 'err');
    return;
  }
  localStorage.setItem('atu279_api_key', k);
  showKeyStatus('Key saved!', 'ok');
  updateSendBtn();
}

function showKeyStatus(msg, type) {
  keyStatus.textContent = msg;
  keyStatus.className = type;
  if (type === 'ok') setTimeout(() => { keyStatus.textContent = ''; keyStatus.className = ''; }, 3000);
}

function getKey() { return localStorage.getItem('atu279_api_key') || ''; }

function updateSendBtn() {
  const hasKey  = getKey().length > 0;
  const hasText = userInput.value.trim().length > 0;
  sendBtn.disabled = !hasKey || !hasText || isStreaming;
}

toggleKey.addEventListener('click', () => {
  apiKeyEl.type = apiKeyEl.type === 'password' ? 'text' : 'password';
});
saveKeyBtn.addEventListener('click', saveKey);
apiKeyEl.addEventListener('keydown', e => { if (e.key === 'Enter') saveKey(); });
apiKeyEl.addEventListener('input', updateSendBtn);

// ── Topic nav ────────────────────────────────────────────────────────────────

navBtns.forEach(btn => {
  btn.addEventListener('click', () => {
    navBtns.forEach(b => b.classList.remove('active'));
    btn.classList.add('active');
    currentTopic = btn.dataset.topic;
    const ctx = TOPIC_CONTEXTS[currentTopic];
    chatTitle.textContent = ctx.title;
    chatSub.textContent   = ctx.subtitle;
  });
});

// ── Messages ─────────────────────────────────────────────────────────────────

function addMessage(role, text) {
  const wrap = document.createElement('div');
  wrap.className = `message ${role}`;

  const avatar = document.createElement('div');
  avatar.className = 'avatar';
  avatar.textContent = role === 'ai' ? '279' : 'YOU';

  const bubble = document.createElement('div');
  bubble.className = 'bubble';

  if (role === 'ai') {
    bubble.innerHTML = markdownToHtml(text);
  } else {
    bubble.textContent = text;
  }

  wrap.appendChild(avatar);
  wrap.appendChild(bubble);
  messages.appendChild(wrap);
  messages.scrollTop = messages.scrollHeight;
  return bubble;
}

function addTyping() {
  const wrap = document.createElement('div');
  wrap.className = 'message ai typing';
  wrap.id = 'typing-indicator';

  const avatar = document.createElement('div');
  avatar.className = 'avatar';
  avatar.textContent = '279';

  const bubble = document.createElement('div');
  bubble.className = 'bubble';
  bubble.innerHTML = '<div class="dots"><div class="dot"></div><div class="dot"></div><div class="dot"></div></div>';

  wrap.appendChild(avatar);
  wrap.appendChild(bubble);
  messages.appendChild(wrap);
  messages.scrollTop = messages.scrollHeight;
  return wrap;
}

function removeTyping() {
  const el = $('typing-indicator');
  if (el) el.remove();
}

function clearWelcomeCard() {
  const card = document.querySelector('.welcome-card');
  if (card) card.remove();
}

// ── Simple markdown renderer ─────────────────────────────────────────────────

function markdownToHtml(text) {
  return text
    // code blocks
    .replace(/```[\w]*\n?([\s\S]*?)```/g, (_, c) => `<pre><code>${escHtml(c.trim())}</code></pre>`)
    // inline code
    .replace(/`([^`]+)`/g, (_, c) => `<code>${escHtml(c)}</code>`)
    // headings
    .replace(/^#### (.+)$/gm, '<h4>$1</h4>')
    .replace(/^### (.+)$/gm, '<h3>$1</h3>')
    .replace(/^## (.+)$/gm, '<h3>$1</h3>')
    // bold
    .replace(/\*\*(.+?)\*\*/g, '<strong>$1</strong>')
    // italic
    .replace(/\*(.+?)\*/g, '<em>$1</em>')
    // horizontal rule
    .replace(/^---$/gm, '<hr>')
    // bullet lists
    .replace(/^\s*[-•]\s+(.+)$/gm, '<li>$1</li>')
    .replace(/(<li>.*<\/li>\n?)+/g, m => `<ul>${m}</ul>`)
    // numbered lists
    .replace(/^\d+\.\s+(.+)$/gm, '<li>$1</li>')
    // paragraphs
    .replace(/\n{2,}/g, '</p><p>')
    .replace(/^(?!<[a-z])/gm, '')
    .trim();
}

function escHtml(s) {
  return s.replace(/&/g,'&amp;').replace(/</g,'&lt;').replace(/>/g,'&gt;');
}

// ── Claude API call ──────────────────────────────────────────────────────────

async function sendMessage(userText) {
  if (isStreaming) return;
  const key = getKey();
  if (!key) { showKeyStatus('Please save your API key first', 'err'); return; }

  isStreaming = true;
  clearWelcomeCard();

  conversationHistory.push({ role: 'user', content: userText });
  addMessage('user', userText);

  const typingEl = addTyping();
  sendBtn.disabled = true;
  userInput.value = '';
  autoResize();

  try {
    const response = await fetch('https://api.anthropic.com/v1/messages', {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        'x-api-key': key,
        'anthropic-version': '2023-06-01',
        'anthropic-dangerous-direct-browser-access': 'true'
      },
      body: JSON.stringify({
        model: 'claude-haiku-4-5-20251001',
        max_tokens: 1024,
        system: ATU_SYSTEM_PROMPT,
        messages: conversationHistory
      })
    });

    if (!response.ok) {
      const err = await response.json().catch(() => ({}));
      const msg = err?.error?.message || `API error ${response.status}`;
      throw new Error(msg);
    }

    const data = await response.json();
    const assistantText = data.content?.[0]?.text || 'No response received.';

    removeTyping();
    conversationHistory.push({ role: 'assistant', content: assistantText });
    addMessage('ai', assistantText);

  } catch (err) {
    removeTyping();
    const errMsg = err.message.includes('401')
      ? 'Invalid API key. Please check and re-save your key.'
      : err.message.includes('429')
      ? 'Rate limit reached. Please wait a moment and try again.'
      : `Error: ${err.message}`;
    addMessage('ai', `⚠️ ${errMsg}`);
  } finally {
    isStreaming = false;
    updateSendBtn();
    messages.scrollTop = messages.scrollHeight;
  }
}

// ── Input handling ───────────────────────────────────────────────────────────

function autoResize() {
  userInput.style.height = 'auto';
  userInput.style.height = Math.min(userInput.scrollHeight, 160) + 'px';
}

userInput.addEventListener('input', () => { autoResize(); updateSendBtn(); });

userInput.addEventListener('keydown', e => {
  if (e.key === 'Enter' && !e.shiftKey) {
    e.preventDefault();
    const text = userInput.value.trim();
    if (text && !sendBtn.disabled) sendMessage(text);
  }
});

sendBtn.addEventListener('click', () => {
  const text = userInput.value.trim();
  if (text) sendMessage(text);
});

quickBtns.forEach(btn => {
  btn.addEventListener('click', () => {
    const prompt = btn.dataset.prompt;
    userInput.value = prompt;
    autoResize();
    updateSendBtn();
    sendMessage(prompt);
  });
});

clearBtn.addEventListener('click', () => {
  conversationHistory = [];
  messages.innerHTML = '';
  const card = document.createElement('div');
  card.className = 'welcome-card';
  card.innerHTML = `
    <div class="welcome-icon">279</div>
    <h2>ATU Local 279 Rules Assistant</h2>
    <p>Ask me anything about the collective agreement — general rules, spare board rules, wages, scheduling, discipline, and more.</p>
    <div class="quick-prompts">
      <button class="quick-btn" data-prompt="What are the spare board rules?">Spare board rules</button>
      <button class="quick-btn" data-prompt="How does the call-in process work for spare operators?">Call-in process</button>
      <button class="quick-btn" data-prompt="What are the current wage rates and increases?">Wage rates</button>
      <button class="quick-btn" data-prompt="What are the rules around overtime?">Overtime rules</button>
      <button class="quick-btn" data-prompt="How does discipline and grievance procedure work?">Grievance procedure</button>
      <button class="quick-btn" data-prompt="What are the vacation entitlements?">Vacation entitlements</button>
    </div>
  `;
  messages.appendChild(card);
  // Re-bind quick buttons
  card.querySelectorAll('.quick-btn').forEach(btn => {
    btn.addEventListener('click', () => {
      const prompt = btn.dataset.prompt;
      userInput.value = prompt;
      autoResize();
      updateSendBtn();
      sendMessage(prompt);
    });
  });
});

// ── Init ─────────────────────────────────────────────────────────────────────
loadKey();
updateSendBtn();
userInput.focus();
