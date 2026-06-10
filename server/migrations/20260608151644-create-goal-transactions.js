'use strict';

/** @type {import('sequelize-cli').Migration} */
module.exports = {
  async up(queryInterface, Sequelize) {
    await queryInterface.createTable('goal_transactions', {
      id: {
        type: Sequelize.UUID,
        defaultValue: Sequelize.literal('gen_random_uuid()'),
        allowNull: false,
        primaryKey: true,
      },

      goal_id: {
        type: Sequelize.UUID,
        allowNull: false,
        references: {
          model: 'goals',
          key: 'id',
        },
        onUpdate: 'CASCADE',
        onDelete: 'CASCADE',
      },

      amount: {
        type: Sequelize.DECIMAL(12, 2),
        allowNull: false,
      },

      transaction_date: {
        type: Sequelize.DATEONLY,
        allowNull: false,
      },

      notes: {
        type: Sequelize.TEXT,
        allowNull: true,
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
      'goal_transactions',
      ['goal_id'],
      {
        name: 'idx_goal_transactions_goal_id',
      }
    );

    await queryInterface.addIndex(
      'goal_transactions',
      ['transaction_date'],
      {
        name: 'idx_goal_transactions_transaction_date',
      }
    );

    // Amount must be positive

    await queryInterface.addConstraint(
      'goal_transactions',
      {
        fields: ['amount'],
        type: 'check',
        where: {
          amount: {
            [Sequelize.Op.gt]: 0,
          },
        },
        name: 'chk_goal_transactions_amount_positive',
      }
    );
  },

  async down(queryInterface) {
    await queryInterface.dropTable('goal_transactions');
  },
};
