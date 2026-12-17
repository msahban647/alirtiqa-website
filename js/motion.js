// Progressive scroll reveals: content stays visible if motion is reduced or
// IntersectionObserver is unavailable. A single observer handles each page.
const reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
const revealTargets = document.querySelectorAll([
  '#home .home-copy > *', '#home .home-diagram',
  '#about .about-copy > *', '#about .spec-sheet',
  '#products .section-head', '#products .module',
  '#contact .section-head', '#contact .contact-item',
  '.product-hero > *', '.page-section-head', '.hero-stat-card',
  '.flow-step', '.spotlight-card', '.feature-card', '.fit-card',
  '.cta-banner > *', '.product-page .faq-item'
].join(','));

if (!reduceMotion && 'IntersectionObserver' in window && revealTargets.length) {
  const revealObserver = new IntersectionObserver((entries, observer) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        entry.target.classList.add('is-visible');
        observer.unobserve(entry.target);
      }
    });
  }, { threshold: 0.12, rootMargin: '0px 0px -36px 0px' });

  document.documentElement.classList.add('has-reveal');
  revealTargets.forEach(element => {
    element.classList.add('scroll-reveal');
    const siblings = element.parentElement ? Array.from(element.parentElement.children) : [];
    const stagger = siblings.indexOf(element);
    element.style.setProperty('--reveal-delay', `${Math.min(stagger, 5) * 65}ms`);
    revealObserver.observe(element);
  });
}

// Hero stats subtle count-up on load (respects reduced motion)
const statValues = document.querySelectorAll('.home-stats dd, .hero-stat-card .val');
if (!reduceMotion && statValues.length) {
  statValues.forEach(dd => {
    const raw = dd.textContent.trim();
    const match = raw.match(/^(.*?)(\d+)(.*)$/);
    if (!match) return;
    const [, prefix, numStr, suffix] = match;
    const target = parseInt(numStr, 10);
    if (!target || target <= 1) return;

    const duration = 700;
    const start = performance.now();
    const step = now => {
      const progress = Math.min((now - start) / duration, 1);
      const eased = 1 - Math.pow(1 - progress, 3);
      const current = Math.max(1, Math.round(eased * target));
      dd.textContent = `${prefix}${current}${suffix}`;
      if (progress < 1) {
        requestAnimationFrame(step);
      } else {
        dd.textContent = raw;
      }
    };
    requestAnimationFrame(step);
  });
}
