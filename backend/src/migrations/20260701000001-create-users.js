'use strict';

module.exports = {
  up: async (queryInterface, Sequelize) => {
    await queryInterface.createTable('users', {
      id: { type: Sequelize.UUID, defaultValue: Sequelize.UUIDV4, primaryKey: true },
      telegram_id: { type: Sequelize.BIGINT, allowNull: false, unique: true },
      username: { type: Sequelize.STRING(64), allowNull: true },
      first_name: { type: Sequelize.STRING(128), allowNull: false },
      photo_url: { type: Sequelize.STRING(512), allowNull: true },
      language: { type: Sequelize.STRING(8), defaultValue: 'en' },
      status: { type: Sequelize.ENUM('ACTIVE', 'SUSPENDED'), defaultValue: 'ACTIVE' },
      referral_code: { type: Sequelize.STRING(16), unique: true, allowNull: true },
      referred_by: { type: Sequelize.UUID, allowNull: true },
      created_at: { type: Sequelize.DATE, allowNull: false, defaultValue: Sequelize.NOW },
      updated_at: { type: Sequelize.DATE, allowNull: false, defaultValue: Sequelize.NOW },
    });
  },
  down: async (queryInterface) => {
    await queryInterface.dropTable('users');
  },
};
