// Dynamic footer year
const yearEl = document.getElementById('year');
if (yearEl) {
  yearEl.textContent = new Date().getFullYear();
}

// Give the sticky header a quiet surface cue after leaving the top of the page.
const siteHeader = document.getElementById('site-header');
if (siteHeader) {
  const updateHeader = () => siteHeader.classList.toggle('is-scrolled', window.scrollY > 12);
  updateHeader();
  window.addEventListener('scroll', updateHeader, { passive: true });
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

// Keep the active section link in sync with scrolling and direct navigation.
const sections = document.querySelectorAll('section[id]');
const navLinks = document.querySelectorAll('#site-nav a');

if (sections.length && navLinks.length) {
  const sectionLinks = Array.from(navLinks).filter(link =>
    link.getAttribute('href')?.startsWith('#')
  );

  if (sectionLinks.length) {
    const setActiveLink = (id) => {
      const activeLink = sectionLinks.find(link => link.getAttribute('href') === `#${id}`);
      if (!activeLink) return;
      sectionLinks.forEach(link => link.classList.toggle('active', link === activeLink));
    };

    const updateActiveLink = () => {
      const atPageBottom = window.innerHeight + window.scrollY >= document.documentElement.scrollHeight - 2;
      let currentSection = sections[0];

      if (atPageBottom) {
        currentSection = sections[sections.length - 1];
      } else {
        const activationPoint = window.innerHeight * 0.35;
        sections.forEach(section => {
          if (section.getBoundingClientRect().top <= activationPoint) currentSection = section;
        });
      }

      setActiveLink(currentSection.id);
    };

    sectionLinks.forEach(link => {
      link.addEventListener('click', () => {
        const sectionId = link.getAttribute('href').slice(1);
        setActiveLink(sectionId);
      });
    });

    window.addEventListener('scroll', updateActiveLink, { passive: true });
    window.addEventListener('resize', updateActiveLink);
    updateActiveLink();
  }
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
