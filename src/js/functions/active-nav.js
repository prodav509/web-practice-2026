export function activeNav({ headerSelector = '.header', navSelector = '.nav__link', sectionIds = [] } = {}) {
  const header = document.querySelector(headerSelector);
  const links = document.querySelectorAll(navSelector);
  const sections = sectionIds.map(id => document.getElementById(id)).filter(Boolean);
  if (!sections.length) return;

  function update() {
    const boundary = (header?.offsetHeight || 0) + 32;
    let current = sections[0].id;

    sections.forEach(section => {
      if (section.getBoundingClientRect().top <= boundary) current = section.id;
    });

    if (window.scrollY > 0 && window.scrollY + window.innerHeight >= document.documentElement.scrollHeight - 4) {
      current = sections[sections.length - 1].id;
    }

    links.forEach(link => {
      const active = link.getAttribute('href') === '#' + current;
      link.classList.toggle('is-active', active);
      if (active) link.setAttribute('aria-current', 'location');
      else link.removeAttribute('aria-current');
    });
  }

  window.addEventListener('scroll', update, { passive: true });
  window.addEventListener('resize', update);
  window.addEventListener('load', update);
  update();
}
