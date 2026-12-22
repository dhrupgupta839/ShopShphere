const express = require("express");
const router = express.Router();
const authMiddleware = require("../middleware/authMiddleware");

const { registerUser, loginUser, updateUser, getUserProfile, logout } = require("../controllers/authController");
const { validateRegister, validateLogin, validateUpdate, validateGetProfile } = require("../validator/authValidator");



router.post("/register", validateRegister, registerUser);
router.post("/login", validateLogin, loginUser);
router.put("/updateProfile",authMiddleware, validateUpdate, updateUser)
router.get("/getProfile",authMiddleware, validateGetProfile, getUserProfile)
router.delete("/:userId",authMiddleware, logout)


module.exports = router;
