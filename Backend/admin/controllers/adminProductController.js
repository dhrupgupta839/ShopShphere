const Product = require("../../models/Product");
const uploadToCloudinary = require("../Util/UploadToCloudinary");

const createProduct = async (req, res) => {
    try {
        // 1. Product details receive karo
        const { name, description, price, category, stock } = req.body;

        if(!req.file){
            return res.status(400).json({
                success:false,
                message:"Product image is required"
            })
        }

        // 2. Image Cloudinary par upload karo
        const imageUrl = await uploadToCloudinary(req.file.buffer);

        // 3. Product MongoDB mein save karo
        const newProduct = await Product.create({
            name,
            description,
            price,
            category,
            stock,
            image: imageUrl
        });

        return res.status(201).json({
            success: true,
            message: "Product added successfully",
            product: newProduct
        });

    } catch (error) {
        return res.status(400).json({
            success: false,
            message: error.message
        });
    }
};

const dltProduct = async (req, res) => {
    try {
        const { id } = req.params;

        const product = await Product.findByIdAndDelete(id);

        if (!product) {
            return res.status(404).json({
                success: false,
                message: "Product not found"
            });
        }

        return res.status(200).json({
            success: true,
            message: "Product deleted successfully",
            product
        });

    } catch (error) {
        return res.status(400).json({
            success: false,
            message: "Invalid product ID"
        });
    }
};

const updateProduct = async (req, res) => {
    try {
        const { id } = req.params;

        const product = await Product.findByIdAndUpdate(
            id,
            req.body,
            { new: true }
        );

        if (!product) {
            return res.status(404).json({
                success: false,
                message: "Product not found"
            });
        }

        return res.status(200).json({
            success: true,
            message: "Product updated successfully",
            product
        });

    } catch (err) {
        return res.status(400).json({
            success: false,
            message: "Invalid product ID"
        });
    }
};

module.exports = { createProduct, dltProduct,updateProduct };
