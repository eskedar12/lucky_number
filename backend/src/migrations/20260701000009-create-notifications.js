'use strict';

module.exports = {
  up: async (queryInterface, Sequelize) => {
    await queryInterface.createTable('notifications', {
      id: { type: Sequelize.UUID, defaultValue: Sequelize.UUIDV4, primaryKey: true },
      user_id: {
        type: Sequelize.UUID,
        allowNull: false,
        references: { model: 'users', key: 'id' },
        onDelete: 'CASCADE',
      },
      title: { type: Sequelize.STRING(128), allowNull: false },
      body: { type: Sequelize.STRING(512), allowNull: false },
      type: {
        type: Sequelize.ENUM('GAME_RESULT', 'DEPOSIT', 'WITHDRAWAL', 'ANNOUNCEMENT', 'REFERRAL'),
        allowNull: false,
      },
      read_at: { type: Sequelize.DATE, allowNull: true },
      created_at: { type: Sequelize.DATE, allowNull: false, defaultValue: Sequelize.NOW },
      updated_at: { type: Sequelize.DATE, allowNull: false, defaultValue: Sequelize.NOW },
    });
    await queryInterface.addIndex('notifications', ['user_id', 'read_at']);
  },
  down: async (queryInterface) => {
    await queryInterface.dropTable('notifications');
  },
};
