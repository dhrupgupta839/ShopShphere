
const express = require("express");
const cors = require("cors");
const authRoutes=require("./routes/authRoutes")
const productRoutes = require("./routes/productRoutes");
const cartRoutes = require("./routes/cartRoutes");
const orderRoutes = require("./routes/orderRoutes")
const cookieParser = require("cookie-parser");
const adminProductRoutes = require("./admin/routes/adminProductRoutes");

const app = express();

app.use(cookieParser())
app.use(cors());
app.use(express.json());
app.use("/api/auth",authRoutes)
app.use("/api/products", productRoutes);
app.use("/api/cart", cartRoutes);
app.use("/api/order",orderRoutes);
app.use("/api/admin/products",adminProductRoutes)

module.exports = app;
