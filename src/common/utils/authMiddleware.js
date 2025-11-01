const { verifyToken } = require("./verifyToken.js");

async function authMiddleware(req, res, next) {
  try {
    const authHeader = req.headers["authorization"];

    if (!authHeader || !authHeader.startsWith("Bearer ")) {
      return res.status(401).json({
        message: "Access denied. No token provided.",
        success: false,
        status: 401,
      });
    }

    const token = authHeader.split(" ")[1];

    const isValid = await verifyToken(token);

    if (!isValid) {
      return res.status(403).json({
        message: "Invalid or expired token.",
        success: false,
        status: 403,
      });
    }

     req.user = isValid; 
    next();
  } catch (error) {
    console.error("Token verification failed:", error);
    return res.status(500).json({
      message: "Server error during token verification",
      success: false,
      status: 500,
    });
  }
}

module.exports = authMiddleware;
