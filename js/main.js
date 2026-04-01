// CURSOR
  const cursor = document.getElementById('cursor');
  const cursorRing = document.getElementById('cursorRing');
  document.addEventListener('mousemove', e => {
    cursor.style.left = e.clientX - 5 + 'px';
    cursor.style.top = e.clientY - 5 + 'px';
    cursorRing.style.left = e.clientX - 18 + 'px';
    cursorRing.style.top = e.clientY - 18 + 'px';
  });

  // PRODUCTS DATA
  const products = [
    { id:1, name: 'Remera Dry-Fit Pro', cat: 'remeras', emoji: '👕', price: 18500, badge: 'new', sizes: ['S','M','L','XL'] },
    { id:2, name: 'Short Running Elite', cat: 'shorts', emoji: '🩳', price: 22000, oldPrice: 28000, badge: 'sale', sizes: ['S','M','L'] },
    { id:3, name: 'Buzo Oversized Urban', cat: 'buzos', emoji: '🧥', price: 45000, badge: null, sizes: ['M','L','XL','XXL'] },
    { id:4, name: 'Campera Windbreaker', cat: 'camperas', emoji: '🧣', price: 72000, badge: 'new', sizes: ['S','M','L','XL'] },
    { id:5, name: 'Remera Compression', cat: 'remeras', emoji: '👕', price: 21000, badge: null, sizes: ['S','M','L'] },
    { id:6, name: 'Short Training Pro', cat: 'shorts', emoji: '🩳', price: 19500, badge: null, sizes: ['M','L','XL'] },
    { id:7, name: 'Gorra Performance', cat: 'accesorios', emoji: '🧢', price: 12000, badge: 'new', sizes: ['Único'] },
    { id:8, name: 'Buzo Hoodie Premium', cat: 'buzos', emoji: '🧥', price: 55000, oldPrice: 68000, badge: 'sale', sizes: ['M','L','XL'] },
  ];

  let cart = [];
  let currentFilter = 'todos';

  function formatPrice(n) {
    return '$' + n.toLocaleString('es-AR');
  }

  function renderProducts(filter = 'todos') {
    const grid = document.getElementById('productsGrid');
    const filtered = filter === 'todos' ? products : products.filter(p => p.cat === filter);
    grid.innerHTML = filtered.map((p, i) => `
      <div class="product-card" style="animation-delay:${i*0.08}s">
        <div class="product-img-wrap">
          ${p.badge ? `<div class="badge ${p.badge}">${p.badge === 'new' ? 'NUEVO' : 'SALE'}</div>` : ''}
          <span class="product-emoji">${p.emoji}</span>
          <div class="product-overlay">
            <button class="add-btn" onclick="addToCart(${p.id})">+ AGREGAR</button>
          </div>
        </div>
        <div class="product-info">
          <div class="product-cat">${p.cat}</div>
          <div class="product-name">${p.name}</div>
          <div class="product-bottom">
            <div class="product-price">
              ${p.oldPrice ? `<span class="old">${formatPrice(p.oldPrice)}</span>` : ''}
              ${formatPrice(p.price)}
            </div>
            <div class="product-sizes">
              ${p.sizes.slice(0,3).map(s => `<div class="size">${s}</div>`).join('')}
            </div>
          </div>
        </div>
      </div>
    `).join('');
  }

  function filterProducts(cat, btn) {
    currentFilter = cat;
    document.querySelectorAll('.filter-btn').forEach(b => b.classList.remove('active'));
    btn.classList.add('active');
    renderProducts(cat);
  }

  function addToCart(id) {
    const product = products.find(p => p.id === id);
    const existing = cart.find(c => c.id === id);
    if (existing) {
      existing.qty++;
    } else {
      cart.push({ ...product, qty: 1 });
    }
    updateCart();
    showToast();
  }

  function removeFromCart(id) {
    cart = cart.filter(c => c.id !== id);
    updateCart();
  }

  function changeQty(id, delta) {
    const item = cart.find(c => c.id === id);
    if (!item) return;
    item.qty += delta;
    if (item.qty <= 0) { removeFromCart(id); return; }
    updateCart();
  }

  function updateCart() {
    const count = cart.reduce((a, c) => a + c.qty, 0);
    document.getElementById('cartCount').textContent = count;

    const total = cart.reduce((a, c) => a + c.price * c.qty, 0);
    document.getElementById('cartTotal').textContent = formatPrice(total);

    const empty = document.getElementById('cartEmpty');
    const footer = document.getElementById('cartFooter');
    const items = document.getElementById('cartItems');

    if (cart.length === 0) {
      empty.style.display = 'block';
      footer.style.display = 'none';
    } else {
      empty.style.display = 'none';
      footer.style.display = 'block';
    }

    // Render items (keep empty div)
    const existing = items.querySelectorAll('.cart-item');
    existing.forEach(e => e.remove());

    cart.forEach(item => {
      const div = document.createElement('div');
      div.className = 'cart-item';
      div.innerHTML = `
        <div class="cart-item-emoji">${item.emoji}</div>
        <div class="cart-item-info">
          <div class="cart-item-cat">${item.cat}</div>
          <div class="cart-item-name">${item.name}</div>
          <div class="cart-item-price">${formatPrice(item.price)}</div>
          <div class="cart-item-actions">
            <button class="qty-btn" onclick="changeQty(${item.id},-1)">−</button>
            <span class="qty-num">${item.qty}</span>
            <button class="qty-btn" onclick="changeQty(${item.id},1)">+</button>
            <button class="remove-btn" onclick="removeFromCart(${item.id})">🗑</button>
          </div>
        </div>
      `;
      items.appendChild(div);
    });
  }

  function toggleCart() {
    document.getElementById('cartSidebar').classList.toggle('open');
    document.getElementById('cartOverlay').classList.toggle('open');
  }

  let toastTimer;
  function showToast() {
    const t = document.getElementById('toast');
    t.classList.add('show');
    clearTimeout(toastTimer);
    toastTimer = setTimeout(() => t.classList.remove('show'), 2000);
  }

  // INIT
  renderProducts();