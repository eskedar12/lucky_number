const { DataTypes } = require('sequelize');
const { sequelize } = require('../config/database');

const AuditLog = sequelize.define('AuditLog', {
  id: {
    type: DataTypes.UUID,
    defaultValue: DataTypes.UUIDV4,
    primaryKey: true,
  },
  actor_id: { type: DataTypes.UUID, allowNull: false }, // admin_users.id
  action: { type: DataTypes.STRING(128), allowNull: false },
  target_type: { type: DataTypes.STRING(64), allowNull: true },
  target_id: { type: DataTypes.STRING(64), allowNull: true },
  metadata: { type: DataTypes.JSON, allowNull: true },
}, {
  tableName: 'audit_logs',
  updatedAt: false, // immutable — no updates, only inserts
});

module.exports = AuditLog;
