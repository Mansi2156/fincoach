/**
 * AuthController.js
 *
 * Thin HTTP layer — extracts request data, calls AuthService,
 * formats the response, and sets/clears the HTTP-only JWT cookie.
 *
 * Cookie strategy:
 *  - httpOnly: true  → JS cannot read the token (XSS protection)
 *  - secure:   true in production (HTTPS only)
 *  - sameSite: 'lax' → CSRF mitigation for same-origin requests
 *  - maxAge: 7 days in ms
 */
const AuthService = require('./AuthService');

const COOKIE_NAME    = 'fc_token';
const SEVEN_DAYS_MS  = 7 * 24 * 60 * 60 * 1000;

const cookieOptions = () => ({
  httpOnly: true,
  secure:   process.env.NODE_ENV === 'production',
  sameSite: 'lax',
  maxAge:   SEVEN_DAYS_MS,
  path:     '/',
});

/**
 * POST /api/auth/register
 * Body: { firstName, lastName, email, password }
 */
const register = async (req, res, next) => {
  try {
    const user = await AuthService.register(req.body);
    return res.status(201).json({
      success: true,
      message: 'Account created successfully. Please sign in.',
      user,
    });
  } catch (err) {
    next(err);
  }
};

/**
 * POST /api/auth/login
 * Body: { email, password }
 * Sets HTTP-only JWT cookie on success.
 */
const login = async (req, res, next) => {
  try {
    const { token, user } = await AuthService.login(req.body);

    // Set HTTP-only cookie — token never exposed to JS
    res.cookie(COOKIE_NAME, token, cookieOptions());

    return res.status(200).json({
      success: true,
      message: 'Login successful.',
      user,
    });
  } catch (err) {
    next(err);
  }
};

/**
 * POST /api/auth/logout
 * Clears the JWT cookie.
 */
const logout = (req, res) => {
  res.clearCookie(COOKIE_NAME, {
    httpOnly: true,
    secure:   process.env.NODE_ENV === 'production',
    sameSite: 'lax',
    path:     '/',
  });
  return res.status(200).json({
    success: true,
    message: 'Logged out successfully.',
  });
};

/**
 * GET /api/auth/profile
 * Requires authenticate middleware.
 * Returns the authenticated user (req.user populated by middleware).
 */
const profile = async (req, res, next) => {
  try {
    const user = await AuthService.getProfile(req.user.id);
    return res.status(200).json({ success: true, user });
  } catch (err) {
    next(err);
  }
};

module.exports = { register, login, logout, profile };
