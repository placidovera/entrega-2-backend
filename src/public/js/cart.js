// src/public/js/cart.js
const socket = io();

// Estado local
let cartId = null;

// Obtener cart y renderizar
async function loadCart() {
  try {
    const res = await fetch("/api/cart");
    if (!res.ok) {
      console.error("No se pudo obtener el carrito", res.status);
      return;
    }
    const data = await res.json();
    cartId = data.cartId;
    renderCart(data.products);
  } catch (err) {
    console.error(err);
  }
}

function renderCart(products) {
  const cartCountEl = document.getElementById("cart-count");
  const cartItemsEl = document.getElementById("cart-items");
  if (!cartCountEl || !cartItemsEl) return;

  const totalItems = products.reduce((s, p) => s + (p.quantity || 0), 0);
  cartCountEl.innerText = totalItems;

  cartItemsEl.innerHTML = products
    .map(p => `
      <div class="cart-row">
        <div>${p.productId ? p.productId.title : 'Producto'} — $${p.productId ? p.productId.price : '0'} x ${p.quantity}</div>
        <div class="controls">
          <button class="increment" data-id="${p.productId ? p.productId._id : ''}">+</button>
          <button class="decrement" data-id="${p.productId ? p.productId._id : ''}">-</button>
          <button class="remove" data-id="${p.productId ? p.productId._id : ''}">Eliminar</button>
        </div>
      </div>
    `).join("");

  bindButtons();
}

function bindButtons() {
  document.querySelectorAll(".increment").forEach(btn => {
    btn.onclick = async () => {
      const pid = btn.dataset.id;
      await fetch(`/api/cart/${cartId}/products/${pid}/increment`, { method: "PUT" });
      socket.emit("cartUpdated");
      loadCart();
    };
  });

  document.querySelectorAll(".decrement").forEach(btn => {
    btn.onclick = async () => {
      const pid = btn.dataset.id;
      await fetch(`/api/cart/${cartId}/products/${pid}/decrement`, { method: "PUT" });
      socket.emit("cartUpdated");
      loadCart();
    };
  });

  document.querySelectorAll(".remove").forEach(btn => {
    btn.onclick = async () => {
      const pid = btn.dataset.id;
      await fetch(`/api/cart/${cartId}/products/${pid}`, { method: "DELETE" });
      socket.emit("cartUpdated");
      loadCart();
    };
  });

  // botones "Agregar al carrito" que están en la lista de productos
  document.querySelectorAll(".add-to-cart").forEach(btn => {
    btn.onclick = async () => {
      const pid = btn.dataset.id;
      await fetch(`/api/cart/${cartId}/products/${pid}`, { method: "POST" });
      socket.emit("cartUpdated");
      loadCart();
    };
  });
}

// sockets: si hay múltiples clientes podemos refrescar
socket.on("cartUpdated", () => loadCart());
socket.on("refreshCart", () => loadCart());

// inicializar
window.addEventListener("DOMContentLoaded", () => {
  loadCart();
});
