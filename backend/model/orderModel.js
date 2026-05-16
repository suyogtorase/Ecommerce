import mongoose from "mongoose";

const orderSchema = new mongoose.Schema({

    items: [
        {
            productId: {
                type: mongoose.Schema.Types.ObjectId,
                ref: "Product",
            },

            quantity: Number,
        }
    ],

    totalAmount: {
        type: Number,
        required: true,
    }

}, { timestamps: true });

const Order = mongoose.model("Order", orderSchema);

export { Order };