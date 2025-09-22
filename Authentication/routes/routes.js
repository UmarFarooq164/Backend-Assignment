const express = require("express");
const router = express.Router();
const {signUp, login, profile}= require("../controllers/controler");
const {authMiddleware} = require("../middleware/auth");

router.post("/signUp", signUp);
router.get("/login", login);
router.get("/profile", authMiddleware, profile);

module.exports = router;
