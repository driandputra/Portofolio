(() => {
  const header = document.querySelector('header');
  const button = document.getElementById('burger');
  const nav = document.getElementById('nav');
  if (!header || !button || !nav) return;

  const mobile = matchMedia('(max-width:760px)');
  const isOpen = () => header.classList.contains('menu-open');
  const setOpen = open => {
    header.classList.toggle('menu-open', open);
    button.setAttribute('aria-expanded', String(open));
    button.setAttribute('aria-label', open ? 'Close menu' : 'Open menu');
  };

  button.addEventListener('click', () => setOpen(!isOpen()));
  nav.addEventListener('click', e => { if (e.target.closest('a')) setOpen(false); });
  document.addEventListener('click', e => { if (isOpen() && !header.contains(e.target)) setOpen(false); });
  document.addEventListener('keydown', e => {
    if (e.key === 'Escape' && isOpen()) { setOpen(false); button.focus(); }
  });
  mobile.addEventListener('change', () => setOpen(false));
})();
