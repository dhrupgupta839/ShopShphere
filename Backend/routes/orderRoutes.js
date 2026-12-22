const express = require("express");
const router = express.Router();

const {placeOrder,getOrderdetail} = require("../controllers/orderController")

router.post("/",placeOrder)
router.get("/getOrder/:userId",getOrderdetail)

module.exports = router