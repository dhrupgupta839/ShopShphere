const mongoose = require("mongoose");
const Cart = require("../models/Cart");
const Product = require("../models/Product");
const User = require("../models/User");



const addToCart = async (req, res) => {
    try {
        const { userId, productId, quantity = 1 } = req.body;

        if (!userId || !productId) {
            return res.status(400).json({
                success: false,
                message: "Required all the details"
            });
        }

        if (!Number.isInteger(quantity) || quantity < 1) {
            return res.status(400).json({
                success: false,
                message: "Quantity must be at least 1"
            });
        }

        const product = await Product.findById(productId);

        if (!product) {
            return res.status(404).json({
                success: false,
                message: "Product not found"
            });
        }

        let cart = await Cart.findOne({ userId });

        if (!cart) {
            cart = await Cart.create({
                userId,
                items: [{ productId, quantity }]
            });

            return res.status(201).json({
                success: true,
                message: "Product added to cart",
                cart
            });
        }

        const existingProduct = cart.items.find(
            item => item.productId.toString() === productId
        );

        if (existingProduct) {
            existingProduct.quantity += quantity;
        } else {
            cart.items.push({ productId, quantity });
        }

        await cart.save();

        return res.status(200).json({
            success: true,
            message: "Product added to cart",
            cart
        });

    } catch (err) {
        console.log(err);

        return res.status(500).json({
            success: false,
            message: err.message
        });
    }
};



const getUserCart = async (req, res) => {
    try {
        const { userId } = req.params;

        const user = await User.findById(userId);

        if (!user) {
            return res.status(404).json({
                success: false,
                message: "User not found"
            });
        }

        const cart = await Cart.findOne({ userId })
            .populate("items.productId");;

        if (!cart) {
            return res.status(404).json({
                success: false,
                message: "cart not found"
            })
        }

        return res.status(200).json({
            success: true,
            message: "cart fetched succesfully",
            cart
        })
    } catch (err) {
        return res.status(404).json({
            success: false,
            message: err.message
        })
    }
}

const removefromCart = async (req, res) => {
    try {

        const { userId, productId } = req.params

        if (!mongoose.Types.ObjectId.isValid(userId) || !mongoose.Types.ObjectId.isValid(productId)) {
            return res.status(400).json({
                success: false,
                message: "Invalid user ID or Product ID"
            })
        }

        const cart = await Cart.findOne({ userId })

        if (!cart) {
            return res.status(404).json({
                success: false,
                message: "cart is not found"
            })
        }

        const itemIndex = cart.items.findIndex(
            item => item.productId.toString() === productId
        );

        if (itemIndex == -1) {
            return res.status(400).json({
                success: false,
                message: "product not found in cart"
            })
        }

        cart.items.splice(itemIndex, 1)
        await cart.save()

        return res.status(200).json({
            success: true,
            message: "Product removed from cart",
            cart
        });

    } catch (err) {
        console.log(err);
        return res.status(500).json({
            success: false,
            message: "internal server error"
        })
    }
}

const updateCart = async (req, res) => {
    try {
        const { userId, productId } = req.params
        const { quantity } = req.body

        if (!mongoose.Types.ObjectId.isValid(userId) || !mongoose.Types.ObjectId.isValid(productId)) {
            return res.status(400).json({
                success: false,
                message: "Invalid user ID or Product ID"
            })
        }

        const cart = await Cart.findOne({ userId })

        if (!cart) {
            return res.status(404).json({
                success: false,
                message: "cart is not found"
            })
        }

        const item = cart.items.find(
            item => item.productId.toString() === productId
        );

        if (!item) {
            return res.status(404).json({
                success: false,
                message: "Product not found in cart"
            });
        }

        item.quantity = quantity

        await cart.save()

        return res.status(200).json({
            success: true,
            message: "cart updatedd succesfully",
            cart
        })

    } catch (err) {
        return res.status(500).json({
            success: false,
            message: "Internal server error"
        })
    }

}

const removeCompleteCart = async (req, res) => {
    try {
        const { userId } = req.params
        const checkUerId = await User.findById(userId)

        if (!checkUerId) {
            return res.status(400).json({
                success: false,
                message: "User ID is not exist"
            })
        }

        const cart = await Cart.findOne({ userId })

        if (!cart) {
            return res.status(400).json({
                success: false,
                message: "cart not found"
            })
        }

        cart.items = []

        await cart.save()

        return res.status(200).json({
            success: true,
            message: "All cart deleted succesfully",
            cart
        })
    }
    catch (err) {
        console.log(err.message);
        return res.status(500).json({
            success: false,
            message: "Internal server Error"
        })

    }
}

module.exports = { addToCart, getUserCart, removefromCart, updateCart, removeCompleteCart };
