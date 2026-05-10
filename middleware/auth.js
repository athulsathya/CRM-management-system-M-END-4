const jwt = require('jsonwebtoken');
require('dotenv').config();

exports.authMiddleware = (req, res, next) => {
  try {
    const token = req.cookies?.token || req.headers.authorization?.split(' ')[1]      //OPTIONAL chaining [1]index value

    if (!token) {
      return res.status(401).json({
        message: "Authentication Required"
      });
    }

    const verified = jwt.verify(token, process.env.secretKey);

    req.user = verified;

    next();

  } catch (err) {
    return res.status(401).json({
      message: "Invalid or expired token"
    });
  }
};  