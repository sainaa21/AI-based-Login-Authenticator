const mongoose = require("mongoose");

const tenantSchema = new mongoose.Schema(
  {
    companyName: {
      type: String,
      required: true,
    },
    planType: {
      type: String,
      enum: ["FREE", "PRO"],
      default: "FREE",
    },
  },
  { timestamps: true }
);

module.exports = mongoose.model("Tenant", tenantSchema);