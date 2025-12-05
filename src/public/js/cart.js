const socket = io(); 
let cartId = null; 

async function loadCart() {
  try {
// OBTENER CARRITO    
    const res = await fetch("/api/cart"); 
    if (!res.ok) {
      console.error("NO SE PUDO OBTENER EL CARRITO", res.status); 
      return;
    }
    const data = await res.json();
    cartId = data.cartId;   
    renderCart(data.products);
  } catch (err) {
    console.error(err);
  }
}
// MOSTRAR PRODUCTOS  
function renderCart(products) {
  const cartItemsEl = document.getElementById("cart-items");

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
 // ACTIVAR BOTONES
  bindButtons();
}
// SUMAR CANTIDAD
function bindButtons() {
  document.querySelectorAll(".increment").forEach(btn => {
    btn.onclick = async () => {
      const pid = btn.dataset.id; 
      await fetch(`/api/cart/${cartId}/products/${pid}/increment`, { method: "PUT" });
      socket.emit("cartUpdated"); 
      loadCart(); 
    };
  });
// RESTAR CANTIDAD
  document.querySelectorAll(".decrement").forEach(btn => {
    btn.onclick = async () => {
      const pid = btn.dataset.id; 
      await fetch(`/api/cart/${cartId}/products/${pid}/decrement`, { method: "PUT" });
// AVISAR CAMBIO      
      socket.emit("cartUpdated");     
      loadCart(); 
    };
  });
// ELIMINAR PRODUCTO
  document.querySelectorAll(".remove").forEach(btn => {
    btn.onclick = async () => {
      const pid = btn.dataset.id; 
      await fetch(`/api/cart/${cartId}/products/${pid}`, { method: "DELETE" }); 
      socket.emit("cartUpdated"); 
      loadCart(); 
    };
  });
// AGREGAR PRODUCTO
  document.querySelectorAll(".add-to-cart").forEach(btn => {
    btn.onclick = async () => {
      const pid = btn.dataset.id; 
      await fetch(`/api/cart/${cartId}/products/${pid}`, { method: "POST" }); 
 // AVISAR CAMBIO      
      socket.emit("cartUpdated");
      loadCart();
    };
  });
}
// CARGAR CARRITO AL INICIO
window.addEventListener("DOMContentLoaded", () => {
  loadCart(); 
});
