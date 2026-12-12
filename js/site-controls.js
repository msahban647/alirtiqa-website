(function () {
  const THEME_KEY = 'alirtiqa_theme';
  const LANG_KEY = 'alirtiqa_lang';

  const SUN_ICON = '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><circle cx="12" cy="12" r="4"></circle><path d="M12 2v2"></path><path d="M12 20v2"></path><path d="m4.93 4.93 1.41 1.41"></path><path d="m17.66 17.66 1.41 1.41"></path><path d="M2 12h2"></path><path d="M20 12h2"></path><path d="m6.34 17.66-1.41 1.41"></path><path d="m19.07 4.93-1.41 1.41"></path></svg>';
  const MOON_ICON = '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M12 3a6 6 0 0 0 9 9 9 9 0 1 1-9-9Z"></path></svg>';
  const GLOBE_ICON = '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><circle cx="12" cy="12" r="10"></circle><path d="M12 2a14.5 14.5 0 0 0 0 20 14.5 14.5 0 0 0 0-20"></path><path d="M2 12h20"></path></svg>';

  let currentTheme = localStorage.getItem(THEME_KEY) === 'light' ? 'light' : 'dark';
  let currentLang = localStorage.getItem(LANG_KEY) === 'ur' ? 'ur' : 'en';

  const originalTitle = document.title;
  const metaDesc = document.querySelector('meta[name="description"]');
  const originalMetaDesc = metaDesc ? metaDesc.getAttribute('content') || '' : '';

  function getUrduDict() {
    const data = window.ALIRTIQA_I18N || {};
    return Object.assign({}, data.common || {}, data.page || {});
  }

  function updateThemeButton() {
    const btn = document.getElementById('theme-toggle');
    if (!btn) return;
    const isDark = currentTheme === 'dark';
    const isUrdu = currentLang === 'ur';
    const icon = isDark ? SUN_ICON : MOON_ICON;
    const label = isUrdu ? (isDark ? 'روشن' : 'تاریک') : (isDark ? 'Light' : 'Dark');
    const aria = isUrdu
      ? (isDark ? 'روشن تھیم پر جائیں' : 'تاریک تھیم پر جائیں')
      : (isDark ? 'Switch to light theme' : 'Switch to dark theme');

    btn.innerHTML = `${icon}<span class="control-label">${label}</span>`;
    btn.setAttribute('aria-label', aria);
    btn.setAttribute('title', aria);
    btn.setAttribute('aria-pressed', String(!isDark));
  }

  function updateLangButton() {
    const btn = document.getElementById('lang-toggle');
    if (!btn) return;
    const isUrdu = currentLang === 'ur';
    const label = isUrdu ? 'English' : 'اردو';
    const aria = isUrdu ? 'Switch language to English' : 'زبان اردو میں تبدیل کریں';

    btn.innerHTML = `${GLOBE_ICON}<span>${label}</span>`;
    btn.setAttribute('aria-label', aria);
    btn.setAttribute('title', aria);
    btn.setAttribute('aria-pressed', String(isUrdu));
  }

  function applyTheme(theme) {
    currentTheme = theme === 'light' ? 'light' : 'dark';
    document.documentElement.setAttribute('data-theme', currentTheme);
    localStorage.setItem(THEME_KEY, currentTheme);
    updateThemeButton();
  }

  function applyLanguage(lang) {
    currentLang = lang === 'ur' ? 'ur' : 'en';
    document.documentElement.lang = currentLang;
    document.documentElement.dir = currentLang === 'ur' ? 'rtl' : 'ltr';
    localStorage.setItem(LANG_KEY, currentLang);

    const dict = getUrduDict();
    const visibleCountEl = document.getElementById('visible-count');
    const preservedVisibleCount = visibleCountEl ? visibleCountEl.textContent : null;

    if (currentLang === 'ur' && dict._title) {
      document.title = dict._title;
    } else {
      document.title = originalTitle;
    }

    if (metaDesc) {
      if (currentLang === 'ur' && dict._description) {
        metaDesc.setAttribute('content', dict._description);
      } else {
        metaDesc.setAttribute('content', originalMetaDesc);
      }
    }

    document.querySelectorAll('[data-i18n]').forEach((el) => {
      const key = el.getAttribute('data-i18n');
      if (el.dataset.enText === undefined) {
        el.dataset.enText = el.textContent;
      }
      if (currentLang === 'ur' && dict[key] !== undefined) {
        el.textContent = dict[key];
      } else {
        el.textContent = el.dataset.enText;
      }
    });

    document.querySelectorAll('[data-i18n-html]').forEach((el) => {
      const key = el.getAttribute('data-i18n-html');
      if (el.dataset.enHtml === undefined) {
        el.dataset.enHtml = el.innerHTML;
      }
      if (currentLang === 'ur' && dict[key] !== undefined) {
        el.innerHTML = dict[key];
      } else {
        el.innerHTML = el.dataset.enHtml;
      }
    });

    if (preservedVisibleCount !== null) {
      const newVisibleCountEl = document.getElementById('visible-count');
      if (newVisibleCountEl) {
        newVisibleCountEl.textContent = preservedVisibleCount;
      }
    }

    document.querySelectorAll('[data-i18n-placeholder]').forEach((el) => {
      const key = el.getAttribute('data-i18n-placeholder');
      if (el.dataset.enPlaceholder === undefined) {
        el.dataset.enPlaceholder = el.getAttribute('placeholder') || '';
      }
      if (currentLang === 'ur' && dict[key] !== undefined) {
        el.setAttribute('placeholder', dict[key]);
      } else {
        el.setAttribute('placeholder', el.dataset.enPlaceholder);
      }
    });

    document.querySelectorAll('[data-i18n-title]').forEach((el) => {
      const key = el.getAttribute('data-i18n-title');
      if (el.dataset.enTitle === undefined) {
        el.dataset.enTitle = el.getAttribute('title') || '';
      }
      if (currentLang === 'ur' && dict[key] !== undefined) {
        el.setAttribute('title', dict[key]);
      } else {
        el.setAttribute('title', el.dataset.enTitle);
      }
    });

    document.querySelectorAll('[data-i18n-aria]').forEach((el) => {
      const key = el.getAttribute('data-i18n-aria');
      if (el.dataset.enAria === undefined) {
        el.dataset.enAria = el.getAttribute('aria-label') || '';
      }
      if (currentLang === 'ur' && dict[key] !== undefined) {
        el.setAttribute('aria-label', dict[key]);
      } else {
        el.setAttribute('aria-label', el.dataset.enAria);
      }
    });

    updateThemeButton();
    updateLangButton();
  }

  document.addEventListener('DOMContentLoaded', () => {
    const themeBtn = document.getElementById('theme-toggle');
    if (themeBtn) {
      themeBtn.addEventListener('click', () => {
        applyTheme(currentTheme === 'dark' ? 'light' : 'dark');
      });
    }

    const langBtn = document.getElementById('lang-toggle');
    if (langBtn) {
      langBtn.addEventListener('click', () => {
        applyLanguage(currentLang === 'en' ? 'ur' : 'en');
      });
    }

    applyTheme(currentTheme);
    applyLanguage(currentLang);
  });
})();
