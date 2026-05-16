import express from "express";

import {
    createProduct,
    getProducts,
    deleteProduct
} from "../controller/productController.js";

const router = express.Router();

// Create Product
router.post("/create", createProduct);

// Get All Products
router.get("/", getProducts);

// Delete Product
router.delete("/delete/:id", deleteProduct);

export default router;