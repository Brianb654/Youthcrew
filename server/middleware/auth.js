const jwt = require("jsonwebtoken");
const Admin = require("../models/Admin");

// Middleware to protect admin routes
const verifyAdmin = async (req, res, next) => {
  let token;

  try {
    if (
      req.headers.authorization &&
      req.headers.authorization.startsWith("Bearer")
    ) {
      token = req.headers.authorization.split(" ")[1];

      // Verify token
      const decoded = jwt.verify(token, process.env.JWT_SECRET);

      // Attach admin object to req safely
      const admin = await Admin.findById(decoded.id).select("-password");

      if (!admin) {
        return res.status(401).json({ message: "Admin not found" });
      }

      req.user = admin; // ✅ attach admin to req
      return next(); // proceed to route
    }

    // No token provided
    return res.status(401).json({ message: "Not authorized, no token" });
  } catch (err) {
    console.error("verifyAdmin error:", err);
    return res.status(401).json({ message: "Not authorized, token failed" });
  }
};

// Alias for member routes
const protect = verifyAdmin;

module.exports = { verifyAdmin, protect };
