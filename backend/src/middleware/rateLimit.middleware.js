const rateLimit = require("express-rate-limit");

const loginRateLimiter = rateLimit({
  windowMs: 15 * 60 * 1000, // 15 minutes
  max: 10, // max 10 login attempts
  message: {
    message: "Too many login attempts. Try again later.",
  },
});

module.exports = loginRateLimiter;