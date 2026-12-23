const Product = require("../../models/Product");
const uploadToCloudinary = require("../Util/UploadToCloudinary");

const createProduct = async (req, res) => {
    try {
        // 1. Product details receive karo
        const { name, description, price, category, stock } = req.body;

        if (!req.file) {
            return res.status(400).json({
                success: false,
                message: "Product image is required"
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

const addMultipleProducts = async (req, res) => {
    try {

        let products;

        try {
            products = JSON.parse(req.body.products);
            if (products.length > 10) {
                return res.status(400).json({
                    success: false,
                    message: "Maximum 5 products allowed"
                });
            }
        } catch (error) {
            return res.status(400).json({
                success: false,
                message: "Invalid products JSON"
            });
        }
        const files = req.files;

        // 1. Products array check karo
        if (!Array.isArray(products) || products.length === 0) {
            return res.status(400).json({
                success: false,
                message: "Please provide products array"
            });
        }

        // 2. Images check karo
        if (!files || files.length !== products.length) {
            return res.status(400).json({
                success: false,
                message: "Each product must have one image"
            });
        }

        // 3. Images Cloudinary par upload karo
        const productsWithImages = await Promise.all(
            products.map(async (product, index) => {

                const imageUrl = await uploadToCloudinary(
                    files[index].buffer
                );

                return {
                    ...product,
                    image: imageUrl
                };
            })
        );

        // 4. MongoDB mein multiple products save karo
        const addedProducts = await Product.insertMany(
            productsWithImages
        );

        return res.status(201).json({
            success: true,
            message: "Multiple products added successfully",
            products: addedProducts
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

module.exports = { createProduct, dltProduct, updateProduct, addMultipleProducts };
