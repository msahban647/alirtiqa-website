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
