const jwt = require("jsonwebtoken");

const authMiddleware = (req, res, next) => {
  try {
    // Get Authorization Header
    const authHeader = req.headers.authorization;

    // Check Token
    if (!authHeader) {
      return res.status(401).json({
        message: "Access Denied. No Token Provided",
      });
    }

    // Header Format:
    // Bearer eyJhbGciOiJIUzI1Ni...

    const token = authHeader.split(" ")[1];

    // Verify Token
    const decoded = jwt.verify(token, process.env.JWT_SECRET);

    // Store User Data
    req.user = decoded;

    // Continue to Next Middleware
    next();
  } catch (error) {
    return res.status(401).json({
      message: "Invalid Token",
    });
  }
};

module.exports = authMiddleware;