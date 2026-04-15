const jwt = require("jsonwebtoken");

const verifyToken = (req, res, next) => {
  try {
    // 1. Get token from the request header
    const token = req.headers["authorization"]?.split(" ")[1];
    
    // 2. Check if token exists
    if (!token) {
      return res.status(401).json({ error: "No token provided" });
    }

    // 3. Verify if token is real (not fake)
    const decoded = jwt.verify(token, process.env.JWT_SECRET);
    
    // 4. Save user ID for later use
    req.userId = decoded.userId;
    req.userEmail = decoded.email;
    
    // 5. Let them pass! ✅
    next();

  } catch (err) {
    // If token is fake or expired ❌
    res.status(401).json({ error: "Invalid or expired token" });
  }
};

module.exports = verifyToken;