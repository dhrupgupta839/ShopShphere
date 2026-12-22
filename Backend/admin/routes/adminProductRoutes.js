const express = require("express");
const router = express.Router();

const roleMiddleware = require("../../middleware/roleMiddleware");
const authMiddleware = require("../../middleware/authMiddleware");
const upload = require("../../middleware/upload");

const {
    createProduct,
    dltProduct,
    updateProduct
} = require("../controllers/adminProductController");


router.post("/add", authMiddleware, roleMiddleware("admin"), upload.single("image"), createProduct);
router.put("/update/:id", authMiddleware, roleMiddleware("admin"), updateProduct);
router.delete("/delete/:id", authMiddleware, roleMiddleware("admin"), dltProduct);

module.exports = router