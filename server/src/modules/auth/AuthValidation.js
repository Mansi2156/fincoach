/**
 * AuthValidation.js
 *
 * Joi schemas for authentication endpoints.
 * Backend validation is enforced independently of any frontend validation.
 * All inputs are stripped of unknown fields (stripUnknown: true).
 */
const Joi = require('joi');

/**
 * Schema for POST /auth/register
 */
const registerSchema = Joi.object({
  firstName: Joi.string()
    .trim()
    .min(2)
    .max(30)
    .pattern(/^[A-Za-z]+$/)
    .required()
    .messages({
      'string.base':    'First name must be a string.',
      'string.empty':   'First name is required.',
      'string.min':     'First name must be at least 2 characters.',
      'string.max':     'First name must not exceed 30 characters.',
      'string.pattern.base': 'First name contains invalid characters.',
      'any.required':   'First name is required.',
    }),

  lastName: Joi.string()
    .trim()
    .min(2)
    .max(30)
    .pattern(/^[A-Za-z]+$/)
    .required()
    .messages({
      'string.base':    'Last name must be a string.',
      'string.min':     'Last name must be at least 2 characters.',
      'string.max':     'Last name must not exceed 30 characters.',
      'string.pattern.base': 'Last name contains invalid characters.',
    }),

  email: Joi.string()
    .trim()
    .lowercase()
    .email({ tlds: { allow: false } })
    .max(255)
    .required()
    .messages({
      'string.base':   'Email must be a string.',
      'string.empty':  'Email address is required.',
      'string.email':  'Please provide a valid email address.',
      'string.max':    'Email must not exceed 255 characters.',
      'any.required':  'Email address is required.',
    }),

  password: Joi.string()
    .max(128)
    .pattern(/^(?=.*[a-z])(?=.*[A-Z])(?=.*\d)(?=.*[@$!%*?&]).{8,}$/)
    .required()
    .messages({
      'string.base': 'Password must be a string.',
      'string.empty': 'Password is required.',
      'string.max': 'Password must not exceed 128 characters.',
      'string.pattern.base':
        'Password must contain at least 8 characters, including uppercase, lowercase, number and special character.',
      'any.required': 'Password is required.',
    }),
});

/**
 * Schema for POST /auth/login
 */
const loginSchema = Joi.object({
  email: Joi.string()
    .trim()
    .lowercase()
    .email({ tlds: { allow: false } })
    .required()
    .messages({
      'string.base':   'Email must be a string.',
      'string.empty':  'Email address is required.',
      'string.email':  'Please provide a valid email address.',
      'any.required':  'Email address is required.',
    }),

  password: Joi.string()
    .required()
    .messages({
      'string.base':   'Password must be a string.',
      'string.empty':  'Password is required.',
      'any.required':  'Password is required.',
    }),
});

module.exports = { registerSchema, loginSchema };
