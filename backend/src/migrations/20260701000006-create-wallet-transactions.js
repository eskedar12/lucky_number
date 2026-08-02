'use strict';

module.exports = {
  up: async (queryInterface, Sequelize) => {
    await queryInterface.createTable('wallet_transactions', {
      id: { type: Sequelize.UUID, defaultValue: Sequelize.UUIDV4, primaryKey: true },
      user_id: {
        type: Sequelize.UUID,
        allowNull: false,
        references: { model: 'users', key: 'id' },
        onDelete: 'CASCADE',
      },
      type: {
        type: Sequelize.ENUM('DEPOSIT', 'WITHDRAW', 'ENTRY_FEE', 'WINNING', 'BONUS', 'REFUND'),
        allowNull: false,
      },
      amount: { type: Sequelize.DECIMAL(14, 2), allowNull: false },
      reference: { type: Sequelize.STRING(128), allowNull: true },
      status: {
        type: Sequelize.ENUM('PENDING', 'COMPLETED', 'FAILED'),
        allowNull: false,
        defaultValue: 'COMPLETED',
      },
      created_at: { type: Sequelize.DATE, allowNull: false, defaultValue: Sequelize.NOW },
      updated_at: { type: Sequelize.DATE, allowNull: false, defaultValue: Sequelize.NOW },
    });
    await queryInterface.addIndex('wallet_transactions', ['user_id']);
    await queryInterface.addIndex('wallet_transactions', ['user_id', 'created_at']);
  },
  down: async (queryInterface) => {
    await queryInterface.dropTable('wallet_transactions');
  },
};
