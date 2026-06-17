'use strict';

const { Model } = require('sequelize');

module.exports = (sequelize, DataTypes) => {
  class User extends Model {
    static associate(models) {
      // User.hasMany(models.Expense, { foreignKey: 'userId' });
      // User.hasMany(models.Budget,  { foreignKey: 'userId' });
    }
  }

  User.init(
    {
      id: {
        type:          DataTypes.INTEGER,
        autoIncrement: true,
        primaryKey:    true,
      },
      firstName: {
        type:      DataTypes.STRING(50),
        allowNull: false,
        validate:  { len: [2, 50] },
      },
      lastName: {
        type:      DataTypes.STRING(50),
        allowNull: false,
        validate:  { len: [2, 50] },
      },
      email: {
        type:      DataTypes.STRING(255),
        allowNull: false,
        unique:    true,
        validate:  { isEmail: true },
      },
      password_hash: {
        type:      DataTypes.STRING(255),
        allowNull: false,
      },
      last_login_at: {
        type:      DataTypes.DATE,
      },
    },
    {
      sequelize,
      modelName:  'User',
      tableName:  'users',
      timestamps: true,           // createdAt, updatedAt
      underscored: true,          // snake_case columns in DB
      defaultScope: {
        // Never accidentally return the password hash in queries
        attributes: { exclude: ['password_hash'] },
      },
      scopes: {
        withPassword: {
          attributes: { include: ['password_hash'] },
        },
      },
    }
  );

  return User;
};
