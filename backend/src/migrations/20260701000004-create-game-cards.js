'use strict';

module.exports = {
  up: async (queryInterface, Sequelize) => {
    await queryInterface.createTable('game_cards', {
      id: { type: Sequelize.UUID, defaultValue: Sequelize.UUIDV4, primaryKey: true },
      game_id: {
        type: Sequelize.UUID,
        allowNull: false,
        references: { model: 'games', key: 'id' },
        onDelete: 'CASCADE',
      },
      number: { type: Sequelize.INTEGER, allowNull: false },
      status: { type: Sequelize.ENUM('AVAILABLE', 'RESERVED'), defaultValue: 'AVAILABLE' },
      created_at: { type: Sequelize.DATE, allowNull: false, defaultValue: Sequelize.NOW },
      updated_at: { type: Sequelize.DATE, allowNull: false, defaultValue: Sequelize.NOW },
    });
    await queryInterface.addIndex('game_cards', ['game_id']);
    await queryInterface.addIndex('game_cards', ['game_id', 'status']);
  },
  down: async (queryInterface) => {
    await queryInterface.dropTable('game_cards');
  },
};
