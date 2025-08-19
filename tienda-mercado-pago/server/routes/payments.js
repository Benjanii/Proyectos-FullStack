
import { MercadoPagoConfig, Preference } from "mercadopago";
import dotenv from "dotenv";
import express from "express";
dotenv.config();

const client = new MercadoPagoConfig({
    accessToken: process.env.MP_ACCESS_TOKEN
});

const router = express.Router();

router.post("/create_preference", async (req, res) => {
    try {
        const items = req.body.items || [
            {
                title: "Producto de prueba",
                quantity: 1,
                unit_price: 1000
            }
        ];

        const preference = new Preference(client);
        const result = await preference.create({
            body: {
                items,
                back_urls: {
                    success: "http://localhost:3000/success.html",
                    failure: "http://localhost:3000/failure.html"
                },
                auto_return: "approved"
            }
        });

        res.json({ id: result.id });
    } catch (error) {
        console.error(error);
        res.status(500).send("Error al crear la preferencia");
    }
});

export default router;
