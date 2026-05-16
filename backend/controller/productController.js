import { Product } from "../model/productModel.js";

// Create Product
export const createProduct = async (req, res) => {

    try {

        const { title, price, image, description } = req.body;

        const product = await Product.create({
            title,
            price,
            image,
            description
        });

        return res.status(201).json({
            success: true,
            product
        });

    } catch (error) {

        return res.status(500).json({
            success: false,
            message: error.message
        });
    }
};

// Get Products
export const getProducts = async (req, res) => {

    try {

        const products = await Product.find().sort({ createdAt: -1 });

        return res.status(200).json({
            success: true,
            products
        });

    } catch (error) {

        return res.status(500).json({
            success: false,
            message: error.message
        });
    }
};

// Delete Product
export const deleteProduct = async (req, res) => {

    try {

        const { id } = req.params;

        await Product.findByIdAndDelete(id);

        return res.status(200).json({
            success: true,
            message: "Product deleted"
        });

    } catch (error) {

        return res.status(500).json({
            success: false,
            message: error.message
        });
    }
};