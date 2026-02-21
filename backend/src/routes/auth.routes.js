const express = require("express");
const { register, login } = require("../controllers/auth.controller");
const loginRateLimiter = require("../middleware/rateLimit.middleware");

const router = express.Router();

router.post("/register", register);
router.post("/login", loginRateLimiter, login);

module.exports = router;