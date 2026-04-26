// ATU Local 279 Rules Assistant

document.addEventListener('DOMContentLoaded', () => {

  const messagesEl = document.getElementById('messages');
  const userInput  = document.getElementById('user-input');
  const sendBtn    = document.getElementById('send-btn');
  const clearBtn   = document.getElementById('clear-btn');
  const chatTitle  = document.getElementById('chat-title');
  const chatSub    = document.getElementById('chat-subtitle');
  const navBtns    = document.querySelectorAll('.nav-btn');

  let isTyping = false;

  // ── Event delegation — catches ALL .quick-btn clicks (static + dynamic) ──

  document.addEventListener('click', e => {
    const btn = e.target.closest('.quick-btn');
    if (btn && btn.dataset.prompt) {
      handleQuery(btn.dataset.prompt);
    }
  });

  // ── Send button ──────────────────────────────────────────────────────────

  sendBtn.addEventListener('click', () => {
    const text = userInput.value.trim();
    if (text && !isTyping) {
      userInput.value = '';
      autoResize();
      handleQuery(text);
    }
  });

  userInput.addEventListener('keydown', e => {
    if (e.key === 'Enter' && !e.shiftKey) {
      e.preventDefault();
      const text = userInput.value.trim();
      if (text && !isTyping) {
        userInput.value = '';
        autoResize();
        handleQuery(text);
      }
    }
  });

  userInput.addEventListener('input', () => {
    autoResize();
    updateSendBtn();
  });

  // ── Nav buttons ──────────────────────────────────────────────────────────

  const topicHints = {
    general:     'Ask anything about ATU Local 279 collective agreement',
    spare:       'Try: spare board rules, call-in order, mandatory assignment',
    wages:       'Try: wage increases, overtime pay, statutory holidays',
    scheduling:  'Try: run pick, split run, vacation, rest days',
    discipline:  'Try: grievance procedure, discipline steps, steward rights'
  };

  const topicTitles = {
    general:    'General Rules',
    spare:      'Spare Rules',
    wages:      'Wages & Benefits',
    scheduling: 'Scheduling',
    discipline: 'Discipline'
  };

  navBtns.forEach(btn => {
    btn.addEventListener('click', () => {
      navBtns.forEach(b => b.classList.remove('active'));
      btn.classList.add('active');
      const topic = btn.dataset.topic;
      chatTitle.textContent = topicTitles[topic] || 'Rules';
      chatSub.textContent   = topicHints[topic]  || '';
    });
  });

  // ── Clear button ─────────────────────────────────────────────────────────

  clearBtn.addEventListener('click', () => {
    messagesEl.innerHTML = '';
    messagesEl.appendChild(buildWelcomeCard());
  });

  // ── Core query handler ───────────────────────────────────────────────────

  function handleQuery(query) {
    if (isTyping) return;
    isTyping = true;

    removeWelcomeCard();
    appendMessage('user', escHtml(query));
    appendTyping();
    updateSendBtn();

    setTimeout(() => {
      removeTyping();
      const entry  = searchKB(query);
      const html   = entry ? formatEntry(entry) : formatFallback(query);
      appendMessage('ai', html);
      isTyping = false;
      updateSendBtn();
    }, 500);
  }

  // ── DOM helpers ──────────────────────────────────────────────────────────

  function appendMessage(role, innerHtml) {
    const wrap   = document.createElement('div');
    wrap.className = `message ${role}`;

    const avatar = document.createElement('div');
    avatar.className = 'avatar';
    avatar.textContent = role === 'ai' ? '279' : 'YOU';

    const bubble = document.createElement('div');
    bubble.className = 'bubble';
    bubble.innerHTML = innerHtml;

    wrap.appendChild(avatar);
    wrap.appendChild(bubble);
    messagesEl.appendChild(wrap);
    messagesEl.scrollTop = messagesEl.scrollHeight;
  }

  function appendTyping() {
    const wrap   = document.createElement('div');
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
    messagesEl.appendChild(wrap);
    messagesEl.scrollTop = messagesEl.scrollHeight;
  }

  function removeTyping() {
    const el = document.getElementById('typing-ind');
    if (el) el.remove();
  }

  function removeWelcomeCard() {
    const el = document.querySelector('.welcome-card');
    if (el) el.remove();
  }

  function buildWelcomeCard() {
    const div = document.createElement('div');
    div.className = 'welcome-card';
    div.innerHTML = `
      <div class="welcome-icon">279</div>
      <h2>ATU Local 279 Rules Assistant</h2>
      <p>Ask anything about the collective agreement — spare board, wages, scheduling, discipline, and more. <strong>No login required.</strong></p>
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

  // ── Formatting helpers ───────────────────────────────────────────────────

  function formatEntry(entry) {
    return '<h3>' + escHtml(entry.title) + '</h3>' + md(entry.answer);
  }

  function formatFallback(query) {
    return md(getFallback(query));
  }

  // Simple, robust markdown → HTML
  function md(text) {
    const lines = text.split('\n');
    let html = '';
    let inList = false;

    for (let i = 0; i < lines.length; i++) {
      let line = lines[i];

      // Inline: bold, code
      line = line.replace(/\*\*(.+?)\*\*/g, '<strong>$1</strong>');
      line = line.replace(/`([^`]+)`/g, '<code>$1</code>');

      // Table row
      if (/^\|.+\|$/.test(line)) {
        const cells = line.split('|').filter(c => c.trim() !== '');
        // Skip separator rows like |---|---|
        if (cells.every(c => /^[-:\s]+$/.test(c.trim()))) continue;
        if (!inList) { html += '<table>'; inList = 'table'; }
        html += '<tr>' + cells.map(c => `<td>${c.trim()}</td>`).join('') + '</tr>';
        continue;
      }

      // Close table
      if (inList === 'table') { html += '</table>'; inList = false; }

      // Bullet list item
      if (/^\s*[-•]\s+/.test(line)) {
        const content = line.replace(/^\s*[-•]\s+/, '');
        if (!inList) { html += '<ul>'; inList = 'ul'; }
        html += `<li>${content}</li>`;
        continue;
      }

      // Numbered list item
      if (/^\d+\.\s+/.test(line)) {
        const content = line.replace(/^\d+\.\s+/, '');
        if (inList !== 'ol') {
          if (inList) html += `</${inList}>`;
          html += '<ol>'; inList = 'ol';
        }
        html += `<li>${content}</li>`;
        continue;
      }

      // Close any open list
      if (inList && inList !== 'table') { html += `</${inList}>`; inList = false; }

      // Headings
      if (/^###\s/.test(line))  { html += `<h3>${line.replace(/^###\s/, '')}</h3>`; continue; }
      if (/^##\s/.test(line))   { html += `<h3>${line.replace(/^##\s/, '')}</h3>`; continue; }
      if (/^#\s/.test(line))    { html += `<h3>${line.replace(/^#\s/, '')}</h3>`; continue; }

      // Horizontal rule
      if (/^---+$/.test(line.trim())) { html += '<hr>'; continue; }

      // Blank line
      if (line.trim() === '') { html += '<br>'; continue; }

      // Regular line
      html += `<p>${line}</p>`;
    }

    // Close any still-open list
    if (inList && inList !== false) html += `</${inList}>`;

    return html;
  }

  function escHtml(s) {
    return String(s)
      .replace(/&/g, '&amp;')
      .replace(/</g, '&lt;')
      .replace(/>/g, '&gt;')
      .replace(/"/g, '&quot;');
  }

  // ── Misc helpers ─────────────────────────────────────────────────────────

  function updateSendBtn() {
    sendBtn.disabled = isTyping || userInput.value.trim().length === 0;
  }

  function autoResize() {
    userInput.style.height = 'auto';
    userInput.style.height = Math.min(userInput.scrollHeight, 160) + 'px';
  }

  // ── Init ─────────────────────────────────────────────────────────────────
  updateSendBtn();
  userInput.focus();

}); // end DOMContentLoaded
