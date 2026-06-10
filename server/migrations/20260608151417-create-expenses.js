'use strict';

/** @type {import('sequelize-cli').Migration} */
module.exports = {
  async up(queryInterface, Sequelize) {
    await queryInterface.createTable('expenses', {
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
        onDelete: 'RESTRICT',
      },

      amount: {
        type: Sequelize.DECIMAL(12, 2),
        allowNull: false,
      },

      description: {
        type: Sequelize.TEXT,
        allowNull: true,
      },

      expense_date: {
        type: Sequelize.DATEONLY,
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
      'expenses',
      ['user_id'],
      {
        name: 'idx_expenses_user_id',
      }
    );

    await queryInterface.addIndex(
      'expenses',
      ['category_id'],
      {
        name: 'idx_expenses_category_id',
      }
    );

    await queryInterface.addIndex(
      'expenses',
      ['expense_date'],
      {
        name: 'idx_expenses_expense_date',
      }
    );

    await queryInterface.addIndex(
      'expenses',
      ['user_id', 'expense_date'],
      {
        name: 'idx_expenses_user_date',
      }
    );

    // Amount must be greater than 0
    await queryInterface.addConstraint(
      'expenses',
      {
        fields: ['amount'],
        type: 'check',
        where: {
          amount: {
            [Sequelize.Op.gt]: 0,
          },
        },
        name: 'chk_expenses_amount_positive',
      }
    );
  },

  async down(queryInterface) {
    await queryInterface.dropTable('expenses');
  },
};
