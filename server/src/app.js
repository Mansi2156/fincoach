/**
 * app.js
 *
 * Express application factory.
 * Separated from server.js so the app can be imported in tests
 * without actually listening on a port.
 */
require('dotenv').config({ path: __dirname + '/config/.env' });

const express    = require('express');
const cors       = require('cors');
const cookieParser = require('cookie-parser');
const helmet     = require('helmet');

const AuthRoutes    = require('./routes/AuthRoutes');
const { errorHandler, notFound } = require('./middlewares/ErrorMiddleware');

const app = express();

// ── Security ──────────────────────────────────────────────────────────────────
app.use(helmet());

// ── CORS ─────────────────────────────────────────────────────────────────────
// credentials: true is REQUIRED for cookies to be sent cross-origin
app.use(cors({
  origin:      process.env.CLIENT_ORIGIN || 'http://localhost:5173',
  credentials: true,
  methods:     ['GET', 'POST', 'PUT', 'PATCH', 'DELETE', 'OPTIONS'],
}));

// ── Body / Cookie Parsers ─────────────────────────────────────────────────────
app.use(express.json());
app.use(express.urlencoded({ extended: true }));
app.use(cookieParser(process.env.COOKIE_SECRET));

// ── Health Check ──────────────────────────────────────────────────────────────
app.get('/health', (req, res) => res.json({ status: 'ok', ts: new Date().toISOString() }));

// ── API Routes ────────────────────────────────────────────────────────────────
app.use('/api/auth', AuthRoutes);

// Future module routes:
// app.use('/api/expenses', require('./routes/ExpenseRoutes'));
// app.use('/api/budgets',  require('./routes/BudgetRoutes'));
// app.use('/api/goals',    require('./routes/GoalRoutes'));

// ── Error Handling ────────────────────────────────────────────────────────────
app.use(notFound);
app.use(errorHandler);

module.exports = app;
