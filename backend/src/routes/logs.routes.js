const express = require("express");
const authMiddleware = require("../middleware/auth.middleware");
const { getLoginLogs } = require("../controllers/logs.controller");

const router = express.Router();

router.get("/", authMiddleware, getLoginLogs);

module.exports = router;