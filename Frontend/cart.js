// cart.js
let cart = [];
// Cargar carrito de localStorage si existe
if (localStorage.getItem('cart')) {
  try {
    cart = JSON.parse(localStorage.getItem('cart')) || [];
  } catch (e) {
    cart = [];
  }
}


function renderCart() {
  // Para index2.html
  const cartList = document.getElementById('cart-list');
  const cartTotal = document.getElementById('cart-total');
  if (cartList && cartTotal) {
    cartList.innerHTML = '';
    let total = 0;
    cart.forEach((item, idx) => {
      const li = document.createElement('li');
      li.className = 'flex justify-between items-center mb-1';
      li.innerHTML = `
        <span>${item.name} - $${item.price}</span>
        <button class="remove-from-cart bg-red-500 text-white rounded px-2 py-1 ml-2" data-idx="${idx}">Eliminar</button>
      `;
      cartList.appendChild(li);
      total += item.price;
    });
    cartTotal.textContent = `Total: $${total}`;
  }

  // Para index5.html (Order Summary y totales)
  const orderSummary = document.getElementById('order-summary-list');
  const subtotalEl = document.getElementById('cart-subtotal');
  const shippingEl = document.getElementById('cart-shipping');
  const discountEl = document.getElementById('cart-discount');
  const totalFinalEl = document.getElementById('cart-total-final');
  if (orderSummary) {
    orderSummary.innerHTML = '';
    if (cart.length === 0) {
      orderSummary.innerHTML = '<p class="text-[#6e7377]">El carrito está vacío.</p>';
      if (subtotalEl) subtotalEl.textContent = '$0';
      if (shippingEl) shippingEl.textContent = '$0';
      if (discountEl) discountEl.textContent = '$0';
      if (totalFinalEl) totalFinalEl.textContent = '$0';
      return;
    }
    let subtotal = 0;
    cart.forEach((item, idx) => {
      const div = document.createElement('div');
      div.className = 'flex gap-4 bg-neutral-50 px-4 py-3 justify-between items-center';
      div.innerHTML = `
        <div class="flex flex-row items-center flex-1 gap-3">
          <img src="${item.img || ''}" alt="${item.name}" class="w-12 h-12 object-cover rounded" style="background:#eee;" onerror="this.style.display='none'" />
          <div class="flex flex-col justify-center">
            <p class="text-[#141415] text-base font-medium leading-normal">${item.name}</p>
          </div>
        </div>
        <div class="shrink-0"><p class="text-[#141415] text-base font-normal leading-normal">$${item.price}</p></div>
        <button class="remove-from-cart-summary bg-red-500 text-white rounded px-2 py-1 ml-2" data-idx="${idx}">Eliminar</button>
      `;
      orderSummary.appendChild(div);
      subtotal += item.price;
    });
    // Shipping y discount
    let shipping = cart.length > 0 ? 10 : 0;
    let discount = subtotal > 200 ? 20 : 0;
    let total = subtotal + shipping - discount;
    if (subtotalEl) subtotalEl.textContent = `$${subtotal}`;
    if (shippingEl) shippingEl.textContent = `$${shipping}`;
    if (discountEl) discountEl.textContent = discount > 0 ? `-$${discount}` : '$0';
    if (totalFinalEl) totalFinalEl.textContent = `$${total}`;
  }
}

document.addEventListener('DOMContentLoaded', function() {
  // Agregar al carrito (index2.html)
  document.querySelectorAll('.add-to-cart').forEach(btn => {
    btn.addEventListener('click', function() {
      const name = this.getAttribute('data-name');
      const price = parseFloat(this.getAttribute('data-price'));
      cart.push({ name, price });
      localStorage.setItem('cart', JSON.stringify(cart));
      renderCart();
    });
  });

  // Eliminar del carrito (index2.html)
  const cartList = document.getElementById('cart-list');
  if (cartList) {
    cartList.addEventListener('click', function(e) {
      if (e.target.classList.contains('remove-from-cart')) {
        const idx = parseInt(e.target.getAttribute('data-idx'));
        cart.splice(idx, 1);
        localStorage.setItem('cart', JSON.stringify(cart));
        renderCart();
      }
    });
  }

  // Eliminar del carrito (index5.html)
  const orderSummary = document.getElementById('order-summary-list');
  if (orderSummary) {
    orderSummary.addEventListener('click', function(e) {
      if (e.target.classList.contains('remove-from-cart-summary')) {
        const idx = parseInt(e.target.getAttribute('data-idx'));
        cart.splice(idx, 1);
        localStorage.setItem('cart', JSON.stringify(cart));
        renderCart();
      }
    });
  }

  renderCart();
});
