// src/routes/prodRouter.js
import { Router } from "express";
import { Product } from "../models/Product.js";

const router = Router();

router.get("/", async (req, res) => {
  try {
    let { limit = 10, sort, query } = req.query;
    limit = parseInt(limit);

    const filter = {};
    if (query) {
      filter.$or = [
        { title: { $regex: query, $options: "i" } },
        { category: { $regex: query, $options: "i" } }
      ];
    }

    let sortOption = {};
    if (sort === "asc") sortOption.price = 1;
    if (sort === "desc") sortOption.price = -1;

    const products = await Product.find(filter)
      .sort(sortOption)
      .limit(limit)
      .lean();

    res.json({
      status: "success",
      payload: products,
      cantidad: products.length
    });
  } catch (error) {
    console.error(error);
    res.status(500).json({ error: "Error obteniendo productos" });
  }
});

export default router;
