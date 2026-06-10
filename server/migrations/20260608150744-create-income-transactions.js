'use strict';

/** @type {import('sequelize-cli').Migration} */
module.exports = {
  async up(queryInterface, Sequelize) {
    await queryInterface.createTable('income_transactions', {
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

      income_type: {
        type: Sequelize.STRING(50),
        allowNull: false,
      },

      amount: {
        type: Sequelize.DECIMAL(12, 2),
        allowNull: false,
      },

      received_date: {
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

    await queryInterface.addIndex(
      'income_transactions',
      ['user_id'],
      {
        name: 'idx_income_transactions_user_id',
      }
    );

    await queryInterface.addIndex(
      'income_transactions',
      ['received_date'],
      {
        name: 'idx_income_transactions_received_date',
      }
    );

    await queryInterface.addConstraint(
      'income_transactions',
      {
        fields: ['amount'],
        type: 'check',
        where: {
          amount: {
            [Sequelize.Op.gt]: 0,
          },
        },
        name: 'chk_income_transactions_amount_positive',
      }
    );
  },

  async down(queryInterface) {
    await queryInterface.dropTable('income_transactions');
  },
};
