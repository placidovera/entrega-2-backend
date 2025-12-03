const socket = io();

// SUMAR
document.querySelectorAll(".increment").forEach(btn => {
  btn.addEventListener("click", () => {
    const pid = btn.dataset.id;
    window.location.href = `/cart/products/${pid}/increment`;
  });
});

// RESTAR
document.querySelectorAll(".decrement").forEach(btn => {
  btn.addEventListener("click", () => {
    const pid = btn.dataset.id;
    window.location.href = `/cart/products/${pid}/decrement`;
  });
});

// ELIMINAR
document.querySelectorAll(".remove").forEach(btn => {
  btn.addEventListener("click", () => {
    const pid = btn.dataset.id;
    window.location.href = `/cart/products/${pid}/remove`;
  });
});

// SOCKET
socket.on("refreshCart", () => {
  window.location.reload();
});
