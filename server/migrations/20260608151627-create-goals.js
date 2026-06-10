'use strict';

/** @type {import('sequelize-cli').Migration} */
module.exports = {
  async up(queryInterface, Sequelize) {
    await queryInterface.createTable('goals', {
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

      title: {
        type: Sequelize.STRING(255),
        allowNull: false,
      },

      target_amount: {
        type: Sequelize.DECIMAL(12, 2),
        allowNull: false,
      },

      target_date: {
        type: Sequelize.DATEONLY,
        allowNull: true,
      },

      status: {
        type: Sequelize.STRING(20),
        allowNull: false,
        defaultValue: 'active',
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
      'goals',
      ['user_id'],
      {
        name: 'idx_goals_user_id',
      }
    );

    await queryInterface.addIndex(
      'goals',
      ['status'],
      {
        name: 'idx_goals_status',
      }
    );

    // Positive target amount

    await queryInterface.addConstraint(
      'goals',
      {
        fields: ['target_amount'],
        type: 'check',
        where: {
          target_amount: {
            [Sequelize.Op.gt]: 0,
          },
        },
        name: 'chk_goals_target_amount_positive',
      }
    );
  },

  async down(queryInterface) {
    await queryInterface.dropTable('goals');
  },
};
