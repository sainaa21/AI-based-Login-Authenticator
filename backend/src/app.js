const express = require("express");
const cors = require("cors");
const authRoutes = require("./routes/auth.routes");
const logRoutes = require("./routes/logs.routes");

const app = express();

app.use(cors());
app.use(express.json());

app.get("/", (req, res) => {
  res.send("AI Login Risk SaaS Backend Running");
});

app.use("/api/auth", authRoutes);
app.use("/api/logs", logRoutes);

module.exports = app; 