'use strict';

/**
 * Seed the "Fixed Expense" system category (id = 1).
 *
 * recurring_expenses.category_id is a NOT NULL FK to expense_categories.
 * The financial setup flow doesn't expose categories to the user —
 * every fixed expense entered during onboarding uses this system category.
 *
 * Idempotent: INSERT ... ON CONFLICT DO NOTHING — safe to run multiple times.
 */
module.exports = {
  async up(queryInterface) {
    await queryInterface.sequelize.query(`
      INSERT INTO expense_categories (id, name, category_type, created_at, updated_at)
      VALUES (1, 'Fixed Expense', 'fixed', NOW(), NOW())
      ON CONFLICT (id) DO NOTHING;
    `);
  },

  async down(queryInterface) {
    await queryInterface.sequelize.query(
      `DELETE FROM expense_categories WHERE id = 1;`
    );
  },
};
