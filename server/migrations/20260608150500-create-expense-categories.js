'use strict';

/** @type {import('sequelize-cli').Migration} */
module.exports = {
  async up(queryInterface, Sequelize) {
    await queryInterface.createTable('expense_categories', {
      id: {
        type: Sequelize.UUID,
        defaultValue: Sequelize.literal('gen_random_uuid()'),
        allowNull: false,
        primaryKey: true,
      },

      name: {
        type: Sequelize.STRING(100),
        allowNull: false,
      },

      parent_id: {
        type: Sequelize.UUID,
        allowNull: true,
        references: {
          model: 'expense_categories',
          key: 'id',
        },
        onUpdate: 'CASCADE',
        onDelete: 'SET NULL',
      },

      category_type: {
        type: Sequelize.ENUM(
          'fixed',
          'variable',
          'emergency'
        ),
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

    await queryInterface.addIndex(
      'expense_categories',
      ['parent_id'],
      {
        name: 'idx_expense_categories_parent_id',
      }
    );

    await queryInterface.addConstraint(
      'expense_categories',
      {
        fields: ['name', 'parent_id'],
        type: 'unique',
        name: 'uq_expense_categories_name_parent',
      }
    );
  },

  async down(queryInterface, Sequelize) {
    await queryInterface.dropTable('expense_categories');

    await queryInterface.sequelize.query(
      'DROP TYPE IF EXISTS "enum_expense_categories_category_type";'
    );
  },
};
