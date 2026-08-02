const { DataTypes } = require('sequelize');
const { sequelize } = require('../config/database');

const Game = sequelize.define('Game', {
  id: {
    type: DataTypes.UUID,
    defaultValue: DataTypes.UUIDV4,
    primaryKey: true,
  },
  room_code: {
    type: DataTypes.STRING(32),
    unique: true,
    allowNull: false,
  },
  name: {
    type: DataTypes.STRING(128),
    allowNull: false,
  },
  status: {
    type: DataTypes.ENUM('WAITING', 'RUNNING', 'SHUFFLING', 'COMPLETED', 'CANCELLED'),
    allowNull: false,
    defaultValue: 'WAITING',
  },
  number_range_min: { type: DataTypes.INTEGER, allowNull: false },
  number_range_max: { type: DataTypes.INTEGER, allowNull: false },
  cards_per_number: { type: DataTypes.INTEGER, allowNull: false },
  total_cards: { type: DataTypes.INTEGER, allowNull: false },
  entry_fee: { type: DataTypes.DECIMAL(12, 2), allowNull: false },
  system_fee_percent: { type: DataTypes.DECIMAL(5, 2), allowNull: false },
  min_participation: { type: DataTypes.INTEGER, defaultValue: 1 },

  // Provably-fair draw fields (Section 5.5)
  server_seed: { type: DataTypes.STRING(128), allowNull: false }, // kept private until reveal
  server_seed_hash: { type: DataTypes.STRING(128), allowNull: false }, // published up-front
  server_seed_revealed: { type: DataTypes.STRING(128), allowNull: true },
  client_seed: { type: DataTypes.STRING(128), allowNull: true },
  rng_algorithm_version: { type: DataTypes.STRING(32), defaultValue: 'hmac-sha256-v1' },
  winner_number: { type: DataTypes.INTEGER, allowNull: true },

  start_time: { type: DataTypes.DATE, allowNull: false },
  end_time: { type: DataTypes.DATE, allowNull: false },
}, {
  tableName: 'games',
});

module.exports = Game;
