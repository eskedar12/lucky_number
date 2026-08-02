const { DataTypes } = require('sequelize');
const { sequelize } = require('../config/database');

const WalletTransaction = sequelize.define('WalletTransaction', {
  id: {
    type: DataTypes.UUID,
    defaultValue: DataTypes.UUIDV4,
    primaryKey: true,
  },
  user_id: { type: DataTypes.UUID, allowNull: false },
  type: {
    type: DataTypes.ENUM('DEPOSIT', 'WITHDRAW', 'ENTRY_FEE', 'WINNING', 'BONUS', 'REFUND'),
    allowNull: false,
  },
  amount: { type: DataTypes.DECIMAL(14, 2), allowNull: false },
  reference: { type: DataTypes.STRING(128), allowNull: true },
  status: {
    type: DataTypes.ENUM('PENDING', 'COMPLETED', 'FAILED'),
    allowNull: false,
    defaultValue: 'COMPLETED',
  },
}, {
  tableName: 'wallet_transactions',
  indexes: [
    { fields: ['user_id'] },
    { fields: ['user_id', 'created_at'] },
  ],
});

module.exports = WalletTransaction;
