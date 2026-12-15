(function () {
  if (window.__mmAiWidgetInitialized) return;
  window.__mmAiWidgetInitialized = true;

  const WORKER_URL = 'https://mariusmarai-ai-assistant.mariusmar-ai.workers.dev';
  const CONSENT_KEY = 'mariusmarai_cookie_consent';
  const LANG_KEY = 'mariusmarai_lang';

  const i18n = {
    en: {
      title: 'mariusmarAI Assistant',
      subtitle: 'Executive & Operational Briefings',
      placeholder: 'Ask about anything on this site...',
      send: 'Send',
      topLabel: 'Back to top',
      aiLabel: 'Open AI Assistant',
      welcome: 'Hello. I can help you explore Marius Marai’s executive track record, AI & operational frameworks, or published articles. What would you like to know?',
      error: 'Connection issue. Please try again or reach out via the <a href="/contact.html" style="color:inherit;text-decoration:underline;font-weight:600;">Contact page</a>.',
      abusiveUse: 'Sorry, your message exceeds the allowed length for this assistant. For detailed inquiries or any further questions, please use the <a href="/contact.html" style="color:inherit;text-decoration:underline;font-weight:600;">Contact page</a>.',
      prompts: [
        'Executive track record & KPIs',
        'AI & automation governance',
        'How to connect with Marius'
      ]
    },
    ro: {
      title: 'Asistent mariusmarAI',
      subtitle: 'Briefing Executiv & Operațional',
      placeholder: 'Întreabă orice despre acest site...',
      send: 'Trimite',
      topLabel: 'Înapoi sus',
      aiLabel: 'Deschide Asistentul AI',
      welcome: 'Salut. Te pot ajuta cu detalii despre experiența executivă a lui Marius Marai, arhitecturile AI & Operațiuni sau articolele publicate. Ce te interesează?',
      error: 'Eroare de conexiune. Încearcă din nou sau folosește <a href="/contact.html" style="color:inherit;text-decoration:underline;font-weight:600;">pagina Contact</a>.',
      abusiveUse: 'Ne pare rău, mesajul depășește limita admisă pentru acest asistent. Pentru solicitări detaliate sau orice altă întrebare, te rugăm să folosești <a href="/contact.html" style="color:inherit;text-decoration:underline;font-weight:600;">pagina Contact</a>.',
      prompts: [
        'Rezultate executive & KPI',
        'Guvernanță AI & automatizare',
        'Cum îl pot contacta pe Marius'
      ]
    },
    fr: {
      title: 'Assistant mariusmarAI',
      subtitle: 'Briefing Exécutif & Opérationnel',
      placeholder: 'Posez une question sur ce site...',
      send: 'Envoyer',
      topLabel: 'Haut de page',
      aiLabel: 'Ouvrir l’assistant IA',
      welcome: 'Bonjour. Je peux vous renseigner sur le parcours exécutif de Marius Marai, ses cadres IA et opérationnels ou ses articles. Comment puis-je vous aider ?',
      error: 'Erreur de connexion. Veuillez réessayer ou passer par la <a href="/contact.html" style="color:inherit;text-decoration:underline;font-weight:600;">page Contact</a>.',
      abusiveUse: 'Désolé, votre message dépasse la limite autorisée pour cet assistant. Pour toute demande détaillée ou question, veuillez utiliser la <a href="/contact.html" style="color:inherit;text-decoration:underline;font-weight:600;">page Contact</a>.',
      prompts: [
        'Parcours exécutif & KPI',
        'Gouvernance IA & opérations',
        'Contacter Marius'
      ]
    },
    es: {
      title: 'Asistente mariusmarAI',
      subtitle: 'Resumen Ejecutivo y Operativo',
      placeholder: 'Pregunta cualquier cosa sobre este sitio...',
      send: 'Enviar',
      topLabel: 'Volver arriba',
      aiLabel: 'Abrir asistente IA',
      welcome: 'Hola. Puedo ayudarte a explorar la trayectoria ejecutiva de Marius Marai, sus marcos de IA y operaciones o sus artículos publicados. ¿Qué te gustaría saber?',
      error: 'Error de conexión. Inténtalo de nuevo o usa la <a href="/contact.html" style="color:inherit;text-decoration:underline;font-weight:600;">página de Contacto</a>.',
      abusiveUse: 'Lo sentimos, tu mensaje supera el límite permitido para este asistente. Para consultas detalladas o cualquier pregunta, utiliza la <a href="/contact.html" style="color:inherit;text-decoration:underline;font-weight:600;">página de Contacto</a>.',
      prompts: [
        'Trayectoria ejecutiva y KPI',
        'Gobernanza de IA y automatización',
        'Cómo contactar con Marius'
      ]
    },
    it: {
      title: 'Assistente mariusmarAI',
      subtitle: 'Briefing Esecutivo e Operativo',
      placeholder: 'Chiedi qualsiasi cosa su questo sito...',
      send: 'Invia',
      topLabel: 'Torna su',
      aiLabel: 'Apri assistente IA',
      welcome: 'Ciao. Posso aiutarti a esplorare il profilo esecutivo di Marius Marai, i framework di IA e operations o gli articoli pubblicati. Cosa vorresti sapere?',
      error: 'Errore di connessione. Riprova o usa la <a href="/contact.html" style="color:inherit;text-decoration:underline;font-weight:600;">pagina Contatti</a>.',
      abusiveUse: 'Siamo spiacenti, il messaggio supera il limite consentito per questo assistente. Per richieste dettagliate o qualsiasi domanda, utilizza la <a href="/contact.html" style="color:inherit;text-decoration:underline;font-weight:600;">pagina Contatti</a>.',
      prompts: [
        'Esperienza esecutiva e KPI',
        'Governance IA e automazione',
        'Come contattare Marius'
      ]
    },
    pt: {
      title: 'Assistente mariusmarAI',
      subtitle: 'Briefing Executivo e Operacional',
      placeholder: 'Pergunte qualquer coisa sobre este site...',
      send: 'Enviar',
      topLabel: 'Voltar ao topo',
      aiLabel: 'Abrir assistente IA',
      welcome: 'Olá. Posso ajudar a explorar o percurso executivo de Marius Marai, as arquiteturas de IA e operações ou os artigos publicados. O que gostaria de saber?',
      error: 'Erro de ligação. Tente novamente ou utilize a <a href="/contact.html" style="color:inherit;text-decoration:underline;font-weight:600;">página de Contacto</a>.',
      abusiveUse: 'Lamentamos, mas a sua mensagem excede o limite permitido para este assistente. Para pedidos detalhados ou qualquer questão, utilize a <a href="/contact.html" style="color:inherit;text-decoration:underline;font-weight:600;">página de Contacto</a>.',
      prompts: [
        'Percurso executivo e KPIs',
        'Governança de IA e automação',
        'Como contactar Marius'
      ]
    }
  };

  let chatHistory = [];
  let isOpen = false;
  let isBusy = false;
  let isLocked = false;
  const MAX_PROMPT_CHARS = 450;
  const MAX_SESSION_TURNS = 12;

  function getLang() {
    const htmlLang = (document.documentElement.lang || '').toLowerCase().slice(0, 2);
    if (i18n[htmlLang]) return htmlLang;
    try {
      const stored = (localStorage.getItem(LANG_KEY) || '').toLowerCase().slice(0, 2);
      if (i18n[stored]) return stored;
    } catch (e) {}
    return 'en';
  }

  function hasFullConsent() {
    try {
      return localStorage.getItem(CONSENT_KEY) === 'all';
    } catch (e) {
      return false;
    }
  }

  function injectStyles() {
    if (document.getElementById('mm-ai-widget-styles')) return;
    const style = document.createElement('style');
    style.id = 'mm-ai-widget-styles';
    style.textContent = `
  #scroll-top-btn {
    display: none !important;
  }
  #mm-fab-btn {
    position: fixed !important;
    right: 1.25rem !important;
    bottom: 1.25rem !important;
    z-index: 9995 !important;
    width: 44px !important;
    height: 44px !important;
    border-radius: 11px !important;
    border: 1px solid rgba(245, 158, 11, 0.55) !important;
    background: rgba(17, 26, 46, 0.96) !important;
    color: #F8FAFC !important;
    display: inline-flex !important;
    align-items: center !important;
    justify-content: center !important;
    cursor: pointer !important;
    opacity: 1 !important;
    visibility: visible !important;
    pointer-events: auto !important;
    box-shadow: 0 10px 26px rgba(0, 0, 0, 0.45) !important;
    backdrop-filter: blur(12px);
    -webkit-backdrop-filter: blur(12px);
    transition: transform 0.18s ease, border-color 0.18s ease, color 0.18s ease !important;
    font-family: system-ui, -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, Oxygen, Ubuntu, Cantarell, 'Helvetica Neue', Arial, sans-serif !important;
  }
  #mm-fab-btn:hover {
    border-color: #F59E0B !important;
    color: #F59E0B !important;
    transform: translateY(-2px) !important;
  }
  #mm-fab-btn.mm-mode-top {
    border-color: rgba(148, 163, 184, 0.45) !important;
    color: #F8FAFC !important;
  }
  #mm-ai-panel {
    position: fixed;
    right: 1.25rem;
    bottom: 4.6rem;
    z-index: 9996;
    width: 370px;
    max-width: calc(100vw - 2rem);
    height: 490px;
    max-height: calc(100vh - 6.5rem);
    background: rgba(17, 26, 46, 0.98);
    border: 1px solid rgba(245, 158, 11, 0.45);
    border-radius: 14px;
    box-shadow: 0 20px 48px rgba(0, 0, 0, 0.65);
    backdrop-filter: blur(14px);
    -webkit-backdrop-filter: blur(14px);
    display: none;
    flex-direction: column;
    overflow: hidden;
    font-family: system-ui, -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, Oxygen, Ubuntu, Cantarell, 'Helvetica Neue', Arial, sans-serif;
    color: #F8FAFC;
  }
/* MM_A11Y_HIGH_CONTRAST */
  html[data-a11y-contrast="high"] #mm-fab-btn {
    background: #05080F !important;
    border: 2px solid #FBBF24 !important;
    color: #FFFFFF !important;
  }
  html[data-a11y-contrast="high"] #mm-ai-panel {
    background: #05080F !important;
    border: 2px solid #FBBF24 !important;
    color: #FFFFFF !important;
  }
  html[data-a11y-contrast="high"] .mm-ai-header {
    background: #0A101D !important;
    border-bottom: 1px solid #FBBF24 !important;
  }
  html[data-a11y-contrast="high"] .mm-ai-sub,
  html[data-a11y-contrast="high"] .mm-ai-close {
    color: #E2E8F0 !important;
  }
  html[data-a11y-contrast="high"] .mm-ai-msg.bot {
    background: #0A101D !important;
    border: 1px solid #94A3B8 !important;
    color: #FFFFFF !important;
  }
  html[data-a11y-contrast="high"] .mm-ai-msg.user,
  html[data-a11y-contrast="high"] .mm-ai-form,
  html[data-a11y-contrast="high"] .mm-ai-input,
  html[data-a11y-contrast="high"] .mm-ai-input:focus,
  html[data-a11y-contrast="high"] .mm-ai-char-counter {
    background: #0A101D !important;
  }
  html[data-a11y-contrast="high"] .mm-ai-chip {
    background: #0A101D !important;
    color: #FFFFFF !important;
    border: 1px solid #FBBF24 !important;
  }
  #mm-ai-panel.open {
    display: flex;
  }
  .mm-ai-header {
    padding: 0.85rem 1rem;
    background: #162238;
    border-bottom: 1px solid rgba(148, 163, 184, 0.18);
    display: flex;
    align-items: center;
    justify-content: space-between;
    gap: 0.5rem;
  }
  .mm-ai-title {
    font-size: 0.9rem;
    font-weight: 700;
    color: #F8FAFC;
    display: flex;
    align-items: center;
    gap: 0.45rem;
  }
  .mm-ai-dot {
    width: 8px;
    height: 8px;
    border-radius: 50%;
    background: #F59E0B;
    display: inline-block;
  }
  .mm-ai-sub {
    font-size: 0.72rem;
    color: #94A3B8;
  }
  .mm-ai-close {
    background: none;
    border: none;
    color: #94A3B8;
    font-size: 1.25rem;
    line-height: 1;
    cursor: pointer;
    padding: 0.2rem 0.4rem;
  }
  .mm-ai-close:hover {
    color: #F8FAFC;
  }
  .mm-ai-messages {
    flex: 1;
    overflow-y: auto;
    padding: 0.9rem;
    display: flex;
    flex-direction: column;
    gap: 0.65rem;
    font-size: 0.84rem;
    line-height: 1.5;
  }
  .mm-ai-msg {
    padding: 0.65rem 0.85rem;
    border-radius: 10px;
    max-width: 88%;
    word-wrap: break-word;
  }
  .mm-ai-msg.bot {
    align-self: flex-start;
    background: #162238;
    border: 1px solid rgba(148, 163, 184, 0.18);
    color: #E2E8F0;
  }
  .mm-ai-msg.bot a {
    color: #38BDF8;
    text-decoration: underline;
  }
  .mm-ai-msg.user {
    align-self: flex-end;
    background: #F59E0B;
    color: #0B1220;
    font-weight: 600;
  }
  .mm-ai-prompts {
    padding: 0 0.9rem 0.65rem;
    display: flex;
    flex-wrap: wrap;
    gap: 0.4rem;
  }
  .mm-ai-chip {
    background: #162238;
    color: #CBD5E1;
    border: 1px solid rgba(245, 158, 11, 0.35);
    border-radius: 999px;
    padding: 0.3rem 0.65rem;
    font-size: 0.74rem;
    cursor: pointer;
    transition: all 0.15s ease;
  }
  .mm-ai-chip:hover {
    border-color: #F59E0B;
    color: #F8FAFC;
  }
  .mm-ai-input-wrap {
        position: relative;
        flex: 1;
        display: flex;
        align-items: center;
        min-width: 0;
      }
      .mm-ai-char-counter {
        position: absolute;
        right: 0.55rem;
        font-size: 0.68rem;
        font-weight: 600;
        color: #94A3B8;
        background: rgba(22, 34, 56, 0.92);
        padding: 0.08rem 0.3rem;
        border-radius: 4px;
        pointer-events: none;
        display: none;
      }
      .mm-ai-char-counter.visible {
        display: inline-block;
      }
      .mm-ai-char-counter.warn {
        color: #F59E0B;
      }
      .mm-ai-char-counter.over {
        color: #F87171;
      }
      .mm-ai-form {
    padding: 0.7rem;
    border-top: 1px solid rgba(148, 163, 184, 0.18);
    background: #0F172A;
    display: flex;
    gap: 0.5rem;
  }
  .mm-ai-input {
    flex: 1;
    background: #162238;
    border: 1px solid rgba(148, 163, 184, 0.25);
    border-radius: 8px;
    padding: 0.52rem 0.7rem;
    color: #F8FAFC;
    font-family: inherit;
    font-size: 0.83rem;
    outline: none;
  }
  .mm-ai-input:focus {
    border-color: #F59E0B;
  }
  .mm-ai-send {
    background: #F59E0B;
    color: #0B1220;
    border: none;
    border-radius: 8px;
    padding: 0 0.85rem;
    font-weight: 700;
    font-size: 0.82rem;
    cursor: pointer;
  }
  .mm-ai-send:disabled {
    opacity: 0.55;
    cursor: not-allowed;
  }
  @media (max-width: 768px) {
    #mm-fab-btn {
      bottom: 3.675rem !important;
      right: 0.9rem !important;
      z-index: 10051 !important;
    }
    #mm-ai-panel {
      bottom: 6.975rem !important;
      right: 0.75rem !important;
      left: 0.75rem !important;
      width: auto !important;
      max-width: none !important;
      height: auto !important;
      max-height: calc(100vh - 14.8rem) !important;
      max-height: calc(100dvh - 14.8rem) !important;
      z-index: 10050 !important;
    }
    .mm-ai-header {
      padding: 0.6rem 0.85rem;
      flex-shrink: 0;
    }
    .mm-ai-close {
      font-size: 1.45rem;
      padding: 0.25rem 0.5rem;
      color: #F8FAFC;
    }
    .mm-ai-messages {
      flex: 0 1 auto;
      min-height: 0 !important;
      overflow-y: auto !important;
      -webkit-overflow-scrolling: touch;
      padding: 0.65rem 0.8rem;
      gap: 0.45rem;
    }
    .mm-ai-prompts {
      padding: 0 0.8rem 0.5rem;
      gap: 0.35rem;
      flex-shrink: 0;
    }
    .mm-ai-chip {
      padding: 0.24rem 0.56rem;
      font-size: 0.72rem;
    }
    .mm-ai-input-wrap {
        position: relative;
        flex: 1;
        display: flex;
        align-items: center;
        min-width: 0;
      }
      .mm-ai-char-counter {
        position: absolute;
        right: 0.55rem;
        font-size: 0.68rem;
        font-weight: 600;
        color: #94A3B8;
        background: rgba(22, 34, 56, 0.92);
        padding: 0.08rem 0.3rem;
        border-radius: 4px;
        pointer-events: none;
        display: none;
      }
      .mm-ai-char-counter.visible {
        display: inline-block;
      }
      .mm-ai-char-counter.warn {
        color: #F59E0B;
      }
      .mm-ai-char-counter.over {
        color: #F87171;
      }
      .mm-ai-form {
      padding: 0.5rem 0.7rem;
      flex-shrink: 0;
    }
  }
`;
document.head.appendChild(style);
  }

  function formatBotText(text) {
    let html = String(text || '').replace(/<a\s+href="\/contact\.html"[^>]*>([^<]+)<\/a>/gi, '__MM_CONTACT_LINK__$1__END_MM_CONTACT_LINK__')
      .replace(/&/g, '&amp;')
      .replace(/</g, '&lt;')
      .replace(/>/g, '&gt;');

    // 1. Converteste link-urile Markdown [Label](https://...) fara a captura punctuatia finala
    html = html.replace(/\[([^\]]+)\]\((https?:\/\/[^\s)]+)\)/g, '<a href="$2" target="_blank" rel="noopener noreferrer">$1</a>');

    // 2. Converteste URL-urile simple ramase (fara sa includa ).,;:!? de la sfarsitul propozitiei)
    html = html.replace(/(^|[\s(>])(https?:\/\/[^\s<)]+?)([.,;:!?)]*(?=\s|$|<))/g, '$1<a href="$2" target="_blank" rel="noopener noreferrer">$2</a>$3');

    // 3. Bold si linii noi
    html = html
      .replace(/\*\*(.+?)\*\*/g, '<strong>$1</strong>')
      .replace(/\n/g, '<br>');

    return html.replace(/__MM_CONTACT_LINK__(.*?)__END_MM_CONTACT_LINK__/g, '<a href="/contact.html" style="color:inherit;text-decoration:underline;font-weight:600;">$1</a>');
  }

  function buildUI() {
    if (document.getElementById('mm-fab-btn')) return;

    const fab = document.createElement('button');
    fab.type = 'button';
    fab.id = 'mm-fab-btn';
    document.body.appendChild(fab);

    const panel = document.createElement('aside');
    panel.id = 'mm-ai-panel';
    panel.setAttribute('role', 'dialog');
    panel.setAttribute('aria-label', 'mariusmarAI Assistant');
    panel.innerHTML = `
      <div class="mm-ai-header">
        <div>
          <div class="mm-ai-title"><span class="mm-ai-dot"></span><span id="mm-ai-title-text"></span></div>
          <div class="mm-ai-sub" id="mm-ai-sub-text"></div>
        </div>
        <button type="button" class="mm-ai-close" id="mm-ai-close-btn" aria-label="Close">×</button>
      </div>
      <div class="mm-ai-messages" id="mm-ai-messages"></div>
      <div class="mm-ai-prompts" id="mm-ai-prompts"></div>
      <form class="mm-ai-form" id="mm-ai-form">
        <div class="mm-ai-input-wrap"><textarea rows="2"   class="mm-ai-input" id="mm-ai-input" maxlength="800" autocomplete="off" /></textarea><span class="mm-ai-char-counter" id="mm-ai-char-counter"></span></div>
        <button type="submit" class="mm-ai-send" id="mm-ai-send-btn"></button>
      </form>
    `;
    document.body.appendChild(panel);

    fab.addEventListener('click', () => {
      if (!hasFullConsent()) {
        window.scrollTo({ top: 0, behavior: 'smooth' });
        return;
      }
      isOpen = !isOpen;
      panel.classList.toggle('open', isOpen);
      if (isOpen) {
        const input = document.getElementById('mm-ai-input');
        if (input) input.focus();
      }
    });

    document.getElementById('mm-ai-close-btn').addEventListener('click', () => {
      isOpen = false;
      panel.classList.remove('open');
    });

    const inputNode = document.getElementById('mm-ai-input');
    const counterNode = document.getElementById('mm-ai-char-counter');
    function updateCharCounter() {
      if (!inputNode || !counterNode) return;
      const len = inputNode.value.length;
      if (len >= 380 && !isLocked) {
        counterNode.textContent = `${len}/${MAX_PROMPT_CHARS}`;
        counterNode.classList.add('visible');
        counterNode.classList.toggle('over', len > MAX_PROMPT_CHARS);
        counterNode.classList.toggle('warn', len > 430 && len <= MAX_PROMPT_CHARS);
        inputNode.style.paddingRight = '3.6rem';
      } else {
        counterNode.classList.remove('visible', 'warn', 'over');
        inputNode.style.paddingRight = '';
      }
    }
    if (inputNode) {
      inputNode.addEventListener('input', updateCharCounter);
    }

    document.getElementById('mm-ai-form').addEventListener('submit', (e) => {
      e.preventDefault();
      const input = document.getElementById('mm-ai-input');
      const val = (input.value || '').trim();
      if (!val || isBusy) return;
      input.value = '';
      updateCharCounter();
      sendMessage(val);
    });

    syncWidgetState();
  }

  function renderQuickPrompts() {
    const wrap = document.getElementById('mm-ai-prompts');
    if (!wrap) return;
    if (chatHistory.length > 0) {
      wrap.innerHTML = '';
      return;
    }
    const dict = i18n[getLang()];
    wrap.innerHTML = dict.prompts
      .map(p => `<button type="button" class="mm-ai-chip">${p}</button>`)
      .join('');
    wrap.querySelectorAll('.mm-ai-chip').forEach(btn => {
      btn.addEventListener('click', () => {
        if (!isBusy) sendMessage(btn.textContent);
      });
    });
  }

  function appendMessage(role, text) {
    const box = document.getElementById('mm-ai-messages');
    if (!box) return;
    const div = document.createElement('div');
    div.className = `mm-ai-msg ${role}`;
    if (role === 'bot') {
      div.innerHTML = formatBotText(text);
    } else {
      div.textContent = text;
    }
    box.appendChild(div);
    box.scrollTop = box.scrollHeight;
  }

  async function fetchWithRetry(url, options) {
    try {
      const r = await fetch(url, options);
      if (!r.ok && [502, 503, 504].includes(r.status)) {
        await new Promise(res => setTimeout(res, 800));
        return await fetch(url, options);
      }
      return r;
    } catch (e) {
      await new Promise(res => setTimeout(res, 800));
      return await fetch(url, options);
    }
  }

  function lockWidgetForAbuse() {
    isLocked = true;
    const inputEl = document.getElementById('mm-ai-input');
    const sendEl = document.getElementById('mm-ai-send-btn');
    const promptsEl = document.getElementById('mm-ai-prompts');
    if (inputEl) {
      inputEl.disabled = true;
      inputEl.placeholder = '—';
    }
    if (sendEl) {
      sendEl.disabled = true;
      sendEl.style.opacity = '0.45';
      sendEl.style.cursor = 'not-allowed';
    }
    if (promptsEl) promptsEl.innerHTML = '';
    const counterEl = document.getElementById('mm-ai-char-counter');
    if (counterEl) counterEl.classList.remove('visible', 'warn', 'over');
    appendMessage('bot', i18n[getLang()].abusiveUse);
  }

  async function sendMessage(text) {
    if (!hasFullConsent() || isBusy || isLocked) return;
    const userTurnCount = chatHistory.filter(m => m.role === 'user').length;
    if (text.length > MAX_PROMPT_CHARS || /\S{45,}/.test(text) || userTurnCount >= MAX_SESSION_TURNS) {
      lockWidgetForAbuse();
      return;
    }
    isBusy = true;
    const sendBtn = document.getElementById('mm-ai-send-btn');
    if (sendBtn) sendBtn.disabled = true;

    appendMessage('user', text);
    renderQuickPrompts();

        const msgBox = document.getElementById('mm-ai-messages');
    const typingEl = document.createElement('div');
    typingEl.id = 'mm-ai-typing-bubble';
    typingEl.className = 'mm-ai-msg bot';
    typingEl.setAttribute('aria-label', 'Thinking...');
    typingEl.innerHTML = '<div style="display:inline-flex;align-items:center;gap:6px;color:#F59E0B;font-size:1.25rem;font-weight:700;line-height:1;padding:2px 0;"><span style="display:inline-block;animation:mmAiBounce 1.2s 0s infinite ease-in-out;">•</span><span style="display:inline-block;animation:mmAiBounce 1.2s 0.2s infinite ease-in-out;">•</span><span style="display:inline-block;animation:mmAiBounce 1.2s 0.4s infinite ease-in-out;">•</span></div>';
    if (msgBox) {
      msgBox.appendChild(typingEl);
      msgBox.scrollTop = msgBox.scrollHeight;
    }

    try {
      const res = await fetchWithRetry(WORKER_URL, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          message: text,
          lang: getLang(),
          history: chatHistory
        })
      });
      const data = await res.json();
      if (!res.ok || !data.reply) {
        throw new Error(data.error || 'Error');
      }
      chatHistory.push({ role: 'user', text });
      chatHistory.push({ role: 'model', text: data.reply });
      document.getElementById('mm-ai-typing-bubble')?.remove(); appendMessage('bot', data.reply);
    } catch (e) {
      document.getElementById('mm-ai-typing-bubble')?.remove(); appendMessage('bot', i18n[getLang()].error);
    } finally {
      document.getElementById('mm-ai-typing-bubble')?.remove(); isBusy = false;
      if (sendBtn && !isLocked) sendBtn.disabled = false;
      renderQuickPrompts();
    }
  }

  function syncWidgetState() {
    const dict = i18n[getLang()];
    const fab = document.getElementById('mm-fab-btn');
    const panel = document.getElementById('mm-ai-panel');
    if (!fab || !panel) return;

    const titleEl = document.getElementById('mm-ai-title-text');
    const subEl = document.getElementById('mm-ai-sub-text');
    const inputEl = document.getElementById('mm-ai-input');
    const sendEl = document.getElementById('mm-ai-send-btn');

    if (titleEl) titleEl.textContent = dict.title;
    if (subEl) subEl.textContent = dict.subtitle;
    if (inputEl) inputEl.placeholder = dict.placeholder;
    if (sendEl) sendEl.textContent = dict.send;

    if (hasFullConsent()) {
      fab.classList.remove('mm-mode-top');
      fab.setAttribute('aria-label', dict.aiLabel);
      fab.setAttribute('title', dict.aiLabel);
      fab.innerHTML = `<svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.1" stroke-linecap="round" stroke-linejoin="round"><path d="M21 15a2 2 0 0 1-2 2H7l-4 4V5a2 2 0 0 1 2-2h14a2 2 0 0 1 2 2z"></path></svg>`;

      const box = document.getElementById('mm-ai-messages');
  if (box) {
    if (box.children.length === 0) {
      document.getElementById('mm-ai-typing-bubble')?.remove();
      appendMessage('bot', dict.welcome);
      if (box.firstElementChild) {
        box.firstElementChild.setAttribute('data-mm-welcome', '1');
      }
    } else if (chatHistory.length === 0) {
      const welcomeEl = box.querySelector('[data-mm-welcome="1"]');
      if (welcomeEl) {
        welcomeEl.innerHTML = formatBotText(dict.welcome);
      }
    }
  }
      renderQuickPrompts();
    } else {
      isOpen = false;
      panel.classList.remove('open');
      chatHistory = [];
      const box = document.getElementById('mm-ai-messages');
      if (box) box.innerHTML = '';

      fab.classList.add('mm-mode-top');
      fab.setAttribute('aria-label', dict.topLabel);
      fab.setAttribute('title', dict.topLabel);
      fab.innerHTML = `<svg width="19" height="19" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.3" stroke-linecap="round" stroke-linejoin="round"><line x1="12" y1="19" x2="12" y2="5"></line><polyline points="5 12 12 5 19 12"></polyline></svg>`;
    }
  }

  window.__mmSyncAiWidget = syncWidgetState;

  injectStyles();
  if (!document.getElementById('mm-ai-typing-keyframes')) {
    const kf = document.createElement('style');
    kf.id = 'mm-ai-typing-keyframes';
    kf.textContent = '@keyframes mmAiBounce { 0%, 80%, 100% { opacity: 0.25; transform: translateY(0); } 40% { opacity: 1; transform: translateY(-3px); } }';
    document.head.appendChild(kf);
  }
  buildUI();

  const langObserver = new MutationObserver(() => syncWidgetState());
  langObserver.observe(document.documentElement, { attributes: true, attributeFilter: ['lang'] });
})();

/* mm-ai-mobile-fullscreen */
(function () {
if (typeof document === 'undefined' || document.getElementById('mm-ai-mobile-fullscreen')) return;

const style = document.createElement('style');
style.id = 'mm-ai-mobile-fullscreen';
style.textContent = `
@media (max-width: 640px) {
  #mm-ai-panel.open {
    position: fixed !important;
    top: var(--mm-vv-top, 0px) !important;
    left: 0 !important;
    right: 0 !important;
    bottom: auto !important;
    width: 100% !important;
    max-width: 100% !important;
    height: var(--mm-vv-height, 100dvh) !important;
    max-height: var(--mm-vv-height, 100dvh) !important;
    margin: 0 !important;
    border-radius: 0 !important;
    border: none !important;
    z-index: 2147483647 !important;
    display: flex !important;
    flex-direction: column !important;
    overflow: hidden !important;
    padding-top: env(safe-area-inset-top, 0px) !important;
    padding-bottom: env(safe-area-inset-bottom, 0px) !important;
  }
  #mm-ai-panel.open .mm-ai-header {
    padding: 0.85rem 1rem !important;
    border-radius: 0 !important;
    flex: 0 0 auto !important;
  }
  #mm-ai-panel.open .mm-ai-close {
    width: 2.25rem !important;
    height: 2.25rem !important;
    font-size: 1.35rem !important;
    display: inline-flex !important;
    align-items: center !important;
    justify-content: center !important;
  }
  #mm-ai-panel.open .mm-ai-messages {
    flex: 1 1 auto !important;
    min-height: 0 !important;
    overflow-y: auto !important;
    -webkit-overflow-scrolling: touch;
    padding: 0.9rem 1rem !important;
    display: flex !important;
    flex-direction: column !important;
  }
  #mm-ai-panel.open .mm-ai-msg {
    font-size: 0.88rem !important;
    line-height: 1.42 !important;
  }
  #mm-ai-panel.open .mm-ai-prompts {
    flex: 0 0 auto !important;
    margin-top: auto !important;
    padding: 0.65rem 0 0.15rem !important;
    gap: 0.45rem !important;
    background: transparent !important;
    border-top: none !important;
  }
  #mm-ai-panel.open .mm-ai-chip {
    font-size: 0.88rem !important;
    line-height: 1.38 !important;
    padding: 0.48rem 0.85rem !important;
    white-space: normal !important;
    text-align: left !important;
  }
  #mm-ai-panel.open .mm-ai-form {
    flex: 0 0 auto !important;
    padding: 0.65rem 0.9rem !important;
  }
  #mm-ai-panel.open .mm-ai-input {
    font-size: 16px !important;
    padding-top: 0.55rem !important;
    padding-bottom: 0.55rem !important;
    padding-left: 0.85rem !important;
    padding-right: 0.85rem !important;
  }
  #mm-ai-panel.open .mm-ai-send {
    padding-top: 0 !important;
    padding-bottom: 0 !important;
    padding-left: 1rem !important;
    padding-right: 1rem !important;
    min-height: 0 !important;
    line-height: 1 !important;
  }
  body.mm-ai-lock-scroll {
    overflow: hidden !important;
    overscroll-behavior: none !important;
  }
}
`;
document.head.appendChild(style);

function syncViewportAndLayout() {
const panel = document.getElementById('mm-ai-panel');
const isMobile = window.innerWidth <= 640;
const isOpen = Boolean(panel && panel.classList.contains('open'));

document.body.classList.toggle('mm-ai-lock-scroll', isMobile && isOpen);

if (!panel) return;

if (isMobile && isOpen) {
  // Mutam chip-urile in interiorul zonei derulabile pentru acoperire progresiva cand urca tastatura
  const msgs = panel.querySelector('.mm-ai-messages');
  const prompts = panel.querySelector('#mm-ai-prompts, .mm-ai-prompts');
  if (msgs && prompts && prompts.parentElement !== msgs) {
    msgs.appendChild(prompts);
  }

  if (window.visualViewport) {
    panel.style.setProperty('--mm-vv-height', window.visualViewport.height + 'px');
    panel.style.setProperty('--mm-vv-top', window.visualViewport.offsetTop + 'px');
  } else {
    panel.style.setProperty('--mm-vv-height', window.innerHeight + 'px');
    panel.style.setProperty('--mm-vv-top', '0px');
  }
} else {
  panel.style.removeProperty('--mm-vv-height');
  panel.style.removeProperty('--mm-vv-top');
  // Pe desktop readucem chip-urile in pozitia lor originala (deasupra formularului)
  const msgs = panel.querySelector('.mm-ai-messages');
  const prompts = panel.querySelector('#mm-ai-prompts, .mm-ai-prompts');
  if (msgs && prompts && prompts.parentElement === msgs) {
    msgs.insertAdjacentElement('afterend', prompts);
  }
}
}

if (window.visualViewport) {
window.visualViewport.addEventListener('resize', syncViewportAndLayout, { passive: true });
window.visualViewport.addEventListener('scroll', syncViewportAndLayout, { passive: true });
}
window.addEventListener('resize', syncViewportAndLayout, { passive: true });

const observer = new MutationObserver(syncViewportAndLayout);
function attachObserver() {
const panel = document.getElementById('mm-ai-panel');
if (panel) {
  observer.observe(panel, { attributes: true, attributeFilter: ['class'] });
  syncViewportAndLayout();
  return true;
}
return false;
}

if (!attachObserver()) {
const bodyObserver = new MutationObserver(function () {
  if (attachObserver()) bodyObserver.disconnect();
});
if (document.body) {
  bodyObserver.observe(document.body, { childList: true, subtree: true });
}
}
})();
/* mm-ai-desktop-polish */
(function () {
if (typeof document === 'undefined' || document.getElementById('mm-ai-desktop-polish')) return;

// 1. CSS responsive PC & Tablet (+22% dimensiune, eliminare subtitlu, marire logo + titlu in header)
const style = document.createElement('style');
style.id = 'mm-ai-desktop-polish';
style.textContent = `
@media (min-width: 641px) {
  #mm-ai-panel {
    width: clamp(390px, 32vw, 455px) !important;
    max-width: calc(100vw - 2.5rem) !important;
    height: min(600px, calc(100vh - 6.75rem)) !important;
    max-height: calc(100vh - 6.75rem) !important;
  }
  .mm-ai-messages {
    padding: 1.05rem 1.1rem !important;
  }
  .mm-ai-prompts {
    padding: 0.65rem 1.1rem 0.75rem !important;
    gap: 0.48rem !important;
  }
  .mm-ai-chip {
    font-size: 0.875rem !important;
    line-height: 1.38 !important;
    padding: 0.45rem 0.85rem !important;
  }
}
.mm-ai-header {
  padding-top: 0.85rem !important;
  padding-bottom: 0.85rem !important;
}
.mm-ai-title {
  gap: 0.58rem !important;
  align-items: center !important;
}
#mm-ai-title-text {
  font-size: 1.05rem !important;
  font-weight: 700 !important;
  letter-spacing: -0.01em !important;
}
.mm-ai-sub,
#mm-ai-sub-text {
  display: none !important;
}
.mm-ai-dot.mm-ai-logo-badge {
  width: 26px !important;
  height: 26px !important;
  min-width: 26px !important;
  border-radius: 50% !important;
  background: #0f172a !important;
  border: 1px solid rgba(245, 158, 11, 0.55) !important;
  box-shadow: none !important;
  display: inline-flex !important;
  align-items: center !important;
  justify-content: center !important;
  overflow: hidden !important;
  padding: 0 !important;
}
.mm-ai-dot.mm-ai-logo-badge img {
  width: 100% !important;
  height: 100% !important;
  object-fit: cover !important;
  display: block !important;
}
`;
document.head.appendChild(style);

const CLOSE_SVG = '<svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><line x1="18" y1="6" x2="6" y2="18"></line><line x1="6" y1="6" x2="18" y2="18"></line></svg>';

function resolveLogoSrc() {
const pageLogo = document.querySelector('footer img, header img, nav img, img[alt*="mariusmarAI" i]');
if (pageLogo && pageLogo.getAttribute('src')) {
  return pageLogo.getAttribute('src');
}
const isNestedBlog = /\/blog\/[a-z]{2}\//i.test(window.location.pathname);
return isNestedBlog ? '../../logo.png' : 'logo.png';
}

function applyHeaderLogo() {
const dot = document.querySelector('#mm-ai-panel .mm-ai-dot');
if (!dot || dot.dataset.logoApplied === '1') return;
const img = document.createElement('img');
img.src = resolveLogoSrc();
img.alt = 'mariusmarAI';
img.onerror = function () {
  dot.classList.remove('mm-ai-logo-badge');
  dot.innerHTML = '';
};
dot.classList.add('mm-ai-logo-badge');
dot.innerHTML = '';
dot.appendChild(img);
dot.dataset.logoApplied = '1';
}

function syncFabIcon() {
const panel = document.getElementById('mm-ai-panel');
const fab = document.getElementById('mm-fab-btn');
if (!panel || !fab) return;
const isOpen = panel.classList.contains('open');
const consent = localStorage.getItem('mariusmarai_cookie_consent');
if (consent !== 'all') {
  delete fab.dataset.mmState;
  delete fab.dataset.chatHtml;
  return;
}

if (isOpen && fab.dataset.mmState !== 'close') {
  if (!fab.dataset.chatHtml) fab.dataset.chatHtml = fab.innerHTML;
  fab.innerHTML = CLOSE_SVG;
  fab.dataset.mmState = 'close';
} else if (!isOpen && fab.dataset.mmState === 'close') {
  if (fab.dataset.chatHtml) fab.innerHTML = fab.dataset.chatHtml;
  fab.dataset.mmState = 'chat';
}
}

function initPolish() {
applyHeaderLogo();
syncFabIcon();
const panel = document.getElementById('mm-ai-panel');
if (panel && !panel.dataset.polishObserved) {
  panel.dataset.polishObserved = '1';
  new MutationObserver(function () {
    applyHeaderLogo();
    syncFabIcon();
  }).observe(panel, { attributes: true, attributeFilter: ['class'] });
}
}

initPolish();
const domObs = new MutationObserver(initPolish);
if (document.body) {
domObs.observe(document.body, { childList: true, subtree: true });
}
})();

/* mm-ai-multiline-input */
(function () {
  if (typeof document === 'undefined' || document.getElementById('mm-ai-multiline-input')) return;

  const style = document.createElement('style');
  style.id = 'mm-ai-multiline-input';
  style.textContent = `
    .mm-ai-form {
      align-items: flex-end !important;
    }
    textarea#mm-ai-input.mm-ai-input {
      resize: none !important;
      min-height: 3.1rem !important;
      max-height: 6.2rem !important;
      line-height: 1.34 !important;
      padding-top: 0.55rem !important;
      padding-bottom: 0.55rem !important;
      overflow: hidden !important;
      overflow-wrap: break-word !important;
      word-break: normal !important;
      scrollbar-width: none !important;
      -ms-overflow-style: none !important;
      font-family: inherit !important;
    }
    textarea#mm-ai-input.mm-ai-input::-webkit-scrollbar {
      display: none !important;
      width: 0 !important;
      height: 0 !important;
    }
    @media (max-width: 640px) {
      textarea#mm-ai-input.mm-ai-input {
        font-size: 16px !important;
        line-height: 1.32 !important;
        min-height: 3.5rem !important;
        max-height: 5.8rem !important;
        padding-top: 0.58rem !important;
        padding-bottom: 0.62rem !important;
        padding-right: 1rem !important;
      }
    }
    @media (max-width: 480px) {
      #mm-ai-panel.open textarea#mm-ai-input.mm-ai-input:not(:focus) {
        font-size: 14px !important;
        line-height: 1.3 !important;
      }
    }
    @media (max-width: 380px) {
      #mm-ai-panel.open textarea#mm-ai-input.mm-ai-input:not(:focus) {
        font-size: 13px !important;
        line-height: 1.28 !important;
      }
    }
    .mm-ai-send {
      align-self: flex-end !important;
      flex: 0 0 auto !important;
      box-sizing: border-box !important;
      display: inline-flex !important;
      align-items: center !important;
      justify-content: center !important;
    }
  `;
  document.head.appendChild(style);

  function isDesktopKeyboard() {
    const isCoarsePointer = window.matchMedia && window.matchMedia('(pointer: coarse)').matches;
    return window.innerWidth > 640 && !isCoarsePointer;
  }

  function syncEnterKeyHint(textarea) {
    textarea.setAttribute('enterkeyhint', isDesktopKeyboard() ? 'send' : 'enter');
  }

  function bindMultilineBehavior() {
    const textarea = document.getElementById('mm-ai-input');
    if (!textarea || textarea.dataset.multilineBound === '1') return;
    textarea.dataset.multilineBound = '1';
    syncEnterKeyHint(textarea);
    function syncSendHeightToEmptyInput() {
      var sendBtn = document.getElementById('mm-ai-send-btn');
      if (!sendBtn) return;
      var prevHeight = textarea.style.height;
      var prevVal = textarea.value;
      var prevRows = textarea.getAttribute('rows');
      if (prevVal) {
        textarea.value = '';
      }
      textarea.setAttribute('rows', '1');
      textarea.style.height = 'auto';
      var minH = parseFloat(window.getComputedStyle(textarea).minHeight) || 0;
      var emptyHeight = Math.max(textarea.getBoundingClientRect().height, minH);
      if (prevRows !== null) {
        textarea.setAttribute('rows', prevRows);
      }
      if (prevVal) {
        textarea.value = prevVal;
      }
      if (prevHeight) {
        textarea.style.height = prevHeight;
      }
      if (emptyHeight > 0) {
        var hPx = Math.round(emptyHeight) + 'px';
        sendBtn.style.setProperty('height', hPx, 'important');
        sendBtn.style.setProperty('min-height', hPx, 'important');
      }
    }
    function resizeTextarea() {
      textarea.style.height = 'auto';
      var maxPx = window.innerWidth <= 640 ? 110 : 100;
      textarea.style.height = Math.min(textarea.scrollHeight, maxPx) + 'px';
      textarea.style.overflowY = textarea.scrollHeight > maxPx ? 'auto' : 'hidden';
      syncSendHeightToEmptyInput();
    }
    resizeTextarea();
    requestAnimationFrame(syncSendHeightToEmptyInput);
    textarea.addEventListener('input', resizeTextarea);
    var formEl = document.getElementById('mm-ai-form');
    if (formEl) {
      formEl.addEventListener('submit', function () {
        requestAnimationFrame(resizeTextarea);
      });
    }
    textarea.addEventListener('focus', () => {
      requestAnimationFrame(syncSendHeightToEmptyInput);
    }, { passive: true });
    var fabEl = document.getElementById('mm-fab-btn');
    if (fabEl) {
      fabEl.addEventListener('click', () => {
        requestAnimationFrame(syncSendHeightToEmptyInput);
        setTimeout(syncSendHeightToEmptyInput, 80);
        setTimeout(syncSendHeightToEmptyInput, 260);
      }, { passive: true });
    }
    var panelEl = document.getElementById('mm-ai-panel');
    if (panelEl && typeof MutationObserver !== 'undefined') {
      var openObs = new MutationObserver(function () {
        if (panelEl.classList.contains('open')) {
          requestAnimationFrame(syncSendHeightToEmptyInput);
          setTimeout(syncSendHeightToEmptyInput, 80);
          setTimeout(syncSendHeightToEmptyInput, 250);
        }
      });
      openObs.observe(panelEl, { attributes: true, attributeFilter: ['class'] });
    }
    if (window.visualViewport) {
      window.visualViewport.addEventListener('resize', () => {
        requestAnimationFrame(syncSendHeightToEmptyInput);
      }, { passive: true });
    }
    window.addEventListener('resize', () => {
      syncEnterKeyHint(textarea);
      requestAnimationFrame(syncSendHeightToEmptyInput);
    }, { passive: true });

    textarea.addEventListener('keydown', function (e) {
      if (e.key !== 'Enter') return;

      if (isDesktopKeyboard()) {
        // Pe PC: Shift+Enter = rand nou; Enter simplu = trimite mesajul
        if (e.shiftKey) {
          e.stopPropagation();
          return;
        }
        e.preventDefault();
        e.stopPropagation();
        const form = document.getElementById('mm-ai-form');
        const sendBtn = document.getElementById('mm-ai-send-btn');
        if (sendBtn && sendBtn.disabled) return;
        if (form && typeof form.requestSubmit === 'function') {
          form.requestSubmit();
        } else if (sendBtn) {
          sendBtn.click();
        }
      } else {
        // Pe telefon/tableta touch: Enter = rand nou; trimitere doar din butonul Send
        e.stopPropagation();
      }
    });
  }

  bindMultilineBehavior();
  if (document.body) {
    new MutationObserver(bindMultilineBehavior).observe(document.body, { childList: true, subtree: true });
  }
})();

/* mm-ai-smart-scroll */
(function () {
  if (typeof document === 'undefined' || window.__mmAiSmartScrollInit) return;
  window.__mmAiSmartScrollInit = true;

  function scrollToResponseStart(box, botMsg) {
    // Pastram vizibili ~56px deasupra inceputului raspunsului (finalul intrebarii utilizatorului)
    const contextPeekPx = 56;
    const boxRect = box.getBoundingClientRect();
    const msgRect = botMsg.getBoundingClientRect();
    const targetTop = Math.max(0, box.scrollTop + (msgRect.top - boxRect.top) - contextPeekPx);

    requestAnimationFrame(() => {
      box.scrollTo({
        top: targetTop,
        behavior: 'smooth'
      });
    });
  }

  function attachScrollObserver() {
    const box = document.getElementById('mm-ai-messages');
    if (!box || box.dataset.smartScrollBound === '1') return Boolean(box);
    box.dataset.smartScrollBound = '1';

    let initialHydrated = false;
    setTimeout(() => { initialHydrated = true; }, 400);

    const observer = new MutationObserver((mutations) => {
      if (!initialHydrated) return;

      for (const m of mutations) {
        for (const node of m.addedNodes) {
          if (node.nodeType !== 1) continue;

          // La intrebarea utilizatorului sau bula de typing, mergem jos
          if (node.classList.contains('user') || node.id === 'mm-ai-typing-bubble') {
            box.scrollTop = box.scrollHeight;
            continue;
          }

          // Cand soseste raspunsul final al asistentului, ancoram la inceputul bulei + finalul intrebarii
          if (node.classList.contains('bot') && node.id !== 'mm-ai-typing-bubble') {
            scrollToResponseStart(box, node);
          }
        }
      }
    });

    observer.observe(box, { childList: true });
    return true;
  }

  if (!attachScrollObserver() && document.body) {
    const bodyObs = new MutationObserver(() => {
      if (attachScrollObserver()) bodyObs.disconnect();
    });
    bodyObs.observe(document.body, { childList: true, subtree: true });
  }
})();