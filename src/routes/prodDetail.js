import { Router } from "express";
import { Product } from "../models/Product.js";

const router = Router();

// RUTA PRODUCTO INDIVIDUAL
router.get("/:pid", async (req, res) => {
  try {
    const { pid } = req.params; // ID del producto
    const producto = await Product.findById(pid).lean(); // Obtener producto y convertir a objeto plano

    if (!producto) {
      return res.status(404).send("Producto no encontrado");
    }

    // Renderizar la vista individual y pasar el producto
    res.render("productDetail", { producto });
  } catch (err) {
    console.error(err);
    res.status(500).send("Error al obtener el producto");
  }
});

export default router;
