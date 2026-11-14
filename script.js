const cartCount = document.querySelector('#cart-count');
const toast = document.querySelector('.toast');
let count = 0;

document.querySelectorAll('.add').forEach((button) => {
  button.addEventListener('click', () => {
    count += 1;
    cartCount.textContent = count;
    toast.textContent = `«${button.dataset.product}» додано до кошика 🐾`;
    toast.classList.add('show');
    window.clearTimeout(window.toastTimer);
    window.toastTimer = window.setTimeout(() => toast.classList.remove('show'), 2600);
  });
});

document.querySelector('#subscribe-form').addEventListener('submit', (event) => {
  event.preventDefault();
  event.currentTarget.querySelector('.form-message').textContent = 'Готово! Дякуємо за підписку 🐾';
  event.currentTarget.reset();
});

const menuButton = document.querySelector('.menu-button');
const nav = document.querySelector('.nav');
menuButton.addEventListener('click', () => {
  const open = menuButton.getAttribute('aria-expanded') === 'true';
  menuButton.setAttribute('aria-expanded', String(!open));
  nav.style.display = open ? '' : 'flex';
  if (!open) Object.assign(nav.style, { position: 'absolute', top: '70px', left: '0', right: '0', background: '#fffaf1', padding: '20px', flexDirection: 'column', zIndex: '10', boxShadow: '0 8px 15px #0001' });
});
