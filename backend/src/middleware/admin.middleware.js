const adminOnly = (req, res, next) => {
  // role comes from JWT (req.user)
  if (req.user.role !== "ADMIN") {
    return res.status(403).json({ message: "Admin access required" });
  }
  next();
};

module.exports = adminOnly;