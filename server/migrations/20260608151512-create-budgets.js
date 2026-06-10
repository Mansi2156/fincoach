'use strict';

/** @type {import('sequelize-cli').Migration} */
module.exports = {
  async up(queryInterface, Sequelize) {
    await queryInterface.createTable('budgets', {
      id: {
        type: Sequelize.UUID,
        defaultValue: Sequelize.literal('gen_random_uuid()'),
        allowNull: false,
        primaryKey: true,
      },

      user_id: {
        type: Sequelize.UUID,
        allowNull: false,
        references: {
          model: 'users',
          key: 'id',
        },
        onUpdate: 'CASCADE',
        onDelete: 'CASCADE',
      },

      category_id: {
        type: Sequelize.UUID,
        allowNull: false,
        references: {
          model: 'expense_categories',
          key: 'id',
        },
        onUpdate: 'CASCADE',
        onDelete: 'CASCADE',
      },

      period_start: {
        type: Sequelize.DATEONLY,
        allowNull: false,
      },

      period_end: {
        type: Sequelize.DATEONLY,
        allowNull: false,
      },

      budget_amount: {
        type: Sequelize.DECIMAL(12, 2),
        allowNull: false,
      },

      created_at: {
        type: Sequelize.DATE,
        allowNull: false,
        defaultValue: Sequelize.literal('CURRENT_TIMESTAMP'),
      },

      updated_at: {
        type: Sequelize.DATE,
        allowNull: false,
        defaultValue: Sequelize.literal('CURRENT_TIMESTAMP'),
      },
    });

    // Indexes
    await queryInterface.addIndex(
      'budgets',
      ['user_id'],
      {
        name: 'idx_budgets_user_id',
      }
    );

    await queryInterface.addIndex(
      'budgets',
      ['category_id'],
      {
        name: 'idx_budgets_category_id',
      }
    );

    await queryInterface.addIndex(
      'budgets',
      ['period_start', 'period_end'],
      {
        name: 'idx_budgets_period',
      }
    );

    // Prevent duplicate budgets for same category and period
    await queryInterface.addConstraint(
      'budgets',
      {
        fields: [
          'user_id',
          'category_id',
          'period_start',
          'period_end',
        ],
        type: 'unique',
        name: 'uq_budgets_user_category_period',
      }
    );

    // Budget amount must be positive
    await queryInterface.addConstraint(
      'budgets',
      {
        fields: ['budget_amount'],
        type: 'check',
        where: {
          budget_amount: {
            [Sequelize.Op.gt]: 0,
          },
        },
        name: 'chk_budgets_amount_positive',
      }
    );
  },

  async down(queryInterface) {
    await queryInterface.dropTable('budgets');
  },
};