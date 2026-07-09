'use strict';

/**
 * SetupService.js
 *
 * Business logic for the financial setup module.
 *
 * FIX: models/index.js exports { sequelize, Sequelize } on the db object.
 * QueryTypes must be taken from the Sequelize package directly, not
 * destructured from the models barrel export.
 *
 * Database tables used:
 *   user_preferences    — monthly_savings_target, currency  (1:1 / user)
 *   income_transactions — monthly income record             (1:N / user)
 *   recurring_expenses  — fixed expense line items          (1:N / user)
 */

const db          = require('../../../models');          // { sequelize, Sequelize, User, ... }
const sequelize   = db.sequelize;                        // Sequelize instance
const QueryTypes  = db.Sequelize.QueryTypes;             // ← fixed: taken from db.Sequelize

const SETUP_CATEGORY_ID = 1; // seeded "Fixed Expense" system category

// ─── Read ─────────────────────────────────────────────────────────────────────

/**
 * Get a user's full financial setup.
 * Returns null when the user has not completed setup yet.
 *
 * @param {number} userId
 * @returns {Promise<SetupData | null>}
 */
const getSetup = async (userId) => {
  // 1. Preferences (savings goal + currency)
  const [prefs] = await sequelize.query(
    `SELECT monthly_savings_target, currency
     FROM user_preferences
     WHERE user_id = :userId
     LIMIT 1`,
    { replacements: { userId }, type: QueryTypes.SELECT }
  );

  // 2. Latest monthly income record
  const [income] = await sequelize.query(
    `SELECT amount
     FROM income_transactions
     WHERE user_id = :userId
       AND income_type = 'monthly_salary'
     ORDER BY received_date DESC
     LIMIT 1`,
    { replacements: { userId }, type: QueryTypes.SELECT }
  );

  // No income record means setup has not been completed
  if (!income) return null;

  // 3. Active fixed expenses
  const fixedExpenses = await sequelize.query(
    `SELECT id, title, amount
     FROM recurring_expenses
     WHERE user_id = :userId
       AND is_active = true
     ORDER BY id ASC`,
    { replacements: { userId }, type: QueryTypes.SELECT }
  );

  const monthlyIncome    = parseFloat(income.amount);
  const totalFixed       = fixedExpenses.reduce((s, e) => s + parseFloat(e.amount), 0);
  const savingsGoal      = prefs ? parseFloat(prefs.monthly_savings_target || 0) : 0;
  const availableToSpend = monthlyIncome - totalFixed - savingsGoal;

  return {
    monthlyIncome,
    fixedExpenses: fixedExpenses.map((e) => ({
      id:     e.id,
      title:  e.title,
      amount: parseFloat(e.amount),
    })),
    savingsGoal,
    currency:       prefs?.currency || 'INR',
    totalFixed,
    availableToSpend,
  };
};

// ─── Create ───────────────────────────────────────────────────────────────────

/**
 * Save initial financial setup (first-time only).
 *
 * @param {number} userId
 * @param {{ monthlyIncome, fixedExpenses, savingsGoal }} data
 */
const createSetup = async (userId, { monthlyIncome, fixedExpenses = [], savingsGoal }) => {
  const existing = await getSetup(userId);
  if (existing) {
    const err = new Error('Financial setup already exists. Use PUT /api/setup to update.');
    err.status = 409;
    throw err;
  }

  _validateBudget(monthlyIncome, fixedExpenses, savingsGoal);

  const t = await sequelize.transaction();
  try {
    const today = new Date().toISOString().split('T')[0];

    // 1. Upsert user_preferences
    await sequelize.query(
      `INSERT INTO user_preferences (user_id, currency, monthly_savings_target, created_at, updated_at)
       VALUES (:userId, 'INR', :savingsGoal, NOW(), NOW())
       ON CONFLICT (user_id)
       DO UPDATE SET monthly_savings_target = :savingsGoal, updated_at = NOW()`,
      { replacements: { userId, savingsGoal }, transaction: t, type: QueryTypes.INSERT }
    );

    // 2. Insert income transaction
    await sequelize.query(
      `INSERT INTO income_transactions (user_id, income_type, amount, received_date, created_at, updated_at)
       VALUES (:userId, 'monthly_salary', :amount, :today, NOW(), NOW())`,
      { replacements: { userId, amount: monthlyIncome, today }, transaction: t, type: QueryTypes.INSERT }
    );

    // 3. Insert fixed expenses
    if (fixedExpenses.length > 0) {
      await _insertRecurringExpenses(userId, fixedExpenses, today, t);
    }

    await t.commit();
    return await getSetup(userId);
  } catch (err) {
    await t.rollback();
    throw err;
  }
};

// ─── Update ───────────────────────────────────────────────────────────────────

/**
 * Replace a user's financial setup.
 *
 * @param {number} userId
 * @param {{ monthlyIncome, fixedExpenses, savingsGoal }} data
 */
const updateSetup = async (userId, { monthlyIncome, fixedExpenses = [], savingsGoal }) => {
  _validateBudget(monthlyIncome, fixedExpenses, savingsGoal);

  const t = await sequelize.transaction();
  try {
    const today = new Date().toISOString().split('T')[0];

    // 1. Update preferences
    await sequelize.query(
      `INSERT INTO user_preferences (user_id, currency, monthly_savings_target, created_at, updated_at)
       VALUES (:userId, 'INR', :savingsGoal, NOW(), NOW())
       ON CONFLICT (user_id)
       DO UPDATE SET monthly_savings_target = :savingsGoal, updated_at = NOW()`,
      { replacements: { userId, savingsGoal }, transaction: t, type: QueryTypes.INSERT }
    );

    // 2. Update most recent income record (or insert if missing)
    const [existingIncome] = await sequelize.query(
      `SELECT id FROM income_transactions
       WHERE user_id = :userId AND income_type = 'monthly_salary'
       ORDER BY received_date DESC LIMIT 1`,
      { replacements: { userId }, transaction: t, type: QueryTypes.SELECT }
    );

    if (existingIncome) {
      await sequelize.query(
        `UPDATE income_transactions SET amount = :amount, updated_at = NOW() WHERE id = :id`,
        { replacements: { amount: monthlyIncome, id: existingIncome.id }, transaction: t, type: QueryTypes.UPDATE }
      );
    } else {
      await sequelize.query(
        `INSERT INTO income_transactions (user_id, income_type, amount, received_date, created_at, updated_at)
         VALUES (:userId, 'monthly_salary', :amount, :today, NOW(), NOW())`,
        { replacements: { userId, amount: monthlyIncome, today }, transaction: t, type: QueryTypes.INSERT }
      );
    }

    // 3. Soft-deactivate old recurring expenses, then insert new ones
    await sequelize.query(
      `UPDATE recurring_expenses SET is_active = false, updated_at = NOW()
       WHERE user_id = :userId AND is_active = true`,
      { replacements: { userId }, transaction: t, type: QueryTypes.UPDATE }
    );

    if (fixedExpenses.length > 0) {
      await _insertRecurringExpenses(userId, fixedExpenses, today, t);
    }

    await t.commit();
    return await getSetup(userId);
  } catch (err) {
    await t.rollback();
    throw err;
  }
};

// ─── Helpers ──────────────────────────────────────────────────────────────────

const _validateBudget = (income, fixedExpenses, savingsGoal) => {
  const totalFixed = fixedExpenses.reduce((s, e) => s + Number(e.amount), 0);
  const available  = income - totalFixed - savingsGoal;
  if (available < 0) {
    const err = new Error(
      `Your fixed expenses (₹${totalFixed.toLocaleString('en-IN')}) and savings goal ` +
      `(₹${Number(savingsGoal).toLocaleString('en-IN')}) exceed your monthly income ` +
      `(₹${Number(income).toLocaleString('en-IN')}). Please adjust your values.`
    );
    err.status = 422;
    throw err;
  }
};

const _insertRecurringExpenses = async (userId, expenses, startDate, transaction) => {
  const now  = new Date().toISOString();
  const rows = expenses
    .map((e) =>
      `(${userId}, ${SETUP_CATEGORY_ID}, '${e.title.replace(/'/g, "''")}', ` +
      `${Number(e.amount)}, 'monthly', '${startDate}', true, '${now}', '${now}')`
    )
    .join(', ');

  await sequelize.query(
    `INSERT INTO recurring_expenses
       (user_id, category_id, title, amount, frequency, start_date, is_active, created_at, updated_at)
     VALUES ${rows}`,
    { transaction, type: QueryTypes.INSERT }
  );
};

module.exports = { getSetup, createSetup, updateSetup };