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

// Scroll-spy for active nav link
const sections = document.querySelectorAll('section[id]');
const navLinks = document.querySelectorAll('#site-nav a');

if (sections.length && navLinks.length) {
  const spy = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        navLinks.forEach(l => l.classList.remove('active'));
        const link = document.querySelector(`#site-nav a[href="#${entry.target.id}"]`);
        if (link) link.classList.add('active');
      }
    });
  }, { rootMargin: '-40% 0px -55% 0px' });

  sections.forEach(s => spy.observe(s));
}

// Smart email link handler
// Prevents stuck blank tabs on desktops without a configured email app by opening Gmail compose directly,
// while preserving native mail client triggers on mobile devices.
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
