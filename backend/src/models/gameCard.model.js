const { DataTypes } = require('sequelize');
const { sequelize } = require('../config/database');

const GameCard = sequelize.define('GameCard', {
  id: {
    type: DataTypes.UUID,
    defaultValue: DataTypes.UUIDV4,
    primaryKey: true,
  },
  game_id: {
    type: DataTypes.UUID,
    allowNull: false,
  },
  number: {
    type: DataTypes.INTEGER,
    allowNull: false,
  },
  status: {
    type: DataTypes.ENUM('AVAILABLE', 'RESERVED'),
    defaultValue: 'AVAILABLE',
  },
}, {
  tableName: 'game_cards',
  indexes: [
    { fields: ['game_id'] },
    { fields: ['game_id', 'status'] },
  ],
});

module.exports = GameCard;
