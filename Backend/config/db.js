const mongoose = require("mongoose");

const connectionDB = async () => {
    try {
        await mongoose.connect(process.env.MONGO_URL);

        console.log("Mongo Atlas connected successfully");
    } catch (err) {
        console.log("Error:", err.message);
        process.exit(1);
    }
};

module.exports = connectionDB;