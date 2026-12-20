export function initAdvicesSlider() {
  const slider = document.querySelector('[data-advices-slider]');
  if (!slider) return;

  const scrollbar = document.querySelector('[data-advices-scrollbar]');

  function updateScrollbar() {
    if (!scrollbar) return;

    const maxScroll = slider.scrollWidth - slider.clientWidth;
    scrollbar.hidden = maxScroll <= 1;
    slider.classList.toggle('has-scrollbar', maxScroll > 1);

    scrollbar.value = maxScroll > 1
      ? Math.round((slider.scrollLeft / maxScroll) * 100)
      : 0;
    scrollbar.setAttribute('aria-valuetext', scrollbar.value + '%');
    const thumbSize = slider.scrollWidth > 0
      ? Math.min(100, slider.clientWidth / slider.scrollWidth * 100)
      : 100;
    scrollbar.style.setProperty('--scroll-thumb', thumbSize + '%');
  }

  if (scrollbar) {
    scrollbar.addEventListener('input', () => {
      // Отключаем привязку к карточкам, пока перемещаем ползунок.
      slider.classList.add('is-scrubbing');
      const maxScroll = slider.scrollWidth - slider.clientWidth;
      slider.scrollLeft = maxScroll * Number(scrollbar.value) / 100;
      scrollbar.setAttribute('aria-valuetext', scrollbar.value + '%');
    });

    slider.addEventListener('scroll', updateScrollbar, { passive: true });
    window.addEventListener('resize', updateScrollbar);
    window.addEventListener('load', updateScrollbar);
    updateScrollbar();
  }

  let startX = 0;
  let startScroll = 0;
  let dragging = false;

  slider.addEventListener('pointerdown', event => {
    slider.classList.remove('is-scrubbing');
    if (event.pointerType !== 'mouse' || event.button !== 0) return;
    dragging = true;
    startX = event.clientX;
    startScroll = slider.scrollLeft;
    slider.classList.add('is-grabbing');
    slider.setPointerCapture(event.pointerId);
  });

  slider.addEventListener('pointermove', event => {
    if (!dragging) return;
    event.preventDefault();
    slider.scrollLeft = startScroll - (event.clientX - startX);
  });

  function stopDrag() {
    dragging = false;
    slider.classList.remove('is-grabbing');
  }

  slider.addEventListener('pointerup', stopDrag);
  slider.addEventListener('pointercancel', stopDrag);
  slider.addEventListener('lostpointercapture', stopDrag);

  slider.addEventListener('wheel', () => {
    slider.classList.remove('is-scrubbing');
  }, { passive: true });

  slider.addEventListener('keydown', event => {
    if (event.key !== 'ArrowLeft' && event.key !== 'ArrowRight') return;
    event.preventDefault();
    slider.classList.remove('is-scrubbing');
    slider.scrollBy({
      left: slider.clientWidth * (event.key === 'ArrowRight' ? 0.8 : -0.8),
      behavior: window.matchMedia('(prefers-reduced-motion: reduce)').matches ? 'instant' : 'smooth'
    });
  });

  const count = document.querySelector('.advices__count');
  const n = slider.querySelectorAll('.advice-card').length;
  const word = n % 10 === 1 && n % 100 !== 11
    ? 'совет'
    : n % 10 >= 2 && n % 10 <= 4 && (n % 100 < 10 || n % 100 >= 20)
      ? 'совета'
      : 'советов';
  if (count) count.textContent = n + ' ' + word;
}
