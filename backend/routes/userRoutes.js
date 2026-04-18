const express = require("express");
const { register, login, getAllUsers, logout } = require("../controllers/authController");
const router = express.Router();
const isAuthenticated = require("../middlewares/isAuthenticated")

router.post("/register",register);
router.post("/login",login);
router.get("/logout",logout)
router.get("/data",isAuthenticated,getAllUsers);

module.exports = router;