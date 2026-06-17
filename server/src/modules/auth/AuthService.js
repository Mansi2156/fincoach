/**
 * AuthService.js
 *
 * Pure business-logic layer for authentication.
 * No Express req/res here — only data operations and JWT handling.
 * All database access goes through the Sequelize User model.
 */
const bcrypt  = require('bcrypt');
const jwt     = require('jsonwebtoken');
const { User } = require('../../../models'); // Sequelize models/index.js

const SALT_ROUNDS = 12;

/**
 * Register a new user.
 *
 * Flow:
 *  1. Check if email already exists (case-insensitive).
 *  2. Hash password with bcrypt.
 *  3. Insert user record.
 *  4. Return the safe user object (no password hash).
 *
 * @param {{ firstName, lastName, email, password }} data
 * @returns {Promise<{ id, firstName, lastName, email, createdAt }>}
 * @throws {{ status: number, message: string }}
 */
const register = async ({ firstName, lastName, email, password }) => {
  // 1. Duplicate email check
  const existing = await User.findOne({
    where: { email: email.toLowerCase() },
  });
  if (existing) {
    const err = new Error('An account with this email already exists.');
    err.status = 409;
    throw err;
  }

  // 2. Hash password
  const passwordHash = await bcrypt.hash(password, SALT_ROUNDS);

  // 3. Create user
  const user = await User.create({
    firstName,
    lastName,
    email: email.toLowerCase(),
    password_hash: passwordHash,
  });

  // 4. Return safe representation
  return sanitizeUser(user);
};

/**
 * Authenticate a user by email + password.
 *
 * Flow:
 *  1. Find user by email.
 *  2. Compare password using bcrypt.
 *  3. Generate signed JWT.
 *  4. Return { token, user }.
 *
 * @param {{ email, password }} credentials
 * @returns {Promise<{ token: string, user: object }>}
 * @throws {{ status: number, message: string }}
 */
const login = async ({ email, password }) => {
  // 1. Find user — use a generic error message to avoid user enumeration
  const user = await User.scope('withPassword').findOne({
    where: { email: email.toLowerCase() },
  });
  if (!user) {
    const err = new Error('Invalid email or password.');
    err.status = 401;
    throw err;
  }

  // 2. Compare password
  const match = await bcrypt.compare(password, user.password_hash);
  if (!match) {
    const err = new Error('Invalid email or password.');
    err.status = 401;
    throw err;
  }

  // 3. Update last login timestamp
  await user.update({
    last_login_at: new Date(),
  });

  // 4. Sign JWT
  const token = jwt.sign(
    { id: user.id, email: user.email },
    process.env.JWT_SECRET,
    { expiresIn: process.env.JWT_EXPIRES_IN || '7d' }
  );

  // 4. Return
  return { token, user: sanitizeUser(user) };
};

/**
 * Fetch a user by primary key (used by fetchProfile).
 * @param {number} id
 * @returns {Promise<object>}
 * @throws {{ status: 404 }}
 */
const getProfile = async (id) => {
  const user = await User.findByPk(id);
  if (!user) {
    const err = new Error('User not found.');
    err.status = 404;
    throw err;
  }
  return sanitizeUser(user);
};

/**
 * Strip sensitive fields before returning to the client.
 * @param {import('sequelize').Model} user
 */
const sanitizeUser = (user) => ({
  id:        user.id,
  firstName: user.firstName,
  lastName:  user.lastName,
  email:     user.email,
  createdAt: user.createdAt,
});

module.exports = { register, login, getProfile };
