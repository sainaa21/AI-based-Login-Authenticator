const LoginLog = require("../models/loginLog");

exports.getLoginLogs = async (req, res) => {
  try {
    const logs = await LoginLog.find({
      tenantId: req.user.tenantId,
    }).sort({ createdAt: -1 });

    res.status(200).json(logs);
  } catch (error) {
    console.error(error);
    res.status(500).json({ message: "Failed to fetch logs" });
  }
};