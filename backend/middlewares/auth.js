const jwt = require('jsonwebtoken');

const ensureAuthentication = (req, res, next) => {
  const authHeader = req.header('Authorization');

  if (!authHeader) {
    return res.status(403).json({ message: "Unauthorized: JWT token required" });
  }

  const token = authHeader.split(' ')[1]; // "Bearer <token>"

  if (!token) {
    return res.status(403).json({ message: "Unauthorized: Invalid token format" });
  }

  try {
    const decoded = jwt.verify(token, process.env.JWT_SECRET);
    req.user = decoded; 
    next(); 
  } catch (err) {
    return res.status(403).json({ message: "Unauthorized: Invalid or expired token" });
  }
};

module.exports = ensureAuthentication;
