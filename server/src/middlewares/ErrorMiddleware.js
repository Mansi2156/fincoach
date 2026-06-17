/**
 * ErrorMiddleware.js
 *
 * Centralised Express error handler.
 * All controllers call next(err) — errors land here.
 *
 * Known operational errors (thrown by services) carry a .status field.
 * Unknown errors fall back to 500.
 */

// eslint-disable-next-line no-unused-vars
const errorHandler = (err, req, res, next) => {
  const status  = err.status  || 500;
  const message = err.message || 'An unexpected error occurred.';

  // Don't leak stack traces in production
  const response = {
    success: false,
    message,
    ...(process.env.NODE_ENV === 'development' && { stack: err.stack }),
  };

  if (status === 500 && process.env.NODE_ENV !== 'test') {
    console.error('[Error]', err);
  }

  return res.status(status).json(response);
};

// Handles async route handlers that call next() without explicit error
const notFound = (req, res) => {
  res.status(404).json({
    success: false,
    message: `Route ${req.method} ${req.originalUrl} not found.`,
  });
};

module.exports = { errorHandler, notFound };
