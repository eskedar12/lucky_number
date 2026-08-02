const { DataTypes } = require('sequelize');
const { sequelize } = require('../config/database');

const Notification = sequelize.define('Notification', {
  id: {
    type: DataTypes.UUID,
    defaultValue: DataTypes.UUIDV4,
    primaryKey: true,
  },
  user_id: { type: DataTypes.UUID, allowNull: false },
  title: { type: DataTypes.STRING(128), allowNull: false },
  body: { type: DataTypes.STRING(512), allowNull: false },
  type: {
    type: DataTypes.ENUM('GAME_RESULT', 'DEPOSIT', 'WITHDRAWAL', 'ANNOUNCEMENT', 'REFERRAL'),
    allowNull: false,
  },
  read_at: { type: DataTypes.DATE, allowNull: true },
}, {
  tableName: 'notifications',
  indexes: [{ fields: ['user_id', 'read_at'] }],
});

module.exports = Notification;
