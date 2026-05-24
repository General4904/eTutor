const express = require("express");
const router = express.Router();
const authController = require("../controllers/authController");

// This file ONLY handles registration and login
router.post("/register", authController.registerUser);
router.post("/login", authController.loginUser);

module.exports = router;
