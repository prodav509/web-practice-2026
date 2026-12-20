(function () {
  const burger = document.querySelector('[data-burger]');
  const menu = document.querySelector('[data-menu]');
  const overlay = document.querySelector('[data-menu-overlay]');
  if (!burger || !menu) return;

  const mobile = window.matchMedia('(max-width: 640px)');

  function setOpen(open) {
    burger.classList.toggle('burger--active', open);
    menu.classList.toggle('menu--active', open);
    burger.setAttribute('aria-expanded', String(open));
    burger.setAttribute('aria-label', open ? 'Закрыть меню' : 'Открыть меню');
    document.body.classList.toggle('dis-scroll', open);
  }

  burger.addEventListener('click', () => {
    setOpen(!menu.classList.contains('menu--active'));
  });
  overlay?.addEventListener('click', () => setOpen(false));

  menu.querySelectorAll('[data-menu-item]').forEach(item => {
    item.addEventListener('click', () => setOpen(false));
  });

  document.addEventListener('keydown', event => {
    if (event.key === 'Escape' && menu.classList.contains('menu--active')) {
      setOpen(false);
      burger.focus();
    }
  });

  mobile.addEventListener('change', () => {
    if (!mobile.matches) setOpen(false);
  });
})();
