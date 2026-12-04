const supabaseClient = window.supabase.createClient(window.SUPABASE_URL, window.SUPABASE_PUBLISHABLE_KEY);
const cartCount = document.querySelector('#cart-count');
const toast = document.querySelector('.toast');
const productGrid = document.querySelector('#product-grid');
let count = 0;

function money(value) { return `${Number(value || 0).toLocaleString('uk-UA')} ₴`; }

function renderProducts(products) {
  if (!products.length) { productGrid.innerHTML = '<p class="catalog-status">Товари скоро з’являться 🐾</p>'; return; }
  productGrid.innerHTML = products.map((product, index) => `
    <article class="product-card"><div class="product-image ${['warm', 'mint', 'peach', 'blue'][index % 4]}">
      ${product.badge ? `<span class="badge ${product.badge.includes('%') ? 'sale' : ''}">${product.badge}</span>` : ''}
      ${product.image_url ? `<img src="${product.image_url}" alt="${product.name}" loading="lazy">` : ''}</div>
      <p class="brand">${product.brand || product.category}</p><h3>${product.name}</h3>
      ${product.description ? `<p class="product-description">${product.description}</p>` : ''}
      <div class="price-row"><strong>${money(product.price)} ${product.old_price ? `<del>${money(product.old_price)}</del>` : ''}</strong><button class="add" data-product="${product.name}" aria-label="Додати ${product.name} у кошик">+</button></div></article>`).join('');
}

async function loadProducts() {
  const { data, error } = await supabaseClient.from('products').select('*').eq('is_active', true).order('created_at', { ascending: false });
  if (error) { productGrid.innerHTML = '<p class="catalog-status">Каталог тимчасово недоступний. Спробуйте оновити сторінку.</p>'; console.error(error); return; }
  renderProducts(data || []);
}

productGrid.addEventListener('click', (event) => {
  const button = event.target.closest('.add'); if (!button) return;
  count += 1; cartCount.textContent = count; toast.textContent = `«${button.dataset.product}» додано до кошика 🐾`; toast.classList.add('show');
  window.clearTimeout(window.toastTimer); window.toastTimer = window.setTimeout(() => toast.classList.remove('show'), 2600);
});

document.querySelector('#subscribe-form').addEventListener('submit', (event) => { event.preventDefault(); event.currentTarget.querySelector('.form-message').textContent = 'Готово! Дякуємо за підписку 🐾'; event.currentTarget.reset(); });
const menuButton = document.querySelector('.menu-button'); const nav = document.querySelector('.nav');
menuButton.addEventListener('click', () => { const open = menuButton.getAttribute('aria-expanded') === 'true'; menuButton.setAttribute('aria-expanded', String(!open)); nav.style.display = open ? '' : 'flex'; if (!open) Object.assign(nav.style, { position: 'absolute', top: '70px', left: '0', right: '0', background: '#fffaf1', padding: '20px', flexDirection: 'column', zIndex: '10', boxShadow: '0 8px 15px #0001' }); });
loadProducts();
