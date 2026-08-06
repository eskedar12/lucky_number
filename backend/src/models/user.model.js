const { DataTypes } = require('sequelize');
const { sequelize } = require('../config/database');

const User = sequelize.define('User', {
  id: {
    type: DataTypes.UUID,
    defaultValue: DataTypes.UUIDV4,
    primaryKey: true,
  },
  telegram_id: {
    type: DataTypes.BIGINT,
    allowNull: false,
    unique: true,
  },
  username: {
    type: DataTypes.STRING(64),
    allowNull: true,
  },
  first_name: {
    type: DataTypes.STRING(128),
    allowNull: false,
  },
  photo_url: {
    type: DataTypes.STRING(512),
    allowNull: true,
  },
  language: {
    type: DataTypes.STRING(8),
    defaultValue: 'en',
  },
  status: {
    type: DataTypes.ENUM('ACTIVE', 'SUSPENDED'),
    defaultValue: 'ACTIVE',
  },
  verification_status: {
    type: DataTypes.ENUM('UNVERIFIED', 'PENDING', 'VERIFIED', 'REJECTED'),
    defaultValue: 'UNVERIFIED',
  },
  referral_code: {
    type: DataTypes.STRING(16),
    unique: true,
    allowNull: true,
  },
  referred_by: {
    type: DataTypes.UUID,
    allowNull: true,
  },
}, {
  tableName: 'users',
});

module.exports = User;
