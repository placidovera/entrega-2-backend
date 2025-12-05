import express from "express";
import { conectMongoDb} from "./config/db/conect.config.js";
import productRouter from "./routes/prodRouter.js";
import cartRouter from "./routes/cart.routes.js";
import viewRouter from "./routes/view.routes.js";
import prodDetail from "./routes/prodDetail.js"
import { createServer } from "http";
import { Server } from "socket.io";
import { engine } from "express-handlebars";
import path from "path";

const app = express();
const httpServer = createServer(app);
const io = new Server(httpServer);

const PORT = 8080;

conectMongoDb();

// STATIC
app.use(express.static(path.join(process.cwd(), "src", "public")));

// HANDLEBARS
app.engine("handlebars", engine());
app.set("view engine", "handlebars");
app.set("views", path.join(process.cwd(), "src", "views"));

// BODY PARSERS
app.use(express.json());                                
app.use(express.urlencoded({ extended: true }));         

// ROUTES
app.use("/", viewRouter);
app.use("/api/products", productRouter);
app.use("/api/cart", cartRouter);
app.use("/product",prodDetail)

// SERVIDOR
httpServer.listen(PORT, () => {
  console.log(`Servidor corriendo en http://localhost:${PORT}`);
});
