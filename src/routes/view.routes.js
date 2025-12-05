import { Router } from "express"; 
import { Cart } from "../models/cart.js"; 
import { Product } from "../models/Product.js"; 

const router = Router(); 

router.get("/", async (req, res) => {
  try {
    const productos = await Product.find().lean(); 
    res.render("home", { productos }); 
  } catch (err) {
    console.error(err); 
    res.status(500).send("Error al mostrar productos"); 
  }
});
// OBTENER CARRITOS CON PRODUCTOS
router.get("/cart", async (req, res) => {
  try {
    const carts = await Cart.find().populate("products.productId"); 
    let cart = carts && carts.length ? carts[0] : null; 
// CREAR CARRITO SI NO EXISTE
    if (!cart) {
      cart = await Cart.create({ products: [] }); 
    }
// MAPEAR PRODUCTOS DEL CARRITO
    const productos = cart.products.map(item => ({ 
      _id: item.productId._id,
      title: item.productId.title,
      price: item.productId.price,
      category: item.productId.category,
      quantity: item.quantity
    }));

    res.render("realTimeProducts", { 
      cartId: cart._id.toString(),
      productos
    });

  } catch (err) {
    console.error(err); 
    res.status(500).send("Error mostrando carrito");
  }
});

export default router; 
