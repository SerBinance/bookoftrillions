document.addEventListener('DOMContentLoaded', function () {
  const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

  // One page-load reveal for the hero. Content is visible by default,
  // so the page still works if GSAP fails to load.
  if (!reduced && window.gsap) {
    gsap.from('[data-reveal]', {
      y: 24,
      opacity: 0,
      duration: 0.7,
      ease: 'power3.out',
      stagger: 0.12,
      clearProps: 'all'
    });
  }
});