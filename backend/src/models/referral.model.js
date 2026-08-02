const { DataTypes } = require('sequelize');
const { sequelize } = require('../config/database');

const Referral = sequelize.define('Referral', {
  id: {
    type: DataTypes.UUID,
    defaultValue: DataTypes.UUIDV4,
    primaryKey: true,
  },
  referrer_id: { type: DataTypes.UUID, allowNull: false },
  referee_id: { type: DataTypes.UUID, allowNull: false, unique: true },
  bonus_status: {
    type: DataTypes.ENUM('PENDING', 'CREDITED'),
    defaultValue: 'PENDING',
  },
  bonus_amount: { type: DataTypes.DECIMAL(12, 2), allowNull: true },
}, {
  tableName: 'referrals',
});

module.exports = Referral;
