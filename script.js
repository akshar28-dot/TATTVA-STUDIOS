(() => {
  const reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  const year = document.getElementById('year');
  if (year) year.textContent = new Date().getFullYear();

  const progress = document.querySelector('.scroll-progress span');
  const updateProgress = () => {
    if (!progress) return;
    const max = document.documentElement.scrollHeight - window.innerHeight;
    const ratio = max > 0 ? window.scrollY / max : 0;
    progress.style.width = `${Math.min(100, Math.max(0, ratio * 100))}%`;
  };
  updateProgress();
  window.addEventListener('scroll', updateProgress, { passive: true });
  window.addEventListener('resize', updateProgress);

  if (reduceMotion || !('IntersectionObserver' in window)) return;
  document.documentElement.classList.add('js-motion');

  const targets = [
    '.bio-photo-wrap', '.bio-copy', '.featured-copy', '.featured-gallery',
    '.quote-section blockquote', '.quote-credit', '.award-main', '.award-card',
    '.contact > div', '.email-button', '.footer-brand'
  ];
  document.querySelectorAll(targets.join(',')).forEach((el, index) => {
    el.classList.add('reveal');
    if (index % 4 === 1) el.classList.add('reveal-delay-1');
    if (index % 4 === 2) el.classList.add('reveal-delay-2');
    if (index % 4 === 3) el.classList.add('reveal-delay-3');
  });

  const observer = new IntersectionObserver((entries, obs) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        entry.target.classList.add('is-visible');
        obs.unobserve(entry.target);
      }
    });
  }, { threshold: 0.12, rootMargin: '0px 0px -35px 0px' });
  document.querySelectorAll('.reveal').forEach(el => observer.observe(el));
})();
