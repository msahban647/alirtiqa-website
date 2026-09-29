// Dynamic footer year
const yearEl = document.getElementById('year');
if (yearEl) {
  yearEl.textContent = new Date().getFullYear();
}

// Mobile nav toggle
const toggle = document.getElementById('nav-toggle');
const nav = document.getElementById('site-nav');

if (toggle && nav) {
  toggle.addEventListener('click', () => {
    const open = nav.classList.toggle('open');
    toggle.setAttribute('aria-expanded', open);
  });

  nav.querySelectorAll('a').forEach(a => a.addEventListener('click', () => {
    nav.classList.remove('open');
    toggle.setAttribute('aria-expanded', false);
  }));
}

// Feature search and category filtering
const searchInput = document.getElementById('feature-search');
const catButtons = document.querySelectorAll('.cat-btn');
const cards = document.querySelectorAll('.feature-card');
const visibleCountEl = document.getElementById('visible-count');

let currentCategory = 'all';
let currentSearchTerm = '';

function filterFeatures() {
  let count = 0;
  const term = currentSearchTerm.toLowerCase().trim();

  cards.forEach(card => {
    const cardCat = card.getAttribute('data-cat') || '';
    const keywords = (card.getAttribute('data-keywords') || '').toLowerCase();
    const text = card.textContent.toLowerCase();

    const matchesCat = (currentCategory === 'all' || cardCat === currentCategory);
    const matchesSearch = (!term || keywords.includes(term) || text.includes(term));

    if (matchesCat && matchesSearch) {
      card.style.display = 'flex';
      count++;
    } else {
      card.style.display = 'none';
    }
  });

  if (visibleCountEl) {
    visibleCountEl.textContent = count;
  }
}

if (searchInput) {
  searchInput.addEventListener('input', (e) => {
    currentSearchTerm = e.target.value;
    filterFeatures();
  });
}

catButtons.forEach(btn => {
  btn.addEventListener('click', () => {
    catButtons.forEach(b => b.classList.remove('active'));
    btn.classList.add('active');
    currentCategory = btn.getAttribute('data-cat') || 'all';
    filterFeatures();
  });
});

// Language View Mode Switcher (Dual, English, Urdu)
const langButtons = document.querySelectorAll('.lang-btn');
langButtons.forEach(btn => {
  btn.addEventListener('click', () => {
    langButtons.forEach(b => b.classList.remove('active'));
    btn.classList.add('active');

    const mode = btn.getAttribute('data-mode');
    document.body.classList.remove('view-en-only', 'view-ur-only');

    if (mode === 'en') {
      document.body.classList.add('view-en-only');
    } else if (mode === 'ur') {
      document.body.classList.add('view-ur-only');
    }
  });
});

// FAQ Accordion
const faqItems = document.querySelectorAll('.faq-item');
faqItems.forEach(item => {
  const btn = item.querySelector('.faq-question');
  if (btn) {
    btn.addEventListener('click', () => {
      const isOpen = item.classList.contains('open');
      faqItems.forEach(i => {
        i.classList.remove('open');
        const question = i.querySelector('.faq-question');
        if (question) question.setAttribute('aria-expanded', 'false');
      });
      if (!isOpen) {
        item.classList.add('open');
        btn.setAttribute('aria-expanded', 'true');
      }
    });
  }
});

// Smart email link handler
document.querySelectorAll('.email-link').forEach(link => {
  link.addEventListener('click', (e) => {
    const isMobile = /Android|iPhone|iPad|iPod/i.test(navigator.userAgent);
    if (!isMobile) {
      e.preventDefault();
      const mailtoUrl = link.getAttribute('href') || '';
      let targetUrl = 'https://mail.google.com/mail/?view=cm&fs=1&to=alirtiqadevelopers@gmail.com';
      if (mailtoUrl.includes('subject=')) {
        const params = new URLSearchParams(mailtoUrl.split('?')[1]);
        const subject = params.get('subject');
        if (subject) targetUrl += '&su=' + encodeURIComponent(subject);
      }
      window.open(targetUrl, '_blank', 'noopener,noreferrer');
    }
  });
});
