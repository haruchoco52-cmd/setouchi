(() => {
  const reveal = (el) => el.classList.add('is-visible');

  const countUp = (el) => {
    const target = parseInt(el.getAttribute('data-count'), 10);
    const dur = 1400;
    const t0 = performance.now();
    const tick = (t) => {
      const p = Math.min(1, (t - t0) / dur);
      const eased = 1 - Math.pow(1 - p, 3);
      el.textContent = String(Math.round(target * eased));
      if (p < 1) requestAnimationFrame(tick);
    };
    requestAnimationFrame(tick);
  };

  const revealEls = [...document.querySelectorAll('[data-reveal]')];
  const countEls = [...document.querySelectorAll('[data-count]')];
  const barEls = [...document.querySelectorAll('[data-bar]')];

  const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

  if (reducedMotion || !('IntersectionObserver' in window)) {
    revealEls.forEach(reveal);
    countEls.forEach((el) => { el.textContent = el.getAttribute('data-count'); });
    barEls.forEach((el) => { el.style.width = el.getAttribute('data-bar') + '%'; });
    return;
  }

  const io = new IntersectionObserver((entries) => {
    entries.forEach((entry) => {
      if (!entry.isIntersecting) return;
      const el = entry.target;
      if (el.hasAttribute('data-reveal')) reveal(el);
      if (el.hasAttribute('data-count') && !el._counted) {
        el._counted = true;
        countUp(el);
      }
      if (el.hasAttribute('data-bar')) el.style.width = el.getAttribute('data-bar') + '%';
      io.unobserve(el);
    });
  }, { threshold: 0.15, rootMargin: '0px 0px -40px 0px' });

  [...revealEls, ...countEls, ...barEls].forEach((el) => io.observe(el));
})();
