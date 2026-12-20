// Dynamic footer year
const yearEl = document.getElementById('year');
if (yearEl) {
  yearEl.textContent = new Date().getFullYear();
}

// Product pages link to this form with a product slug so visitors do not need
// to choose the product again after asking for a demo or quote.
const inquiryProduct = new URLSearchParams(window.location.search).get('product');
const productValues = {
  'trading-inventory': 'Trading & Inventory ERP',
  'travel-agency': 'Travel Agency ERP',
  'qurbani-management': 'Qurbani Management Software',
  'employee-attendance': 'Employee Attendance System',
  'database-backup-restore': 'Database Backup & Restore Utility',
  'irtiqa-e-taleem': 'Irtiqa-e-Taleem',
  'madarsa-management': 'Madarsa Management System'
};
const inquiryProductSelect = document.getElementById('inq-product');
if (inquiryProductSelect && productValues[inquiryProduct]) {
  inquiryProductSelect.value = productValues[inquiryProduct];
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
  const closeMenu = () => {
    nav.classList.remove('open');
    toggle.setAttribute('aria-expanded', 'false');
  };

  toggle.addEventListener('click', () => {
    const open = nav.classList.toggle('open');
    toggle.setAttribute('aria-expanded', String(open));
  });

  nav.querySelectorAll('a').forEach(a => a.addEventListener('click', closeMenu));
  document.addEventListener('keydown', event => {
    if (event.key === 'Escape' && nav.classList.contains('open')) {
      closeMenu();
      toggle.focus();
    }
  });
  document.addEventListener('click', event => {
    if (nav.classList.contains('open') && !event.target.closest('#site-header')) closeMenu();
  });
  window.matchMedia('(min-width: 781px)').addEventListener?.('change', closeMenu);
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

    let activeLinkUpdatePending = false;
    const scheduleActiveLinkUpdate = () => {
      if (activeLinkUpdatePending) return;
      activeLinkUpdatePending = true;
      window.requestAnimationFrame(() => {
        updateActiveLink();
        activeLinkUpdatePending = false;
      });
    };

    window.addEventListener('scroll', scheduleActiveLinkUpdate, { passive: true });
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

// Quick Inquiry Form handler (FormSubmit / Formspree compatible)
const inquiryForm = document.getElementById('quick-inquiry-form');
if (inquiryForm) {
  const statusEl = document.getElementById('form-status');
  const submitBtn = inquiryForm.querySelector('button[type="submit"]');

  inquiryForm.addEventListener('submit', async (e) => {
    e.preventDefault();
    const isUrdu = document.documentElement.lang === 'ur';
    const endpoint = inquiryForm.getAttribute('action') || '';

    if (statusEl) {
      statusEl.classList.remove('is-error');
      statusEl.textContent = isUrdu ? 'بھیجا جا رہا ہے...' : 'Sending inquiry...';
    }
    if (submitBtn) submitBtn.disabled = true;

    try {
      const res = await fetch(endpoint, {
        method: 'POST',
        headers: { 'Accept': 'application/json' },
        body: new FormData(inquiryForm)
      });

      if (res.ok) {
        inquiryForm.reset();
        if (statusEl) {
          statusEl.textContent = isUrdu
            ? 'شکریہ! آپ کی انکوائری موصول ہو گئی ہے، ہم جلد رابطہ کریں گے۔'
            : 'Thank you! Your inquiry has been sent. We will reply shortly.';
        }
      } else {
        throw new Error('Request failed');
      }
    } catch (err) {
      if (statusEl) {
        statusEl.classList.add('is-error');
        statusEl.textContent = isUrdu
          ? 'ارسال میں مسئلہ پیش آیا۔ براہِ کرم واٹس ایپ یا ای میل کے ذریعے رابطہ کریں۔'
          : 'Could not submit right now. Please reach us directly via WhatsApp or Email.';
      }
    } finally {
      if (submitBtn) submitBtn.disabled = false;
    }
  });
}

// FAQ Accordion
const faqItems = document.querySelectorAll('.faq-item');
faqItems.forEach(item => {
  const btn = item.querySelector('.faq-question');
  if (btn) {
    btn.addEventListener('click', () => {
      const isOpen = item.classList.contains('open');
      faqItems.forEach(i => {
        i.classList.remove('open');
        const q = i.querySelector('.faq-question');
        if (q) q.setAttribute('aria-expanded', 'false');
      });
      if (!isOpen) {
        item.classList.add('open');
        btn.setAttribute('aria-expanded', 'true');
      }
    });
  }
});
