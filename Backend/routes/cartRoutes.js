
const express = require("express");
const router = express.Router();

const { addToCart , getUserCart , removefromCart , updateCart , removeCompleteCart} = require("../controllers/cartController");

router.post("/", addToCart);
router.get("/:userId",getUserCart)
router.delete("/:userId/:productId",removefromCart)
router.put("/:userId/:productId",updateCart)
router.delete("/:userId",removeCompleteCart)



module.exports = router;
