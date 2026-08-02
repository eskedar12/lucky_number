'use strict';

module.exports = {
  up: async (queryInterface, Sequelize) => {
    await queryInterface.createTable('games', {
      id: { type: Sequelize.UUID, defaultValue: Sequelize.UUIDV4, primaryKey: true },
      room_code: { type: Sequelize.STRING(32), allowNull: false, unique: true },
      name: { type: Sequelize.STRING(128), allowNull: false },
      status: {
        type: Sequelize.ENUM('WAITING', 'RUNNING', 'SHUFFLING', 'COMPLETED', 'CANCELLED'),
        allowNull: false,
        defaultValue: 'WAITING',
      },
      number_range_min: { type: Sequelize.INTEGER, allowNull: false },
      number_range_max: { type: Sequelize.INTEGER, allowNull: false },
      cards_per_number: { type: Sequelize.INTEGER, allowNull: false },
      total_cards: { type: Sequelize.INTEGER, allowNull: false },
      entry_fee: { type: Sequelize.DECIMAL(12, 2), allowNull: false },
      system_fee_percent: { type: Sequelize.DECIMAL(5, 2), allowNull: false },
      min_participation: { type: Sequelize.INTEGER, defaultValue: 1 },
      server_seed: { type: Sequelize.STRING(128), allowNull: false },
      server_seed_hash: { type: Sequelize.STRING(128), allowNull: false },
      server_seed_revealed: { type: Sequelize.STRING(128), allowNull: true },
      client_seed: { type: Sequelize.STRING(128), allowNull: true },
      rng_algorithm_version: { type: Sequelize.STRING(32), defaultValue: 'hmac-sha256-v1' },
      winner_number: { type: Sequelize.INTEGER, allowNull: true },
      start_time: { type: Sequelize.DATE, allowNull: false },
      end_time: { type: Sequelize.DATE, allowNull: false },
      created_at: { type: Sequelize.DATE, allowNull: false, defaultValue: Sequelize.NOW },
      updated_at: { type: Sequelize.DATE, allowNull: false, defaultValue: Sequelize.NOW },
    });
    await queryInterface.addIndex('games', ['status']);
  },
  down: async (queryInterface) => {
    await queryInterface.dropTable('games');
  },
};
