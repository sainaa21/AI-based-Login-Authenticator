const express = require("express");
const authMiddleware = require("../middleware/auth.middleware");
const adminOnly = require("../middleware/admin.middleware");
const { getLoginLogs } = require("../controllers/logs.controller");

const router = express.Router();

router.get("/", authMiddleware, adminOnly, getLoginLogs);

module.exports = router;