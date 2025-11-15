import { Router } from "express";
const route = Router();
import  productos  from "../productos/productos.js"

route.get("/", (req, res) => {
  res.render("home", { productos });
});

export default route;
