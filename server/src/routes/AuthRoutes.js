/**
 * AuthRoutes.js
 *
 * Mounts authentication endpoints on the Express router.
 *
 *  POST   /api/auth/register  — create account
 *  POST   /api/auth/login     — sign in, receive HTTP-only cookie
 *  POST   /api/auth/logout    — clear cookie
 *  GET    /api/auth/profile   — fetch current user (protected)
 */
const express    = require('express');
const router     = express.Router();

const AuthController      = require('../modules/auth/AuthController');
const { registerSchema, loginSchema } = require('../modules/auth/AuthValidation');
const { validate }        = require('../middlewares/ValidationMiddleware');
const { authenticate }    = require('../middlewares/AuthMiddleware');

// Public
router.post('/register', validate(registerSchema), AuthController.register);
router.post('/login',    validate(loginSchema),    AuthController.login);
router.post('/logout',                             AuthController.logout);

// Protected — must carry a valid JWT cookie
router.get('/profile',   authenticate,             AuthController.profile);

module.exports = router;
