import { Cart } from "../model/cartModel.js";

// Add To Cart
export const addToCart = async (req, res) => {

    try {

        const { productId } = req.body;

        const existing = await Cart.findOne({ productId });

        if (existing) {

            existing.quantity += 1;

            await existing.save();

            return res.status(200).json({
                success: true,
                message: "Quantity updated"
            });
        }

        await Cart.create({ productId });

        return res.status(201).json({
            success: true,
            message: "Added to cart"
        });

    } catch (error) {

        return res.status(500).json({
            success: false,
            message: error.message
        });
    }
};

// Get Cart
export const getCart = async (req, res) => {

    try {

        const cartItems = await Cart.find()
            .populate("productId")
            .sort({ createdAt: -1 });

        return res.status(200).json({
            success: true,
            cartItems
        });

    } catch (error) {

        return res.status(500).json({
            success: false,
            message: error.message
        });
    }
};

// Remove From Cart
export const removeFromCart = async (req, res) => {

    try {

        const { id } = req.params;

        await Cart.findByIdAndDelete(id);

        return res.status(200).json({
            success: true,
            message: "Removed from cart"
        });

    } catch (error) {

        return res.status(500).json({
            success: false,
            message: error.message
        });
    }
};