// src/routes/cart.routes.js
import { Router } from "express";
import { Cart } from "../models/cart.js";

const router = Router();

/**
 * GET /api/cart
 * Devuelve el carrito (crea uno si no existe).
 * JSON: { cartId, products }
 */
router.get("/", async (req, res) => {
  try {
    const carts = await Cart.find().populate("products.productId");
    let cart = carts && carts.length ? carts[0] : null;

    if (!cart) {
      cart = await Cart.create({ products: [] });
      // repopulate (no product refs yet, but mantiene la estructura)
      // no hace falta populate ahora
    }

    return res.json({
      cartId: cart._id.toString(),
      products: cart.products
    });
  } catch (err) {
    console.error(err);
    return res.status(500).json({ error: "Error obteniendo carrito" });
  }
});

/**
 * POST /api/cart/:cid/products/:pid
 * Agrega producto (o incrementa si existe).
 * Nota: cid no es estrictamente usado porque existe un único carrito,
 * pero lo respetamos para compatibilidad.
 */
router.post("/:cid/products/:pid", async (req, res) => {
  try {
    const { pid } = req.params;
    const carts = await Cart.find();
    let cart = carts && carts.length ? carts[0] : null;

    if (!cart) {
      cart = await Cart.create({ products: [] });
    }

    // comparar ObjectId como string
    const product = cart.products.find(p => p.productId.toString() === pid);

    if (product) {
      product.quantity++;
    } else {
      cart.products.push({ productId: pid, quantity: 1 });
    }

    await cart.save();
    const populated = await Cart.findById(cart._id).populate("products.productId");
    return res.json(populated);
  } catch (err) {
    console.error(err);
    return res.status(500).json({ error: "Error agregando producto" });
  }
});

/**
 * PUT /api/cart/:cid/products/:pid/increment
 */
router.put("/:cid/products/:pid/increment", async (req, res) => {
  try {
    const { pid } = req.params;
    const carts = await Cart.find();
    const cart = carts && carts.length ? carts[0] : null;
    if (!cart) return res.status(404).json({ message: "Carrito no encontrado" });

    const product = cart.products.find(p => p.productId.toString() === pid);
    if (product) product.quantity++;

    await cart.save();
    const populated = await Cart.findById(cart._id).populate("products.productId");
    return res.json(populated);
  } catch (err) {
    console.error(err);
    return res.status(500).json({ error: "Error incrementando cantidad" });
  }
});

/**
 * PUT /api/cart/:cid/products/:pid/decrement
 */
router.put("/:cid/products/:pid/decrement", async (req, res) => {
  try {
    const { pid } = req.params;
    const carts = await Cart.find();
    const cart = carts && carts.length ? carts[0] : null;
    if (!cart) return res.status(404).json({ message: "Carrito no encontrado" });

    const product = cart.products.find(p => p.productId.toString() === pid);
    if (product && product.quantity > 1) product.quantity--;

    await cart.save();
    const populated = await Cart.findById(cart._id).populate("products.productId");
    return res.json(populated);
  } catch (err) {
    console.error(err);
    return res.status(500).json({ error: "Error decrementando cantidad" });
  }
});

/**
 * DELETE /api/cart/:cid/products/:pid
 */
router.delete("/:cid/products/:pid", async (req, res) => {
  try {
    const { pid } = req.params;
    const carts = await Cart.find();
    const cart = carts && carts.length ? carts[0] : null;
    if (!cart) return res.status(404).json({ message: "Carrito no encontrado" });

    cart.products = cart.products.filter(p => p.productId.toString() !== pid);

    await cart.save();
    const populated = await Cart.findById(cart._id).populate("products.productId");
    return res.json(populated);
  } catch (err) {
    console.error(err);
    return res.status(500).json({ error: "Error eliminando producto" });
  }
});

export default router;
