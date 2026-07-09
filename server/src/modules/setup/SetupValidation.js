'use strict';

/**
 * SetupValidation.js
 *
 * Joi schemas for the financial setup module.
 *
 * POST/PUT /api/setup  — full setup payload
 * GET  /api/setup      — no body, no schema needed
 *
 * Design notes:
 *  - income must be > 0
 *  - fixedExpenses is an array; each item has a non-empty title and amount > 0
 *  - savingsGoal >= 0 (zero is valid — user may not want to set one yet)
 *  - We don't validate that income > fixedExpenses + savingsGoal here;
 *    that is a business-logic concern handled in SetupService and surfaced
 *    as a 422 with a meaningful message.
 */
const Joi = require('joi');

const fixedExpenseItem = Joi.object({
  title: Joi.string().trim().min(1).max(100).required().messages({
    'string.base':    'Expense title must be a string.',
    'string.empty':   'Expense title is required.',
    'string.min':     'Expense title cannot be empty.',
    'string.max':     'Expense title must not exceed 100 characters.',
    'any.required':   'Expense title is required.',
  }),
  amount: Joi.number().positive().precision(2).max(99999999.99).required().messages({
    'number.base':      'Expense amount must be a number.',
    'number.positive':  'Expense amount must be greater than 0.',
    'number.max':       'Expense amount is too large.',
    'any.required':     'Expense amount is required.',
  }),
});

const setupSchema = Joi.object({
  monthlyIncome: Joi.number()
    .positive()
    .precision(2)
    .max(99999999.99)
    .required()
    .messages({
      'number.base':     'Monthly income must be a number.',
      'number.positive': 'Monthly income must be greater than 0.',
      'number.max':      'Monthly income value is too large.',
      'any.required':    'Monthly income is required.',
    }),

  fixedExpenses: Joi.array()
    .items(fixedExpenseItem)
    .min(0)
    .default([])
    .messages({
      'array.base': 'Fixed expenses must be an array.',
    }),

  savingsGoal: Joi.number()
    .min(0)
    .precision(2)
    .max(99999999.99)
    .required()
    .messages({
      'number.base':  'Savings goal must be a number.',
      'number.min':   'Savings goal cannot be negative.',
      'number.max':   'Savings goal value is too large.',
      'any.required': 'Savings goal is required.',
    }),
});

module.exports = { setupSchema };
