// ============================
// CATÁLOGO DE PRODUCTOS
// ============================
// Arreglo de productos disponibles en la licorera.
// Cada objeto contiene:
// - id: identificador único
// - name: nombre a mostrar
// - price: precio en colones
// - image: URL de la imagen
const products = [
  { id: 1, name: "Smirnoff 750ml", price: 7500, image: "img/vodka-smirnoff.png" },
  { id: 2, name: "Flor de Caña 1L", price: 12500, image: "img/flor-de-cana.png" },
  { id: 3, name: "Heineken 6-pack", price: 5500, image: "img/heineken.png" },
  { id: 4, name: "Hypnotic 1L", price: 30000, image: "img/hpnotiq.png" },
];

// Arreglo que representa el carrito de compras.
// Cada elemento del carrito tendrá: id, name, price, image, quantity.
let cart = [];


// ============================
// RENDERIZAR CATÁLOGO
// ============================
// Dibuja las tarjetas de productos dentro del contenedor con id="product-list".
function renderProducts() {
  const container = document.getElementById("product-list");
  // Limpiar el contenedor antes de volver a dibujar
  container.innerHTML = "";

  // Recorremos cada producto del catálogo
  products.forEach((product) => {
    // Crear la tarjeta contenedora del producto
    const card = document.createElement("div");
    card.className = "product-card";

    // Definir el contenido HTML de la tarjeta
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

    // Agregar la tarjeta al contenedor principal del catálogo
    container.appendChild(card);
  });
}


// ============================
// AGREGAR PRODUCTO AL CARRITO
// ============================
// Recibe el id del producto que se quiere agregar al carrito.
function addToCart(productId) {
  // Buscar el input de cantidad correspondiente a este producto
  const qtyInput = document.getElementById(`qty-${productId}`);
  const quantity = parseInt(qtyInput.value, 10);

  // Validar la cantidad (que sea un número y mayor a 0)
  if (isNaN(quantity) || quantity <= 0) return;

  // Buscar el producto en el catálogo
  const product = products.find((p) => p.id === productId);
  if (!product) return;

  // Verificar si el producto ya existe en el carrito
  const existing = cart.find((item) => item.id === productId);

  if (existing) {
    // Si ya existe, solo sumamos la nueva cantidad
    existing.quantity += quantity;
  } else {
    // Si no existe, lo agregamos al carrito con la cantidad seleccionada
    cart.push({ ...product, quantity });
  }

  // Volver a renderizar el carrito para ver los cambios
  renderCart();
}


// ============================
// ACTUALIZAR BADGES DEL CARRITO
// ============================
// Actualiza los números que aparecen:
// - en la pestaña "Mi pedido" (header)
// - en el botón flotante
function updateCartBadge() {
  const headerBadge = document.getElementById("cart-count-badge");
  const floatingBadge = document.getElementById("floating-cart-count");

  // Sumar las cantidades de todos los productos del carrito
  const totalItems = cart.reduce((sum, item) => sum + item.quantity, 0);

  if (headerBadge) {
    headerBadge.textContent = totalItems;
  }
  if (floatingBadge) {
    floatingBadge.textContent = totalItems;
  }
}


// ============================
// RENDERIZAR CARRITO
// ============================
// Dibuja los ítems del carrito en el contenedor con id="cart"
// y recalcula el total a pagar.
function renderCart() {
  const container = document.getElementById("cart");
  const totalEl = document.getElementById("cart-total");

  // Limpiar contenido actual
  container.innerHTML = "";

  // Si el carrito está vacío, mostramos un mensaje
  if (cart.length === 0) {
    container.innerHTML = `<p style="font-size: 13px; color: #9ca3af;">Aún no hay productos en el carrito.</p>`;
    totalEl.textContent = "0";
    updateCartBadge();
    return;
  }

  let total = 0;

  // Recorremos cada producto del carrito
  cart.forEach((item, index) => {
    // Subtotal por producto (precio * cantidad)
    const lineTotal = item.price * item.quantity;
    total += lineTotal;

    // Crear el contenedor del ítem del carrito
    const div = document.createElement("div");
    div.className = "cart-item";

    // Estructura visual del ítem: nombre, subtotal, cantidad, precio unitario y botón quitar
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

    // Agregar ítem al contenedor del carrito
    container.appendChild(div);
  });

  // Mostrar el total acumulado
  totalEl.textContent = total;

  // Actualizar badges del carrito (header + flotante)
  updateCartBadge();
}


// ============================
// QUITAR PRODUCTO DEL CARRITO
// ============================
// Recibe el índice del ítem en el arreglo "cart" y lo elimina.
function removeFromCart(index) {
  // Elimina 1 elemento en la posición "index"
  cart.splice(index, 1);

  // Volver a dibujar el carrito luego de quitar el ítem
  renderCart();
}


// ============================
// ENVIAR PEDIDO POR WHATSAPP
// ============================
// Construye un mensaje con:
// - Datos del cliente (nombre, teléfono, dirección)
// - Detalle del carrito (productos, cantidades, precios)
// - Total del pedido
// Luego abre WhatsApp con ese mensaje listo para enviar.
function sendOrder() {
  // Verificar que el carrito no esté vacío
  if (cart.length === 0) {
    alert("El carrito está vacío.");
    return;
  }

  // Obtener datos del formulario
  const name = document.getElementById("customer-name").value.trim();
  const phone = document.getElementById("customer-phone").value.trim();
  const address = document.getElementById("customer-address").value.trim();

  // Validar que todos los campos estén llenos
  if (!name || !phone || !address) {
    alert("Por favor complete sus datos (nombre, teléfono y dirección).");
    return;
  }

  // Iniciar el mensaje con la información del cliente
  // %0A representa un salto de línea en URLs.
  let message = `Nuevo pedido de ${name}%0A`;
  message += `Teléfono cliente: ${phone}%0A`;
  message += `Dirección: ${address}%0A%0A`;
  message += `Detalle del pedido:%0A`;

  // Agregar cada producto del carrito al mensaje
  cart.forEach((item) => {
    message += `- ${item.name} x ${item.quantity} (₡${item.price} c/u)%0A`;
  });

  // Agregar el total del pedido
  const total = document.getElementById("cart-total").textContent;
  message += `%0ATotal: ₡${total}%0A`;

  // Número de WhatsApp de la licorera (formato internacional Costa Rica)
  const businessNumber = "50687642816";

  // URL oficial de WhatsApp con el número y el texto del mensaje
  const url = `https://wa.me/${businessNumber}?text=${message}`;

  // Abrir WhatsApp en una nueva pestaña o ventana
  window.open(url, "_blank");
}


// ============================
// LIMPIAR CAMPOS DEL FORMULARIO
// ============================
// Deja en blanco los campos:
// - Nombre
// - Teléfono
// - Dirección
// No toca el carrito ni los productos agregados.
function clearOrderForm() {
  const nameInput = document.getElementById("customer-name");
  const phoneInput = document.getElementById("customer-phone");
  const addressInput = document.getElementById("customer-address");

  if (nameInput) nameInput.value = "";
  if (phoneInput) phoneInput.value = "";
  if (addressInput) addressInput.value = "";
}


// ============================
// COLOCAR AÑO ACTUAL EN EL FOOTER
// ============================
// Busca el elemento con id="year" y lo reemplaza por el año actual.
function setCurrentYear() {
  const yearSpan = document.getElementById("year");
  if (yearSpan) {
    yearSpan.textContent = new Date().getFullYear();
  }
}


// ============================
// VISIBILIDAD DEL CARRITO FLOTANTE
// ============================
// Muestra u oculta el botón flotante según la vista activa.
function setFloatingCartVisibility(activeViewId) {
  const floatingCartBtn = document.getElementById("floating-cart");
  if (!floatingCartBtn) return;

  if (activeViewId === "catalog-view") {
    floatingCartBtn.style.display = "flex";
  } else {
    floatingCartBtn.style.display = "none";
  }
}


// ============================
// NAVEGACIÓN ENTRE VISTAS
// ============================
// Configura el comportamiento de las pestañas del menú:
// - Cuando el usuario hace clic en "Catálogo", muestra la vista del catálogo.
// - Cuando hace clic en "Mi pedido", muestra la vista de pedido.
function setupNavigation() {
  // Seleccionamos todos los botones de navegación
  const navLinks = document.querySelectorAll(".nav-link");
  // Seleccionamos todas las vistas disponibles
  const views = document.querySelectorAll(".view");

  navLinks.forEach((link) => {
    link.addEventListener("click", () => {
      // data-target indica el id de la vista que se debe mostrar
      const targetId = link.dataset.target;
      if (!targetId) return;

      // 1) Actualizar la pestaña activa en el menú
      navLinks.forEach((l) => l.classList.remove("nav-link-active"));
      link.classList.add("nav-link-active");

      // 2) Mostrar solo la vista seleccionada
      views.forEach((view) => {
        if (view.id === targetId) {
          view.classList.add("active-view");
        } else {
          view.classList.remove("active-view");
        }
      });

      // 3) Mostrar u ocultar el carrito flotante según la vista
      setFloatingCartVisibility(targetId);

      // 4) Hacer scroll hacia arriba para mejor experiencia
      window.scrollTo({ top: 0, behavior: "smooth" });
    });
  });
}


// ============================
// CONFIGURACIÓN INICIAL
// ============================
// Se ejecuta cuando el DOM ya está completamente cargado.
document.addEventListener("DOMContentLoaded", () => {
  // Dibujar el catálogo de productos
  renderProducts();

  // Dibujar el carrito (vacío al inicio)
  renderCart();

  // Colocar el año actual en el footer
  setCurrentYear();

  // Configurar la navegación entre las vistas (Catálogo / Mi pedido)
  setupNavigation();

  // Al inicio estamos en la vista de catálogo
  setFloatingCartVisibility("catalog-view");

  // Asociar el botón de "Enviar pedido por WhatsApp" a la función sendOrder()
  const sendBtn = document.getElementById("send-order-btn");
  if (sendBtn) {
    sendBtn.addEventListener("click", sendOrder);
  }

  // Asociar el botón "Limpiar datos del formulario" a la función clearOrderForm()
  const clearBtn = document.getElementById("clear-form-btn");
  if (clearBtn) {
    clearBtn.addEventListener("click", clearOrderForm);
  }

  // Botón flotante de carrito: abre la vista "Mi pedido"
  const floatingCartBtn = document.getElementById("floating-cart");
  if (floatingCartBtn) {
    floatingCartBtn.addEventListener("click", () => {
      const navLinks = document.querySelectorAll(".nav-link");
      const views = document.querySelectorAll(".view");

      // Activar pestaña "Mi pedido" en el header
      navLinks.forEach((link) => {
        const targetId = link.dataset.target;
        if (targetId === "order-view") {
          link.classList.add("nav-link-active");
        } else {
          link.classList.remove("nav-link-active");
        }
      });

      // Mostrar solo la vista "Mi pedido"
      views.forEach((view) => {
        if (view.id === "order-view") {
          view.classList.add("active-view");
        } else {
          view.classList.remove("active-view");
        }
      });

      // Ocultar el botón flotante en la vista de pedido
      setFloatingCartVisibility("order-view");

      // Scroll hacia arriba para mejor experiencia en móvil
      window.scrollTo({ top: 0, behavior: "smooth" });
    });
  }
});
