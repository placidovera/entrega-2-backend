import express from "express";
import { engine } from "express-handlebars";
import { Server } from "socket.io";
import path from "node:path";
import realTimeProducts from "./router/prodRouter.js";
import viewRouter from "./router/views.js";
import productos from "./productos/productos.js";

const app = express();

app.use(express.static(path.join(process.cwd(), "src", "public")));

app.engine("handlebars", engine());
app.set("view engine", "handlebars");
app.set("views", path.join(process.cwd(), "src", "views"));

app.use("/realTimeProducts", realTimeProducts);
app.use("/", viewRouter); 

const serverHttp = app.listen(8080, () => {
  console.log("App corriendo en el puerto 8080");
});

const serverSocket = new Server(serverHttp);

let productosDb = [...productos];

serverSocket.on("connection", (socket) => {
  console.log("Cliente conectado:", socket.id);
  socket.emit("productos", productosDb);

  socket.on("nuevoProducto", (data) => {
    productosDb.push(data);
    serverSocket.emit("productos", productosDb);
  });

  socket.on("eliminarProducto", (id) => {
    productosDb = productosDb.filter((p) => p.id !== id);
    serverSocket.emit("productos", productosDb);
  });
});
