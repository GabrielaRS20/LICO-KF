// Product catalog (update image names to match your files in /img)
const products = [
  { id: 1, name: "Smirnoff 750ml", price: 7500, image: "https://tse3.mm.bing.net/th/id/OIP.fVu00-qB72LOhqqX3l-lmAHaHf?rs=1&pid=ImgDetMain&o=7&rm=3" },
  { id: 2, name: "Flor de Caña 1L", price: 11500, image: "https://tse4.mm.bing.net/th/id/OIP.lj_jI7hkYEtek_F7Pe8uZgHaHa?w=1800&h=1800&rs=1&pid=ImgDetMain&o=7&rm=3" },
  { id: 3, name: "Heineken 6-pack", price: 5200, image: "https://th.bing.com/th/id/R.f9c5c2d0102705849461464160625ae9?rik=iyw4sCqUyc2jrQ&pid=ImgRaw&r=0" },
];

let cart = [];

// Render product list
function renderProducts() {
  const container = document.getElementById("product-list");
  container.innerHTML = "";

  products.forEach((product) => {
    const card = document.createElement("div");
    card.className = "product-card";

    card.innerHTML = `
      <div class="product-image-wrapper">
        <img 
          src="${product.image}" 
          alt="${product.name}" 
          class="product-image"
          onerror="this.src='https://via.placeholder.com/400x300?text=Sin+imagen';"
        >
      </div>
      <h3 class="product-name">${product.name}</h3>
      <p class="product-price">₡${product.price}</p>
      <div class="product-controls">
        <label>
          Cantidad:
          <input type="number" min="1" value="1" id="qty-${product.id}">
        </label>
        <button class="add-btn" onclick="addToCart(${product.id})">
          Agregar
        </button>
      </div>
    `;

    container.appendChild(card);
  });
}

// Add product to cart
function addToCart(productId) {
  const qtyInput = document.getElementById(`qty-${productId}`);
  const quantity = parseInt(qtyInput.value, 10);
  if (isNaN(quantity) || quantity <= 0) return;

  const product = products.find((p) => p.id === productId);
  if (!product) return;

  const existing = cart.find((item) => item.id === productId);
  if (existing) {
    existing.quantity += quantity;
  } else {
    cart.push({ ...product, quantity });
  }

  renderCart();
}

// Render cart
function renderCart() {
  const container = document.getElementById("cart");
  const totalEl = document.getElementById("cart-total");
  container.innerHTML = "";

  if (cart.length === 0) {
    container.innerHTML = `<p style="font-size: 13px; color: #9ca3af;">Aún no hay productos en el carrito.</p>`;
    totalEl.textContent = "0";
    return;
  }

  let total = 0;

  cart.forEach((item, index) => {
    const lineTotal = item.price * item.quantity;
    total += lineTotal;

    const div = document.createElement("div");
    div.className = "cart-item";
    div.innerHTML = `
      <div class="cart-item-header">
        <span>${item.name}</span>
        <span>₡${lineTotal}</span>
      </div>
      <div class="cart-item-meta">
        <span>Cantidad: ${item.quantity}</span>
        <span>₡${item.price} c/u</span>
      </div>
      <button class="remove-btn" onclick="removeFromCart(${index})">Quitar</button>
    `;
    container.appendChild(div);
  });

  totalEl.textContent = total;
}

// Remove item from cart by index
function removeFromCart(index) {
  cart.splice(index, 1);
  renderCart();
}

// Send order via WhatsApp
function sendOrder() {
  if (cart.length === 0) {
    alert("El carrito está vacío.");
    return;
  }

  const name = document.getElementById("customer-name").value.trim();
  const phone = document.getElementById("customer-phone").value.trim();
  const address = document.getElementById("customer-address").value.trim();

  if (!name || !phone || !address) {
    alert("Por favor complete sus datos (nombre, teléfono y dirección).");
    return;
  }

  let message = `Nuevo pedido de ${name}%0A`;
  message += `Teléfono cliente: ${phone}%0A`;
  message += `Dirección: ${address}%0A%0A`;
  message += `Detalle del pedido:%0A`;

  cart.forEach((item) => {
    message += `- ${item.name} x ${item.quantity} (₡${item.price} c/u)%0A`;
  });

  const total = document.getElementById("cart-total").textContent;
  message += `%0ATotal: ₡${total}%0A`;

  // Fixed WhatsApp destination number (Costa Rica)
  const businessNumber = "50687642816";

  const url = `https://wa.me/${businessNumber}?text=${message}`;
  window.open(url, "_blank");
}

// Set footer year
function setCurrentYear() {
  const yearSpan = document.getElementById("year");
  if (yearSpan) {
    yearSpan.textContent = new Date().getFullYear();
  }
}

// Initial setup
document.addEventListener("DOMContentLoaded", () => {
  renderProducts();
  renderCart();
  setCurrentYear();
  document
    .getElementById("send-order-btn")
    .addEventListener("click", sendOrder);
});
