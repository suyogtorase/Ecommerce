import { Cart } from "../model/cartModel.js";
import { Order } from "../model/orderModel.js";

// Create Order
export const createOrder = async (req, res) => {

    try {

        const cartItems = await Cart.find().populate("productId");

        if (cartItems.length === 0) {

            return res.status(400).json({
                success: false,
                message: "Cart is empty"
            });
        }

        let totalAmount = 0;

        const items = cartItems.map((item) => {

            totalAmount += item.productId.price * item.quantity;

            return {
                productId: item.productId._id,
                quantity: item.quantity,
            };
        });

        const order = await Order.create({
            items,
            totalAmount,
        });

        // Clear cart after order placed
        await Cart.deleteMany();

        return res.status(201).json({
            success: true,
            message: "Order placed successfully",
            order
        });

    } catch (error) {

        return res.status(500).json({
            success: false,
            message: error.message
        });
    }
};

// Get Orders
export const getOrders = async (req, res) => {

    try {

        const orders = await Order.find()
            .populate("items.productId")
            .sort({ createdAt: -1 });

        return res.status(200).json({
            success: true,
            orders
        });

    } catch (error) {

        return res.status(500).json({
            success: false,
            message: error.message
        });
    }
};