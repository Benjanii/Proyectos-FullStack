import mongoose from "mongoose";
import dotenv from "dotenv";
import Product from "./models/Product.js";

dotenv.config();

async function insertProducts() {
  try {
    await mongoose.connect(process.env.MONGO_URI);

    const products = [
      {
        title: "Camiseta Negra",
        price: 15000,
        description: "Camiseta 100% algodón de alta calidad.",
        image: "https://via.placeholder.com/300x200.png?text=Camiseta+Negra"
      },
      {
        title: "Zapatillas Urbanas",
        price: 35000,
        description: "Zapatillas cómodas para uso diario.",
        image: "https://via.placeholder.com/300x200.png?text=Zapatillas+Urbanas"
      },
      {
        title: "Mochila Escolar",
        price: 20000,
        description: "Mochila resistente y con gran capacidad.",
        image: "https://via.placeholder.com/300x200.png?text=Mochila+Escolar"
      }
    ];

    await Product.insertMany(products);
    console.log("✅ Productos insertados correctamente");
    process.exit();
  } catch (error) {
    console.error("❌ Error insertando productos:", error);
    process.exit(1);
  }
}

insertProducts();
