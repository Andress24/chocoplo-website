const toggle = document.querySelector('.menu-toggle');
const navigation = document.querySelector('#menu-principal');

if (toggle && navigation) {
  function setMenu(open) {
    navigation.classList.toggle('menu-open', open);
    toggle.setAttribute('aria-expanded', String(open));
    toggle.setAttribute('aria-label', open ? 'Cerrar menú' : 'Abrir menú');
  }

  toggle.addEventListener('click', () => setMenu(toggle.getAttribute('aria-expanded') === 'false'));
  navigation.addEventListener('click', (event) => {
    if (event.target.closest('a')) setMenu(false);
  });
  document.addEventListener('keydown', (event) => {
    if (event.key === 'Escape' && toggle.getAttribute('aria-expanded') === 'true') {
      setMenu(false);
      toggle.focus();
    }
  });
  window.matchMedia('(max-width: 680px)').addEventListener('change', () => setMenu(false));
  document.documentElement.classList.add('menu-ready');
}
