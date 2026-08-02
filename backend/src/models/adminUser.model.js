const { DataTypes } = require('sequelize');
const bcrypt = require('bcryptjs');
const { sequelize } = require('../config/database');

const AdminUser = sequelize.define('AdminUser', {
  id: {
    type: DataTypes.UUID,
    defaultValue: DataTypes.UUIDV4,
    primaryKey: true,
  },
  email: {
    type: DataTypes.STRING(128),
    allowNull: false,
    unique: true,
  },
  password_hash: {
    type: DataTypes.STRING(255),
    allowNull: false,
  },
  full_name: {
    type: DataTypes.STRING(128),
    allowNull: false,
  },
  role: {
    type: DataTypes.ENUM('ADMINISTRATOR', 'SUPPORT_AGENT'),
    allowNull: false,
    defaultValue: 'SUPPORT_AGENT',
  },
  status: {
    type: DataTypes.ENUM('ACTIVE', 'DISABLED'),
    defaultValue: 'ACTIVE',
  },
}, {
  tableName: 'admin_users',
});

AdminUser.prototype.verifyPassword = function (plain) {
  return bcrypt.compare(plain, this.password_hash);
};

module.exports = AdminUser;
