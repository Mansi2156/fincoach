'use strict';

/** @type {import('sequelize-cli').Migration} */
module.exports = {
  async up(queryInterface, Sequelize) {
    await queryInterface.createTable('user_preferences', {
      id: {
        type: Sequelize.UUID,
        defaultValue: Sequelize.literal('gen_random_uuid()'),
        allowNull: false,
        primaryKey: true,
      },

      user_id: {
        type: Sequelize.UUID,
        allowNull: false,
        unique: true,
        references: {
          model: 'users',
          key: 'id',
        },
        onUpdate: 'CASCADE',
        onDelete: 'CASCADE',
      },

      currency: {
        type: Sequelize.STRING(10),
        allowNull: false,
        defaultValue: 'INR',
      },

      monthly_savings_target: {
        type: Sequelize.DECIMAL(12, 2),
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
      'user_preferences',
      ['user_id'],
      {
        name: 'idx_user_preferences_user_id',
      }
    );

    await queryInterface.addConstraint(
      'user_preferences',
      {
        fields: ['monthly_savings_target'],
        type: 'check',
        where: {
          monthly_savings_target: {
            [Sequelize.Op.gte]: 0,
          },
        },
        name: 'chk_user_preferences_savings_target_positive',
      }
    );
  },

  async down(queryInterface) {
    await queryInterface.dropTable('user_preferences');
  },
};
