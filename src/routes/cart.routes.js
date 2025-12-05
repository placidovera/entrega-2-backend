import { Router } from "express";
import { Cart } from "../models/cart.js";

const router = Router();

// OBTENER CARRITO
router.get("/", async (req, res) => {
  try {
    const carts = await Cart.find().populate("products.productId");
    let cart = carts && carts.length ? carts[0] : null; 

    if (!cart) {
// CREAR CARRITO NUEVO      
      cart = await Cart.create({ products: [] }); 
    }

    return res.json({
      cartId: cart._id.toString(), 
      products: cart.products 
    });
  } catch (err) {
    console.error(err);
    return res.status(500).json({ error: "ERROR OBTENIENDO CARRITO" });
  }
});

// AGREGAR PRODUCTO
router.post("/:cid/products/:pid", async (req, res) => {
  try {
    const { pid } = req.params;
    const carts = await Cart.find();
    let cart = carts && carts.length ? carts[0] : null;

    if (!cart) {
// CREAR CARRITO SI NO EXISTE      
      cart = await Cart.create({ products: [] }); 
    }
// BUSCAR PRODUCTO
    const product = cart.products.find(p => p.productId.toString() === pid); 
    if (product) 
// SUMAR CANTIDAD      
      product.quantity++; 
    cart.products.push({ productId: pid, quantity: 1 });
// GUARDAR CAMBIOS   
    await cart.save(); 
    const populated = await Cart.findById(cart._id).populate("products.productId");
    return res.json(populated);
  } catch (err) {
    console.error(err);
    return res.status(500).json({ error: "ERROR AGREGANDO PRODUCTO" });
  }
});
// INCREMENTAR CANTIDAD
router.put("/:cid/products/:pid/increment", async (req, res) => {
  try {
    const { pid } = req.params;
    const carts = await Cart.find();
    const cart = carts && carts.length ? carts[0] : null;
    if (!cart) return res.status(404).json({ message: "CARRITO NO ENCONTRADO" });

    const product = cart.products.find(p => p.productId.toString() === pid);  
    if (product) product.quantity++; 
    await cart.save();
    const populated = await Cart.findById(cart._id).populate("products.productId");
    return res.json(populated);
  } catch (err) {
    console.error(err);
    return res.status(500).json({ error: "ERROR INCREMENTANDO CANTIDAD" });
  }
});

// DECREMENTAR CANTIDAD
router.put("/:cid/products/:pid/decrement", async (req, res) => {
  try {
    const { pid } = req.params;
    const carts = await Cart.find();
    const cart = carts && carts.length ? carts[0] : null;
    if (!cart) return res.status(404).json({ message: "CARRITO NO ENCONTRADO" });

    const product = cart.products.find(p => p.productId.toString() === pid); 
    if (product && product.quantity > 1) product.quantity--; 
    await cart.save();
    const populated = await Cart.findById(cart._id).populate("products.productId"); 
    return res.json(populated);
  } catch (err) {
    console.error(err);
    return res.status(500).json({ error: "ERROR DECREMENTANDO CANTIDAD" });
  }
});

// ELIMINAR PRODUCTO
router.delete("/:cid/products/:pid", async (req, res) => {
  try {
    const { pid } = req.params;
    const carts = await Cart.find();
    const cart = carts && carts.length ? carts[0] : null;
    if (!cart) return res.status(404).json({ message: "CARRITO NO ENCONTRADO" });

    cart.products = cart.products.filter(p => p.productId.toString() !== pid); 
  await cart.save();
    const populated = await Cart.findById(cart._id).populate("products.productId"); 
    return res.json(populated);
  } catch (err) {
    console.error(err);
    return res.status(500).json({ error: "ERROR ELIMINANDO PRODUCTO" });
  }
});
// ELIMINAR CARRITO COMPLETO
router.delete("/:cid", async (req, res) => {
  try {
    const { cid } = req.params;

    const deletedCart = await Cart.findByIdAndDelete(cid);

    if (!deletedCart) {
      return res.status(404).json({ message: "CARRITO NO ENCONTRADO" });
    }

    return res.json({ message: "Carrito eliminado correctamente" });
  } catch (err) {
    console.error(err);
    return res.status(500).json({ error: "ERROR ELIMINANDO CARRITO" });
  }
});


export default router;
