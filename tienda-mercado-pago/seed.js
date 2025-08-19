import { connectDB } from "./server/config/db.js";
import Product from "./server/models/Product.js";

await connectDB();

await Product.deleteMany({});
await Product.insertMany([
    {
        name: "Kit básico",
        description: "Incluye papeles y filtros.",
        price: 3000,
        image: "https://via.placeholder.com/200",
        stock: 10
    },
    {
        name: "Kit premium",
        description: "Papeles premium y grinder.",
        price: 8000,
        image: "https://via.placeholder.com/200",
        stock: 5
    }
]);

console.log("Productos insertados");
process.exit();
