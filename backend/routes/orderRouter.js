import express from "express";

import {
    createOrder,
    getOrders
} from "../controller/orderController.js";

const router = express.Router();

// Create Order
router.post("/create", createOrder);

// Get All Orders
router.get("/", getOrders);

export default router;