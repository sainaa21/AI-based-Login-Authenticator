const mongoose = require("mongoose");

const loginLogSchema = new mongoose.Schema(
  {
    tenantId: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "Tenant",
      required: true,
    },
    userId: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "User",
      required: true,
    },
    ipAddress: {
      type: String,
    },
    userAgent: {
      type: String,
    },
    riskScore: {
      type: Number,
      default: 0,
    },
    decision: {
      type: String,
      enum: ["ALLOW", "OTP_REQUIRED", "BLOCK"],
      default: "ALLOW",
    },
  },
  { timestamps: true }
);

module.exports = mongoose.model("LoginLog", loginLogSchema);