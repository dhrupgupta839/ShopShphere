const mongoose = require("mongoose")
const Cart = require("../models/Cart");
const Product = require("../models/Product");
const User = require("../models/User");
const Order = require("../models/order");



const placeOrder = async (req, res) => {
    try {
        const { userId } = req.body

        if (!mongoose.Types.ObjectId.isValid(userId)) {
            return res.status(400).json({
                success: false,
                message: "Invalid User ID"
            });
        }

        const user = await User.findById(userId);

        if (!user) {
            return res.status(404).json({
                success: false,
                message: "User not found"
            });
        }


        const cart = await Cart.findOne({ userId });

        if (!cart || cart.items.length === 0) {
            return res.status(404).json({
                success: false,
                message: "Cart is empty"
            });
        }

        let totalAmount = 0
        const orderProducts = []

        for (let item of cart.items) {
            const product = await Product.findById(item.productId);

            if (!product) {
                return res.status(404).json({
                    success: false,
                    message: "Product not found"
                });
            }

            totalAmount += product.price * item.quantity;

            orderProducts.push({
                productId: item.productId,
                quantity: item.quantity,
                price: product.price
            });
        }

        const order = await Order.create({
            userId,
            products: orderProducts,
            totalAmount
        })

        cart.items = []
        await cart.save()

        return res.status(201).json({
            success: true,
            message: "order placed succesfully",
            order
        })

    }
    catch (err) {
        console.log(err);
        return res.status(500).json({
            success: false,
            message: "Internal server Error"
        })

    }

}

const getOrderdetail = async (req, res) => {
    try {
        const { userId } = req.params;

        if (!mongoose.Types.ObjectId.isValid(userId)) {
            return res.status(400).json({
                success: false,
                message: "user not found"
            })
        }
        const orders = await Order.find({ userId })
            .populate("products.productId");

        if (orders.length == 0) {
            return res.status(400).json({
                success: false,
                message: "You have not placed any order"
            })
        }

        return res.status(200).json({
            success: true,
            message: "These is your all order",
            orders
        })
    }
    catch (err) {
        console.log(err);
        return res.status(500).json({
            success: false,
            message: "Internal server Error"
        })

    }

}

module.exports = { placeOrder, getOrderdetail };