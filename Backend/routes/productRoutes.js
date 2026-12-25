const express = require("express");
const router = express.Router();

const {getSingleProduct,getAllProducts} = require("../controllers/productController");

router.get("/getAllproduct",getAllProducts)
router.get("/:id", getSingleProduct);


module.exports = router;
