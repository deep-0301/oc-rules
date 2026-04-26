// ATU Local 279 Rules Assistant — No API key required

const $ = id => document.getElementById(id);
const messages  = $('messages');
const userInput = $('user-input');
const sendBtn   = $('send-btn');
const clearBtn  = $('clear-btn');
const chatTitle = $('chat-title');
const chatSub   = $('chat-subtitle');
const navBtns   = document.querySelectorAll('.nav-btn');

let isTyping = false;

// ── Topic nav ────────────────────────────────────────────────────────────────

navBtns.forEach(btn => {
  btn.addEventListener('click', () => {
    navBtns.forEach(b => b.classList.remove('active'));
    btn.classList.add('active');
    const ctx = TOPIC_CONTEXTS[btn.dataset.topic];
    chatTitle.textContent = ctx.title;
    chatSub.textContent   = ctx.subtitle;
  });
});

// ── Messages ─────────────────────────────────────────────────────────────────

function addMessage(role, html) {
  const wrap = document.createElement('div');
  wrap.className = `message ${role}`;

  const avatar = document.createElement('div');
  avatar.className = 'avatar';
  avatar.textContent = role === 'ai' ? '279' : 'YOU';

  const bubble = document.createElement('div');
  bubble.className = 'bubble';
  bubble.innerHTML = role === 'ai' ? html : escHtml(html);

  wrap.appendChild(avatar);
  wrap.appendChild(bubble);
  messages.appendChild(wrap);
  messages.scrollTop = messages.scrollHeight;
  return bubble;
}

function addTypingIndicator() {
  const wrap = document.createElement('div');
  wrap.className = 'message ai typing';
  wrap.id = 'typing-ind';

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
}

function removeTypingIndicator() {
  const el = $('typing-ind');
  if (el) el.remove();
}

function clearWelcomeCard() {
  const c = document.querySelector('.welcome-card');
  if (c) c.remove();
}

// ── Markdown renderer ────────────────────────────────────────────────────────

function renderMarkdown(text) {
  return text
    .replace(/\*\*(.+?)\*\*/g, '<strong>$1</strong>')
    .replace(/`([^`]+)`/g, '<code>$1</code>')
    // Table rows
    .replace(/^\|(.+)\|$/gm, (_, row) => {
      const cells = row.split('|').map(c => c.trim());
      return '<tr>' + cells.map(c => c.match(/^[-:]+$/) ? '' : `<td>${c}</td>`).join('') + '</tr>';
    })
    .replace(/(<tr>.*<\/tr>\n?)+/g, m => `<table>${m}</table>`)
    // Headings
    .replace(/^#### (.+)$/gm, '<h4>$1</h4>')
    .replace(/^### (.+)$/gm, '<h3>$1</h3>')
    // Bullet lists
    .replace(/^\s*[-•]\s+(.+)$/gm, '<li>$1</li>')
    .replace(/(<li>[\s\S]*?<\/li>\n?)+/g, m => `<ul>${m}</ul>`)
    // Numbered lists
    .replace(/^\d+\.\s+(.+)$/gm, '<li>$1</li>')
    // Line breaks to paragraphs
    .replace(/\n{2,}/g, '</p><p>')
    .trim();
}

function escHtml(s) {
  return s.replace(/&/g,'&amp;').replace(/</g,'&lt;').replace(/>/g,'&gt;');
}

function formatAnswer(entry) {
  return `<h3>${entry.title}</h3><p>${renderMarkdown(entry.answer)}</p>`;
}

// ── Handle query ─────────────────────────────────────────────────────────────

function handleQuery(query) {
  if (isTyping) return;
  isTyping = true;

  clearWelcomeCard();
  addMessage('user', query);
  addTypingIndicator();
  updateSendBtn();

  // Simulate a short thinking delay for natural feel
  setTimeout(() => {
    removeTypingIndicator();
    const result = searchKB(query);
    const html = result ? formatAnswer(result) : `<p>${renderMarkdown(getFallback(query))}</p>`;
    addMessage('ai', html);
    isTyping = false;
    updateSendBtn();
  }, 600);
}

// ── Input ─────────────────────────────────────────────────────────────────────

function updateSendBtn() {
  sendBtn.disabled = isTyping || userInput.value.trim().length === 0;
}

function autoResize() {
  userInput.style.height = 'auto';
  userInput.style.height = Math.min(userInput.scrollHeight, 160) + 'px';
}

userInput.addEventListener('input', () => { autoResize(); updateSendBtn(); });

userInput.addEventListener('keydown', e => {
  if (e.key === 'Enter' && !e.shiftKey) {
    e.preventDefault();
    const t = userInput.value.trim();
    if (t && !sendBtn.disabled) { userInput.value = ''; autoResize(); handleQuery(t); }
  }
});

sendBtn.addEventListener('click', () => {
  const t = userInput.value.trim();
  if (t) { userInput.value = ''; autoResize(); handleQuery(t); }
});

// ── Quick prompts ─────────────────────────────────────────────────────────────

function bindQuickBtns(container) {
  container.querySelectorAll('.quick-btn').forEach(btn => {
    btn.addEventListener('click', () => handleQuery(btn.dataset.prompt));
  });
}

bindQuickBtns(document);

// ── Clear ────────────────────────────────────────────────────────────────────

clearBtn.addEventListener('click', () => {
  messages.innerHTML = '';
  const card = buildWelcomeCard();
  messages.appendChild(card);
  bindQuickBtns(card);
});

function buildWelcomeCard() {
  const div = document.createElement('div');
  div.className = 'welcome-card';
  div.innerHTML = `
    <div class="welcome-icon">279</div>
    <h2>ATU Local 279 Rules Assistant</h2>
    <p>Ask me anything about the collective agreement — general rules, spare board, wages, scheduling, discipline, and more. <strong>No login required.</strong></p>
    <div class="quick-prompts">
      <button class="quick-btn" data-prompt="What are the spare board rules?">Spare board rules</button>
      <button class="quick-btn" data-prompt="How does the call-in order work for spare operators?">Call-in order</button>
      <button class="quick-btn" data-prompt="What are the wage increases in the new contract?">Wage increases</button>
      <button class="quick-btn" data-prompt="How does overtime work?">Overtime rules</button>
      <button class="quick-btn" data-prompt="How does the grievance procedure work?">Grievance procedure</button>
      <button class="quick-btn" data-prompt="What are my vacation entitlements?">Vacation entitlements</button>
      <button class="quick-btn" data-prompt="How does the run pick work?">Run pick / bid</button>
      <button class="quick-btn" data-prompt="What happens if I am being disciplined?">Discipline process</button>
    </div>`;
  return div;
}

// ── Nav topic subtitles ───────────────────────────────────────────────────────

navBtns.forEach(btn => {
  btn.addEventListener('click', () => {
    const topic = btn.dataset.topic;
    const prompts = {
      spare:       "Try: spare board rules, call-in order, mandatory assignment",
      wages:       "Try: wage increases, overtime pay, holiday pay",
      scheduling:  "Try: run pick, split run, vacation, rest days",
      discipline:  "Try: grievance procedure, discipline process, steward",
      general:     "Try: seniority, probation, leave of absence, benefits"
    };
    chatSub.textContent = prompts[topic] || 'Ask anything about ATU Local 279';
  });
});

// ── Init ──────────────────────────────────────────────────────────────────────
updateSendBtn();
userInput.focus();
