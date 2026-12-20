export function smoothScroll(headerSelector = '.header') {
  const header = document.querySelector(headerSelector);
  const reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)');

  document.querySelectorAll('a[href^="#"]').forEach(link => {
    link.addEventListener('click', event => {
      const hash = link.getAttribute('href');
      const target = document.getElementById(hash.slice(1));
      if (!target) return;

      event.preventDefault();
      const top = target.getBoundingClientRect().top + window.scrollY - (header?.offsetHeight || 0);
      window.scrollTo({ top, behavior: reduceMotion.matches ? 'instant' : 'smooth' });
      if (window.location.hash !== hash) history.replaceState(null, '', hash);
    });
  });
}
