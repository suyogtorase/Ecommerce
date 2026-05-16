import express from "express";

import {
    addToCart,
    getCart,
    removeFromCart
} from "../controller/cartController.js";

const router = express.Router();

// Add To Cart
router.post("/add", addToCart);

// Get Cart Items
router.get("/", getCart);

// Remove From Cart
router.delete("/delete/:id", removeFromCart);

export default router;