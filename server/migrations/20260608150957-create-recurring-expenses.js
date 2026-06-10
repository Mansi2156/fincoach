'use strict';

/** @type {import('sequelize-cli').Migration} */
module.exports = {
  async up(queryInterface, Sequelize) {
    await queryInterface.createTable('recurring_expenses', {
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

      title: {
        type: Sequelize.STRING(255),
        allowNull: false,
      },

      amount: {
        type: Sequelize.DECIMAL(12, 2),
        allowNull: false,
      },

      frequency: {
        type: Sequelize.STRING(20),
        allowNull: false,
      },

      start_date: {
        type: Sequelize.DATEONLY,
        allowNull: false,
      },

      is_active: {
        type: Sequelize.BOOLEAN,
        allowNull: false,
        defaultValue: true,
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
      'recurring_expenses',
      ['user_id'],
      {
        name: 'idx_recurring_expenses_user_id',
      }
    );

    await queryInterface.addIndex(
      'recurring_expenses',
      ['category_id'],
      {
        name: 'idx_recurring_expenses_category_id',
      }
    );

    await queryInterface.addIndex(
      'recurring_expenses',
      ['is_active'],
      {
        name: 'idx_recurring_expenses_is_active',
      }
    );

    // Amount must be positive

    await queryInterface.addConstraint(
      'recurring_expenses',
      {
        fields: ['amount'],
        type: 'check',
        where: {
          amount: {
            [Sequelize.Op.gt]: 0,
          },
        },
        name: 'chk_recurring_expenses_amount_positive',
      }
    );
  },

  async down(queryInterface) {
    await queryInterface.dropTable('recurring_expenses');
  },
};