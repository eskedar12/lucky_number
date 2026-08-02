const { DataTypes } = require('sequelize');
const { sequelize } = require('../config/database');

const GameSelection = sequelize.define('GameSelection', {
  id: {
    type: DataTypes.UUID,
    defaultValue: DataTypes.UUIDV4,
    primaryKey: true,
  },
  game_id: { type: DataTypes.UUID, allowNull: false },
  user_id: { type: DataTypes.UUID, allowNull: false },
  card_id: { type: DataTypes.UUID, allowNull: false, unique: true },
  number: { type: DataTypes.INTEGER, allowNull: false },
  is_winner: { type: DataTypes.BOOLEAN, defaultValue: false },
  payout_amount: { type: DataTypes.DECIMAL(12, 2), allowNull: true },
}, {
  tableName: 'game_selections',
  indexes: [
    { fields: ['game_id'] },
    { fields: ['user_id'] },
    { fields: ['game_id', 'number'] },
  ],
});

module.exports = GameSelection;
