require("dotenv").config();

const mongoose = require("mongoose");
const Product = require("./models/Product");
const products = require("./data/product");

const seedProducts = async () => {
    try {
        await mongoose.connect(process.env.MONGO_URL);
        console.log("MongoDB connected successfully");
        await Product.insertMany(products);

    } catch (error) {
        console.log("Error inserting products:", error.message);
    } finally {
        await mongoose.disconnect();
    }
};

seedProducts();
