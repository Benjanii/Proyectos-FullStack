import express from "express";
import cors from "cors";
import { connectDB } from "./config/db.js";
import productsRoutes from "./routes/products.js";
import paymentsRoutes from "./routes/payments.js";
import cartRoutes from "./routes/cart.js";
import dotenv from "dotenv";

dotenv.config();
connectDB();

const app = express();

app.use(cors());
app.use(express.json());
app.use(express.static("public"));

// Rutas
app.use("/api/products", productsRoutes);
app.use("/api/payments", paymentsRoutes);
app.use("/api/cart", cartRoutes);

app.listen(process.env.PORT, () => {
    console.log(`🚀 Servidor en puerto ${process.env.PORT}`);
});
