'use strict';

module.exports = {
  up: async (queryInterface, Sequelize) => {
    await queryInterface.createTable('game_selections', {
      id: { type: Sequelize.UUID, defaultValue: Sequelize.UUIDV4, primaryKey: true },
      game_id: {
        type: Sequelize.UUID,
        allowNull: false,
        references: { model: 'games', key: 'id' },
        onDelete: 'CASCADE',
      },
      user_id: {
        type: Sequelize.UUID,
        allowNull: false,
        references: { model: 'users', key: 'id' },
        onDelete: 'CASCADE',
      },
      card_id: {
        type: Sequelize.UUID,
        allowNull: false,
        unique: true,
        references: { model: 'game_cards', key: 'id' },
        onDelete: 'CASCADE',
      },
      number: { type: Sequelize.INTEGER, allowNull: false },
      is_winner: { type: Sequelize.BOOLEAN, defaultValue: false },
      payout_amount: { type: Sequelize.DECIMAL(12, 2), allowNull: true },
      created_at: { type: Sequelize.DATE, allowNull: false, defaultValue: Sequelize.NOW },
      updated_at: { type: Sequelize.DATE, allowNull: false, defaultValue: Sequelize.NOW },
    });
    await queryInterface.addIndex('game_selections', ['game_id']);
    await queryInterface.addIndex('game_selections', ['user_id']);
    await queryInterface.addIndex('game_selections', ['game_id', 'number']);
  },
  down: async (queryInterface) => {
    await queryInterface.dropTable('game_selections');
  },
};
