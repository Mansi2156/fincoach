/**
 * ValidationMiddleware.js
 *
 * Generic factory that creates an Express middleware from a Joi schema.
 * Validates req.body, strips unknown fields, and replaces req.body with
 * the sanitised value so controllers always receive clean input.
 *
 * Usage:
 *   const { validate } = require('../middlewares/ValidationMiddleware');
 *   const { registerSchema } = require('../modules/auth/AuthValidation');
 *
 *   router.post('/register', validate(registerSchema), AuthController.register);
 */

/**
 * @param {import('joi').Schema} schema
 * @returns {import('express').RequestHandler}
 */
const validate = (schema) => (req, res, next) => {
  const { error, value } = schema.validate(req.body, {
    abortEarly:    false,   // collect ALL errors, not just the first
    stripUnknown:  true,    // remove any fields not in the schema
    allowUnknown:  false,
  });

  if (error) {
    // Build a clean errors object: { field: 'message', ... }
    const errors = {};
    error.details.forEach((detail) => {
      const key = detail.path.join('.');
      errors[key] = detail.message;
    });

    return res.status(422).json({
      success: false,
      message: 'Validation failed.',
      errors,
    });
  }

  // Replace body with sanitised + coerced values
  req.body = value;
  next();
};

module.exports = { validate };
