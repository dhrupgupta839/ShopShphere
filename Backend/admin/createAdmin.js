require("dotenv").config();

const mongoose = require("mongoose");
const bcrypt = require("bcryptjs");

const User = require("../models/User");
const connectionDB = require("../config/db");

const createAdmin = async () => {
    try {
        // Step 1: Connect database
        await connectionDB();

        console.log("Database connected successfully");

        // Step 2: Check existing admin
        const adminExists = await User.findOne({
            email: "admin@shopsphere.com"
        });

        if (adminExists) {
            console.log("Admin already exists");
            return;
        }

        // Step 3: Hash password
        const hashedPassword = await bcrypt.hash(
            "Admin@12345",
            10
        );

        // Step 4: Create admin
        const admin = await User.create({
            username: "ShopSphere Admin",
            email: "admin@shopsphere.com",
            password: hashedPassword,
            role: "admin"
        });

        console.log("Admin created successfully");
        console.log("Email:", admin.email);
        console.log("Role:", admin.role);

    } catch (error) {
        console.log("Admin creation failed:", error.message);

    } finally {
        // Step 5: Close database connection
        await mongoose.connection.close();
    }
};

createAdmin();
