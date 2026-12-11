(function () {
  const CONSENT_KEY = 'mariusmarai_cookie_consent';
  const CONSENT_DATE_KEY = 'mariusmarai_cookie_consent_date';
  const CONSENT_MAX_AGE_DAYS = 180;
  const CONSENT_MAX_AGE_MS = CONSENT_MAX_AGE_DAYS * 24 * 60 * 60 * 1000;
  const LANG_KEY = 'mariusmarai_lang';
  const MAILERLITE_ACCOUNT = '2815590';
  const MAILERLITE_SRC = 'https://assets.mailerlite.com/js/universal.js';

  let needsReloadForMailerLite = false;

  const i18n = {
    en: {
      bannerTitle: 'Cookie & Privacy Preferences',
      bannerText: 'We use essential storage for language preferences and privacy-friendly analytics (GoatCounter, cookieless). External scripts like the MailerLite newsletter form load only with your consent. Optional features such as the mariusmarAI assistant or newsletter forms load only with your consent.',
      privacyLabel: 'Privacy Policy',
      btnEssentials: 'Essentials Only',
      btnAcceptAll: 'Accept All',
      mlTitle: 'Newsletter Form Disabled by Cookie Preferences',
      mlDesc: 'To protect your privacy, the external MailerLite subscription form is blocked under your current settings.',
      mlBtn: 'Enable & Load Subscription Form',
      ncTitle: 'Calendar Scheduler Disabled by Cookie Preferences',
      ncDesc: 'To protect your privacy, the external NeetoCal scheduler is blocked under your current settings.',
      ncBtn: 'Enable & Load Connect Scheduler',
      footerCookieBtn: 'Cookie Settings'
    },
    es: {
      bannerTitle: 'Preferencias de Cookies y Privacidad',
      bannerText: 'Utilizamos almacenamiento esencial para recordar tu idioma y analítica sin cookies (GoatCounter). Los scripts externos como el formulario de MailerLite solo se cargan con tu consentimiento. Las funciones opcionales, como el asistente mariusmarAI o los formularios de boletín, solo se cargan con tu consentimiento.',
      privacyLabel: 'Política de Privacidad',
      btnEssentials: 'Solo Esenciales',
      btnAcceptAll: 'Aceptar Todo',
      mlTitle: 'Formulario Desactivado por Preferencias de Cookies',
      mlDesc: 'Para proteger tu privacidad, el formulario externo de suscripción de MailerLite está bloqueado según tu configuración actual.',
      mlBtn: 'Activar y Cargar Formulario',
      ncTitle: 'Programador de Calendario Desactivado por Preferencias de Cookies',
      ncDesc: 'Para proteger tu privacidad, el programador externo de NeetoCal está bloqueado según tu configuración actual.',
      ncBtn: 'Activar y Cargar Programador Connect',
      footerCookieBtn: 'Configuración de Cookies'
    },
    fr: {
      bannerTitle: 'Préférences de Cookies et Confidentialité',
      bannerText: 'Nous utilisons un stockage essentiel pour mémoriser votre langue et une mesure d’audience sans cookies (GoatCounter). Les scripts externes comme le formulaire MailerLite ne se chargent qu’avec votre accord. Les fonctionnalités optionnelles, telles que l'assistant mariusmarAI ou les formulaires d'infolettre, ne se chargent qu'avec votre accord.',
      privacyLabel: 'Politique de Confidentialité',
      btnEssentials: 'Essentiels Uniquement',
      btnAcceptAll: 'Tout Accepter',
      mlTitle: 'Formulaire Désactivé par vos Préférences',
      mlDesc: 'Pour protéger votre vie privée, le formulaire externe d’inscription MailerLite est bloqué selon vos paramètres actuels.',
      mlBtn: 'Activer et Charger le Formulaire',
      ncTitle: 'Planificateur Désactivé par vos Préférences',
      ncDesc: 'Pour protéger votre vie privée, le planificateur externe NeetoCal est bloqué selon vos paramètres actuels.',
      ncBtn: 'Activer et Charger le Planificateur Connect',
      footerCookieBtn: 'Paramètres des Cookies'
    },
    it: {
      bannerTitle: 'Preferenze Cookie e Privacy',
      bannerText: 'Utilizziamo l’archiviazione essenziale per ricordare la lingua e statistiche senza cookie (GoatCounter). Gli script esterni come il modulo MailerLite vengono caricati solo con il tuo consenso. Le funzionalità opzionali, come l'assistente mariusmarAI o i moduli newsletter, vengono caricate solo con il tuo consenso.',
      privacyLabel: 'Informativa sulla Privacy',
      btnEssentials: 'Solo Essenziali',
      btnAcceptAll: 'Accetta Tutto',
      mlTitle: 'Modulo Disattivato dalle Preferenze Cookie',
      mlDesc: 'Per proteggere la tua privacy, il modulo esterno di iscrizione MailerLite è bloccato dalle impostazioni attuali.',
      mlBtn: 'Attiva e Carica il Modulo',
      ncTitle: 'Pianificatore Disattivato dalle Preferenze Cookie',
      ncDesc: 'Per proteggere la tua privacy, il pianificatore esterno NeetoCal è bloccato dalle impostazioni attuali.',
      ncBtn: 'Attiva e Carica il Pianificatore Connect',
      footerCookieBtn: 'Impostazioni Cookie'
    },
    pt: {
      bannerTitle: 'Preferências de Cookies e Privacidade',
      bannerText: 'Utilizamos armazenamento essencial para guardar o seu idioma e análise sem cookies (GoatCounter). Scripts externos como o formulário da MailerLite só são carregados com o seu consentimento. Funcionalidades opcionais, como o assistente mariusmarAI ou formulários de newsletter, só são carregadas com o seu consentimento.',
      privacyLabel: 'Política de Privacidade',
      btnEssentials: 'Apenas Essenciais',
      btnAcceptAll: 'Aceitar Tudo',
      mlTitle: 'Formulário Desativado pelas Preferências de Cookies',
      mlDesc: 'Para proteger a sua privacidade, o formulário externo de subscrição da MailerLite está bloqueado nas definições atuais.',
      mlBtn: 'Ativar e Carregar Formulário',
      ncTitle: 'Agendador Desativado pelas Preferências de Cookies',
      ncDesc: 'Para proteger a sua privacidade, o agendador externo da NeetoCal está bloqueado nas definições atuais.',
      ncBtn: 'Ativar e Carregar Agendador Connect',
      footerCookieBtn: 'Definições de Cookies'
    },
    ro: {
      bannerTitle: 'Preferințe Cookie și Confidențialitate',
      bannerText: 'Folosim stocare esențială pentru preferința de limbă și analiză fără cookie-uri (GoatCounter). Scripturile externe, precum formularul de abonare MailerLite, se încarcă doar cu acordul tău. Funcționalitățile opționale, precum asistentul mariusmarAI sau formularele de newsletter, se încarcă doar cu acordul tău.',
      privacyLabel: 'Politica de Confidențialitate',
      btnEssentials: 'Doar Esențiale',
      btnAcceptAll: 'Acceptă Tot',
      mlTitle: 'Formular Dezactivat conform Preferințelor Cookie',
      mlDesc: 'Pentru a-ți proteja confidențialitatea, formularul extern de abonare MailerLite este blocat în setările curente.',
      mlBtn: 'Activează și Încarcă Formularul',
      ncTitle: 'Calendar Dezactivat conform Preferințelor Cookie',
      ncDesc: 'Pentru a-ți proteja confidențialitatea, calendarul extern NeetoCal este blocat în setările curente.',
      ncBtn: 'Activează și Încarcă Calendarul Connect',
      footerCookieBtn: 'Setări Cookie'
    }
  };

  function getLang() {
    const htmlLang = (document.documentElement.lang || '').toLowerCase().slice(0, 2);
    if (i18n[htmlLang]) return htmlLang;
    try {
      const stored = (localStorage.getItem(LANG_KEY) || '').toLowerCase().slice(0, 2);
      if (i18n[stored]) return stored;
    } catch (e) {}
    return 'en';
  }

  function getPrivacyHref() {
    const path = window.location.pathname;
    if (path.includes('/blog/')) return '../../privacy.html';
    return 'privacy.html';
  }

  function hasGpcSignal() {
    try { return Boolean(navigator && navigator.globalPrivacyControl === true); } catch (e) { return false; }
  }

  function getConsent() {
    try {
      const value = localStorage.getItem(CONSENT_KEY);
      if (!value) return null;
      const savedDate = localStorage.getItem(CONSENT_DATE_KEY);
      if (!savedDate) {
        localStorage.removeItem(CONSENT_KEY);
        return null;
      }
      const parsedMs = Date.parse(savedDate);
      if (Number.isNaN(parsedMs) || (Date.now() - parsedMs) > CONSENT_MAX_AGE_MS) {
        localStorage.removeItem(CONSENT_KEY);
        localStorage.removeItem(CONSENT_DATE_KEY);
        return null;
      }
      return value;
    } catch (e) {
      return null;
    }
  }

  function setConsent(value) {
    try {
      localStorage.setItem(CONSENT_KEY, value);
      localStorage.setItem(CONSENT_DATE_KEY, new Date().toISOString());
    } catch (e) {}
  }

  function clearNonEssentialCookies() {
    if (!document.cookie) return;
    const cookies = document.cookie.split(';');
    const host = window.location.hostname;
    const domainParts = host.split('.');
    const domains = ['', host];
    if (domainParts.length >= 2) {
      domains.push('.' + domainParts.slice(-2).join('.'));
    }

    cookies.forEach(cookie => {
      const eqPos = cookie.indexOf('=');
      const name = (eqPos > -1 ? cookie.slice(0, eqPos) : cookie).trim();
      if (!name) return;
      domains.forEach(domain => {
        const domainAttr = domain ? `; domain=${domain}` : '';
        document.cookie = `${name}=; expires=Thu, 01 Jan 1970 00:00:00 GMT; path=/${domainAttr}`;
      });
    });
  }

  function injectStyles() {
    if (document.getElementById('mm-cookie-styles')) return;
    const style = document.createElement('style');
    style.id = 'mm-cookie-styles';
    style.textContent = `
      #mm-cookie-banner {
        position: fixed;
        bottom: 16px;
        left: 16px;
        right: 16px;
        max-width: 960px;
        margin: 0 auto;
        z-index: 10000;
        background: rgba(17, 26, 46, 0.98);
        border: 1px solid rgba(245, 158, 11, 0.45);
        border-radius: 14px;
        padding: 1.15rem 1.35rem;
        box-shadow: 0 18px 40px rgba(0, 0, 0, 0.55);
        backdrop-filter: blur(12px);
        -webkit-backdrop-filter: blur(12px);
        color: #F8FAFC;
        font-family: system-ui, -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, Oxygen, Ubuntu, Cantarell, 'Helvetica Neue', Arial, sans-serif;
        display: none;
      }
      #mm-cookie-banner.visible {
        display: flex;
        flex-wrap: wrap;
        align-items: center;
        justify-content: space-between;
        gap: 1rem;
      }
      .mm-cb-content {
        flex: 1 1 520px;
        min-width: 0;
      }
      .mm-cb-title {
        font-size: 0.95rem;
        font-weight: 700;
        color: #F8FAFC;
        margin-bottom: 0.25rem;
      }
      .mm-cb-text {
        font-size: 0.84rem;
        line-height: 1.55;
        color: #CBD5E1;
      }
      .mm-cb-text a {
        color: #38BDF8;
        text-decoration: none;
        margin-left: 0.35rem;
      }
      .mm-cb-text a:hover {
        text-decoration: underline;
      }
      .mm-cb-actions {
        display: flex;
        flex-wrap: wrap;
        gap: 0.6rem;
        flex-shrink: 0;
      }
      .mm-cb-btn {
        font-family: system-ui, -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, Oxygen, Ubuntu, Cantarell, 'Helvetica Neue', Arial, sans-serif;
        font-size: 0.83rem;
        font-weight: 600;
        padding: 0.58rem 1rem;
        border-radius: 9px;
        cursor: pointer;
        transition: all 0.2s ease;
      }
      .mm-cb-btn-essentials {
        background: #162238;
        color: #CBD5E1;
        border: 1px solid rgba(148, 163, 184, 0.28);
      }
      .mm-cb-btn-essentials:hover {
        border-color: rgba(245, 158, 11, 0.45);
        color: #F8FAFC;
      }
      .mm-cb-btn-accept {
        background: #F59E0B;
        color: #0B1220;
        border: 1px solid #F59E0B;
        font-weight: 700;
      }
      .mm-cb-btn-accept:hover {
        background: #D97706;
        border-color: #D97706;
      }
      .mm-ml-fallback {
        width: 100%;
        background: #162238;
        border: 1px dashed rgba(245, 158, 11, 0.45);
        border-radius: 12px;
        padding: 1.25rem 1.35rem;
        text-align: center;
      }
      .mm-ml-fallback-title {
        font-size: 0.94rem;
        font-weight: 700;
        color: #F8FAFC;
        margin-bottom: 0.35rem;
      }
      .mm-ml-fallback-desc {
        font-size: 0.85rem;
        color: #CBD5E1;
        line-height: 1.55;
        margin-bottom: 0.95rem;
      }
      .mm-ml-fallback-btn {
        display: inline-flex;
        align-items: center;
        justify-content: center;
        background: #F59E0B;
        color: #0B1220;
        border: none;
        border-radius: 9px;
        padding: 0.6rem 1.15rem;
        font-family: system-ui, -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, Oxygen, Ubuntu, Cantarell, 'Helvetica Neue', Arial, sans-serif;
        font-size: 0.85rem;
        font-weight: 700;
        cursor: pointer;
        transition: background 0.2s ease, transform 0.15s ease;
      }
      .mm-ml-fallback-btn:hover {
        background: #D97706;
        transform: translateY(-1px);
      }
      .mm-nc-fallback {
        width: 100%;
        background: #162238;
        border: 1px dashed rgba(245, 158, 11, 0.45);
        border-radius: 12px;
        padding: 1.25rem 1.35rem;
        text-align: center;
      }
      .mm-nc-fallback-title {
        font-size: 0.94rem;
        font-weight: 700;
        color: #F8FAFC;
        margin-bottom: 0.35rem;
      }
      .mm-nc-fallback-desc {
        font-size: 0.85rem;
        color: #CBD5E1;
        line-height: 1.55;
        margin-bottom: 0.95rem;
      }
      .mm-nc-fallback-btn {
        display: inline-flex;
        align-items: center;
        justify-content: center;
        background: #F59E0B;
        color: #0B1220;
        border: none;
        border-radius: 9px;
        padding: 0.6rem 1.15rem;
        font-family: system-ui, -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, Oxygen, Ubuntu, Cantarell, 'Helvetica Neue', Arial, sans-serif;
        font-size: 0.85rem;
        font-weight: 700;
        cursor: pointer;
        transition: background 0.2s ease, transform 0.15s ease;
      }
      .mm-nc-fallback-btn:hover {
        background: #D97706;
        transform: translateY(-1px);
      }
      .mm-footer-cookie-btn {
        background: none;
        border: none;
        padding: 0;
        color: inherit;
        font: inherit;
        cursor: pointer;
        transition: color 0.2s ease;
      }
      .mm-footer-cookie-btn:hover {
        color: #F59E0B;
        text-decoration: underline;
      }
      @media (max-width: 600px) {
        #mm-cookie-banner {
          bottom: 10px;
          left: 10px;
          right: 10px;
          padding: 1rem;
        }
        .mm-cb-actions {
          width: 100%;
        }
        .mm-cb-btn {
          flex: 1 1 auto;
          text-align: center;
        }
      }
    `;
    document.head.appendChild(style);
  }

  function clearMailerLiteFallbacks() {
    document.querySelectorAll('.mm-ml-fallback').forEach(el => el.remove());
  }

  function clearNeetoCalFallbacks() {
    document.querySelectorAll('.mm-nc-fallback').forEach(el => el.remove());
  }

  function disableNeetoCal() {
    document.querySelectorAll('script[src*="neetocal.com"]').forEach(s => s.remove());
    const container = document.getElementById('inline-embed-container');
    if (container) {
      container.innerHTML = '';
    }
    window.__mmNeetoCalLoaded = false;
    window.__mmNeetoCalEmbedded = false;
  }

  function renderNeetoCalFallbacks() {
    if (getConsent() === 'all') {
      clearNeetoCalFallbacks();
      return;
    }
    const dict = i18n[getLang()];
    const container = document.getElementById('inline-embed-container');
    if (!container) return;
    container.innerHTML = `
      <div class="mm-nc-fallback">
        <div class="mm-nc-fallback-title">${dict.ncTitle}</div>
        <p class="mm-nc-fallback-desc">${dict.ncDesc}</p>
        <button type="button" class="mm-nc-fallback-btn">${dict.ncBtn}</button>
      </div>
    `;
    const btn = container.querySelector('.mm-nc-fallback-btn');
    if (btn) {
      btn.addEventListener('click', () => {
        applyConsentDecision('all');
      });
    }
  }

  function loadNeetoCal() {
    clearNeetoCalFallbacks();
    const container = document.getElementById('inline-embed-container');
    if (!container) return;

    const runEmbed = () => {
      if (typeof window.__mmLoadNeetoCal === 'function') {
        window.__mmLoadNeetoCal();
      } else if (window.neetoCal && typeof window.neetoCal.embed === 'function') {
        window.neetoCal.embed({
          type: 'inline',
          id: '9c7479cf-8b97-4484-8914-f96b0daf8662',
          organization: 'holi-networking',
          elementSelector: '#inline-embed-container',
          styles: 'height: 100%; width: 100%;',
          queryParams: { dynamicHeight: true },
          slug: 'book-a-slot',
          isSidebarAndCoverImgHidden: 'true',
          shouldForwardQueryParams: 'false'
        });
      }
    };

    if (window.__mmNeetoCalLoaded) {
      runEmbed();
      return;
    }
    window.__mmNeetoCalLoaded = true;
    window.neetoCal = window.neetoCal || { embed: function(){(neetoCal.q=neetoCal.q||[]).push(arguments)} };

    if (!document.querySelector('script[src*="cdn.neetocal.com/javascript/embed.js"]')) {
      const s = document.createElement('script');
      s.async = true;
      s.src = 'https://cdn.neetocal.com/javascript/embed.js';
      s.onload = runEmbed;
      document.body.appendChild(s);
    } else {
      runEmbed();
    }
  }

  function disableMailerLite() {
    if (window.__mmMailerLiteLoaded) {
      needsReloadForMailerLite = true;
    }
    document.querySelectorAll('script[src*="mailerlite.com"]').forEach(s => s.remove());
    document.querySelectorAll('.ml-form-embedWrapper, .ml-subscribe-form, iframe[src*="mailerlite"]').forEach(el => el.remove());
    window.__mmMailerLiteLoaded = false;
    try {
      delete window.ml;
    } catch (e) {
      window.ml = undefined;
    }
    clearNonEssentialCookies();
  }

  function renderMailerLiteFallbacks() {
    if (getConsent() === 'all') {
      clearMailerLiteFallbacks();
      return;
    }
    const dict = i18n[getLang()];
    document.querySelectorAll('.ml-embedded').forEach(container => {
      container.innerHTML = `
        <div class="mm-ml-fallback">
          <div class="mm-ml-fallback-title">${dict.mlTitle}</div>
          <p class="mm-ml-fallback-desc">${dict.mlDesc}</p>
          <button type="button" class="mm-ml-fallback-btn">${dict.mlBtn}</button>
        </div>
      `;
      const btn = container.querySelector('.mm-ml-fallback-btn');
      if (btn) {
        btn.addEventListener('click', () => {
          applyConsentDecision('all');
        });
      }
    });
  }

  function loadMailerLite() {
    clearMailerLiteFallbacks();
    if (window.__mmMailerLiteLoaded) {
      if (typeof window.ml === 'function') {
        window.ml('account', MAILERLITE_ACCOUNT);
      }
      return;
    }
    window.__mmMailerLiteLoaded = true;
    (function (w, d, e, u, f, l, n) {
      w[f] = w[f] || function () {
        (w[f].q = w[f].q || []).push(arguments);
      };
      l = d.createElement(e);
      l.async = 1;
      l.src = u;
      n = d.getElementsByTagName(e)[0];
      n.parentNode.insertBefore(l, n);
    })(window, document, 'script', MAILERLITE_SRC, 'ml');
    window.ml('account', MAILERLITE_ACCOUNT);
  }

  function renderBanner(forceShow) {
    let banner = document.getElementById('mm-cookie-banner');
    if (!banner) {
      banner = document.createElement('aside');
      banner.id = 'mm-cookie-banner';
      banner.setAttribute('role', 'region');
      banner.setAttribute('aria-label', 'Cookie consent');
      document.body.appendChild(banner);
    }

    const dict = i18n[getLang()];
    banner.innerHTML = `
      <div class="mm-cb-content">
        <div class="mm-cb-title">${dict.bannerTitle}</div>
        <div class="mm-cb-text">
          ${dict.bannerText}
          <a href="${getPrivacyHref()}">${dict.privacyLabel}</a>
        </div>
      </div>
      <div class="mm-cb-actions">
        <button type="button" class="mm-cb-btn mm-cb-btn-essentials" id="mm-cb-essentials">${dict.btnEssentials}</button>
        <button type="button" class="mm-cb-btn mm-cb-btn-accept" id="mm-cb-accept">${dict.btnAcceptAll}</button>
      </div>
    `;

    banner.querySelector('#mm-cb-essentials').addEventListener('click', () => {
      applyConsentDecision('essentials');
    });
    banner.querySelector('#mm-cb-accept').addEventListener('click', () => {
      applyConsentDecision('all');
    });

    if (forceShow || !getConsent()) {
      banner.classList.add('visible');
    } else {
      banner.classList.remove('visible');
    }
  }

  function injectFooterCookieLink() {
    const legalLine = document.querySelector('.footer-legal-line');
    if (!legalLine) return;
    const dict = i18n[getLang()];

    let btn = legalLine.querySelector('.mm-footer-cookie-btn');
    if (!btn) {
      const sep = document.createElement('span');
      sep.textContent = ' · ';
      btn = document.createElement('button');
      btn.type = 'button';
      btn.className = 'mm-footer-cookie-btn';
      btn.addEventListener('click', () => window.openCookieSettings());
      legalLine.appendChild(sep);
      legalLine.appendChild(btn);
    }
    btn.textContent = dict.footerCookieBtn;
  }

  function loadAiWidget() {
    if (typeof window.__mmSyncAiWidget === 'function') {
      window.__mmSyncAiWidget();
      return;
    }
    if (document.getElementById('mm-ai-widget-script')) return;
    const s = document.createElement('script');
    s.id = 'mm-ai-widget-script';
    s.defer = true;
    s.src = (window.location.pathname.includes('/blog/') ? '../../ai-widget.js?v=20261211n' : 'ai-widget.js?v=20261211n') + '?v=20261211l';
    document.body.appendChild(s);
  }
  function applyConsentDecision(choice) {
    setConsent(choice);
    const banner = document.getElementById('mm-cookie-banner');
    if (banner) banner.classList.remove('visible');

    if (choice === 'all') {
      if (needsReloadForMailerLite) {
        window.location.reload();
        return;
      }
      loadMailerLite();
      loadNeetoCal();
      loadAiWidget();
    } else {
      disableMailerLite();
      renderMailerLiteFallbacks();
      disableNeetoCal();
      renderNeetoCalFallbacks();
      loadAiWidget();
    }
  }

  window.openCookieSettings = function () {
    renderBanner(true);
  };

  function initReadMetrics() {
    if (window.__readMetricsBound) return;
    window.__readMetricsBound = true;

    var root = document.querySelector('.article-body') || document.querySelector('main') || document.body;
    var rawText = (root && root.innerText) ? root.innerText.trim() : '';
    var words = rawText ? rawText.split(/\s+/).length : 0;
    var expectedSec = Math.max(12, Math.min(240, Math.round(words / 3.5)));

    var maxScrollPct = 0;
    var activeMs = 0;
    var visibleSince = document.visibilityState === 'visible' ? Date.now() : null;
    var sent = false;

    function updateDepth() {
      var doc = document.documentElement;
      var scrollTop = window.pageYOffset || doc.scrollTop || 0;
      var viewH = window.innerHeight || doc.clientHeight || 0;
      var totalH = Math.max(doc.scrollHeight || 0, (root ? root.offsetHeight : 0), 1);
      var pct = Math.min(100, Math.max(0, Math.round(((scrollTop + viewH) / totalH) * 100)));
      if (pct > maxScrollPct) maxScrollPct = pct;
    }

    function bucketScroll(p) {
      if (p >= 90) return 100;
      if (p >= 70) return 75;
      if (p >= 45) return 50;
      if (p >= 20) return 25;
      return 0;
    }

    function bucketSec(s) {
      if (s >= 180) return '180s+';
      if (s >= 90) return '90s';
      if (s >= 45) return '45s';
      if (s >= 20) return '20s';
      if (s >= 10) return '10s';
      return '5s';
    }

    function bucketRatio(sec) {
      var r = Math.round((sec / expectedSec) * 100);
      if (r >= 100) return 100;
      if (r >= 75) return 75;
      if (r >= 50) return 50;
      if (r >= 25) return 25;
      return 10;
    }

    function flushRead() {
      if (sent) return;
      if (visibleSince !== null) {
        activeMs += Date.now() - visibleSince;
        visibleSince = null;
      }
      updateDepth();

      var spentSec = Math.round(activeMs / 1000);
      if (spentSec < 5) return;

      if (window.goatcounter && typeof window.goatcounter.count === 'function') {
        sent = true;
        var cleanPath = (window.location.pathname || '/').replace(/\.html$/i, '').replace(/\/$/, '') || '/home';
        var sClass = bucketScroll(maxScrollPct);
        var tClass = bucketSec(spentSec);
        var pClass = bucketRatio(spentSec);

        window.goatcounter.count({
          path: '/read' + cleanPath + '/s' + sClass + '-t' + tClass + '-p' + pClass,
          title: 'read | s' + sClass + '% | t' + tClass + ' | p' + pClass + '% (' + words + 'w)',
          event: true
        });
      }
    }

    window.addEventListener('scroll', updateDepth, { passive: true });
    document.addEventListener('visibilitychange', function () {
      if (document.visibilityState === 'hidden') {
        if (visibleSince !== null) {
          activeMs += Date.now() - visibleSince;
          visibleSince = null;
        }
        flushRead();
      } else {
        visibleSince = Date.now();
      }
    });
    window.addEventListener('pagehide', flushRead);
    updateDepth();
  }

  function init() {
    injectStyles();
    initReadMetrics();
    injectFooterCookieLink();

    loadAiWidget();
    const currentConsent = getConsent();
    if (currentConsent === 'all') {
      loadMailerLite();
      loadNeetoCal();
      renderBanner(false);
    } else if (currentConsent === 'essentials') {
      disableMailerLite();
      renderMailerLiteFallbacks();
      disableNeetoCal();
      renderNeetoCalFallbacks();
      renderBanner(false);
    } else {
      renderMailerLiteFallbacks();
      renderNeetoCalFallbacks();
      renderBanner(true);
    }

    const observer = new MutationObserver(() => {
      injectFooterCookieLink();
      const banner = document.getElementById('mm-cookie-banner');
      if (banner && banner.classList.contains('visible')) {
        renderBanner(true);
      }
      if (getConsent() !== 'all') {
        renderMailerLiteFallbacks();
        renderNeetoCalFallbacks();
      }
    });
    observer.observe(document.documentElement, {
      attributes: true,
      attributeFilter: ['lang']
    });
  }

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', init);
  } else {
    init();
  }
})();

