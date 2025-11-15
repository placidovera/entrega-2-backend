const socket = io();

const lista = document.getElementById("lista-productos");

socket.on("productos", (productos) => {
  lista.innerHTML = "";
  productos.forEach((p) => {
    const li = document.createElement("li");
    li.textContent = `${p.id} - ${p.title} - $${p.price}`;
    lista.appendChild(li);
  });
});

document.getElementById("agregar").addEventListener("click", () => {
  const title = document.getElementById("title").value;
  const price = parseFloat(document.getElementById("price").value);

  if (!title || !price) {
    return alert("Completa todos los datos");
  }

  const id = Math.floor(Math.random() * 10000);
  socket.emit("nuevoProducto", { id, title, price });

  document.getElementById("title").value = "";
  document.getElementById("price").value = "";
});

document.getElementById("eliminar").addEventListener("click", () => {
  const id = parseInt(document.getElementById("idEliminar").value);

  if (!id) {
    return alert("Ingresá un ID válido");
  }

  socket.emit("eliminarProducto", id);

  document.getElementById("idEliminar").value = "";
});
