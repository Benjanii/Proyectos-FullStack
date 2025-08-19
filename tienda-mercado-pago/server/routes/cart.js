import express from "express";
import Cart from "../models/Cart.js";
import Product from "../models/Product.js";

const router = express.Router();

// Crear un carrito y agregar producto
router.post("/add", async (req, res) => {
  try {
    const { productId, quantity } = req.body;
    let cart = await Cart.findOne();
    if (!cart) {
      cart = new Cart({ products: [] });
    }
    // Buscar si el producto ya está en el carrito
    const prodIndex = cart.products.findIndex(p => p.product.toString() === productId);
    const product = await Product.findById(productId);
    if (!product) return res.status(404).json({ error: "Producto no encontrado" });
    let nuevaCantidad = quantity;
    if (prodIndex > -1) {
      nuevaCantidad += cart.products[prodIndex].quantity;
    }
    if (nuevaCantidad > product.stock) {
      return res.status(400).json({ error: "No puedes agregar más de lo que hay en stock" });
    }
    if (prodIndex > -1) {
      cart.products[prodIndex].quantity = nuevaCantidad;
    } else {
      cart.products.push({ product: productId, quantity });
    }
    await cart.save();
    res.json(cart);
  } catch (error) {
    res.status(500).json({ error: "Error al agregar al carrito" });
  }
});

// Eliminar producto del carrito
router.delete("/remove/:productId", async (req, res) => {
  try {
    const { productId } = req.params;
    let cart = await Cart.findOne();
    if (!cart) return res.status(404).json({ error: "Carrito no encontrado" });
    cart.products = cart.products.filter(p => p.product.toString() !== productId);
    await cart.save();
    res.json(cart);
  } catch (error) {
    res.status(500).json({ error: "Error al eliminar producto del carrito" });
  }
});

// Obtener el carrito
router.get("/", async (req, res) => {
  try {
    const cart = await Cart.findOne().populate("products.product");
    res.json(cart);
  } catch (error) {
    res.status(500).json({ error: "Error al obtener el carrito" });
  }
});

export default router;
