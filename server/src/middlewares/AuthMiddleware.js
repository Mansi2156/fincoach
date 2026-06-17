/**
 * AuthMiddleware.js
 *
 * Reads the JWT from the HTTP-only cookie (set by the login controller),
 * verifies it, and attaches the decoded payload to req.user.
 *
 * Usage:
 *   router.get('/profile', authenticate, AuthController.profile);
 */
const jwt = require('jsonwebtoken');

const COOKIE_NAME = 'fc_token';

/**
 * authenticate middleware
 * Verifies the JWT cookie and populates req.user.
 * Returns 401 if no cookie or if the token is invalid/expired.
 */
const authenticate = (req, res, next) => {
  const token = req.cookies?.[COOKIE_NAME];

  if (!token) {
    return res.status(401).json({
      success: false,
      message: 'Authentication required. Please sign in.',
    });
  }

  try {
    const decoded = jwt.verify(token, process.env.JWT_SECRET);
    req.user = { id: decoded.id, email: decoded.email };
    next();
  } catch (err) {
    // Token expired or tampered
    return res.status(401).json({
      success: false,
      message: 'Session expired. Please sign in again.',
    });
  }
};

module.exports = { authenticate };
