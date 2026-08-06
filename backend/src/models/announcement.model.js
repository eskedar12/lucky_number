const { DataTypes } = require('sequelize');
const { sequelize } = require('../config/database');

const Announcement = sequelize.define('Announcement', {
  id: {
    type: DataTypes.UUID,
    defaultValue: DataTypes.UUIDV4,
    primaryKey: true,
  },
  title: { type: DataTypes.STRING(128), allowNull: false },
  body: { type: DataTypes.STRING(1024), allowNull: false },
  type: {
    type: DataTypes.ENUM('BANNER', 'ANNOUNCEMENT'),
    defaultValue: 'ANNOUNCEMENT',
  },
  is_active: { type: DataTypes.BOOLEAN, defaultValue: true },
  starts_at: { type: DataTypes.DATE, allowNull: true },
  ends_at: { type: DataTypes.DATE, allowNull: true },
}, {
  tableName: 'announcements',
});

module.exports = Announcement;
