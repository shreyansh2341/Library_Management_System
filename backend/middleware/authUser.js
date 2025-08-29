const User = require('../model/user.model');
const jwt = require('jsonwebtoken');

// Middleware to authenticate user using JWT
const authenticatedUser = async (req, res, next) => {
  try {
    const token = req.cookies.jwt;

    if (!token) {
      return res.status(401).json({ message: 'Unauthorized: No token provided' });
    }

    const decoded = jwt.verify(token, process.env.JWT_SECRET);

    // Optional: Check if token is expired
    if (!decoded || Date.now() >= decoded.exp * 1000) {
      return res.status(401).json({ message: 'Token expired or invalid' });
    }

    const user = await User.findById(decoded.id).select('-password');
    if (!user) {
      return res.status(404).json({ message: 'User not found' });
    }

    req.user = user; // Attach user info to request object
    next();
  } catch (error) {
    console.error('Authentication error:', error.message);
    res.status(401).json({ message: 'User not authenticated', error: error.message });
  }
};

// Middleware to authorize user based on role
const isAdmin = (...roles) => {
  return (req, res, next) => {
    if (!roles.includes(req.user.role)) {
      return res.status(403).json({
        message: `Access denied: User role '${req.user.role}' is not allowed to perform this action`,
      });
    }
    next();
  };
};

module.exports = {
  authenticatedUser,
  isAdmin,
};
