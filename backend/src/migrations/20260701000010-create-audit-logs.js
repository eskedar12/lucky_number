'use strict';

module.exports = {
  up: async (queryInterface, Sequelize) => {
    await queryInterface.createTable('audit_logs', {
      id: { type: Sequelize.UUID, defaultValue: Sequelize.UUIDV4, primaryKey: true },
      actor_id: {
        type: Sequelize.UUID,
        allowNull: false,
        references: { model: 'admin_users', key: 'id' },
        onDelete: 'CASCADE',
      },
      action: { type: Sequelize.STRING(128), allowNull: false },
      target_type: { type: Sequelize.STRING(64), allowNull: true },
      target_id: { type: Sequelize.STRING(64), allowNull: true },
      metadata: { type: Sequelize.JSON, allowNull: true },
      created_at: { type: Sequelize.DATE, allowNull: false, defaultValue: Sequelize.NOW },
    });
  },
  down: async (queryInterface) => {
    await queryInterface.dropTable('audit_logs');
  },
};
