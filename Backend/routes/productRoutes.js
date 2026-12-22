const express = require("express");
const router = express.Router();

const {getSingleProduct,getAllProducts} = require("../controllers/productController");

router.get("/:id", getSingleProduct);
router.get("/getAllproduct",getAllProducts)



module.exports = router;
