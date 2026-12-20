import './_components.js';
import { smoothScroll } from './functions/smooth-scroll.js';
import { activeNav } from './functions/active-nav.js';
import { initAdvicesSlider } from './functions/advices-slider.js';

document.addEventListener('DOMContentLoaded', () => {
  smoothScroll('.header');

  activeNav({
    headerSelector: '.header',
    navSelector: '.nav__link',
    sectionIds: ['home', 'reviews', 'calendar']
  });

  initAdvicesSlider();
});
