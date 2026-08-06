'use strict';

module.exports = {
  async up(queryInterface, Sequelize) {
    await queryInterface.createTable('announcements', {
      id: {
        type: Sequelize.UUID,
        defaultValue: Sequelize.UUIDV4,
        primaryKey: true,
      },
      title: { type: Sequelize.STRING(128), allowNull: false },
      body: { type: Sequelize.STRING(1024), allowNull: false },
      type: {
        type: Sequelize.ENUM('BANNER', 'ANNOUNCEMENT'),
        allowNull: false,
        defaultValue: 'ANNOUNCEMENT',
      },
      is_active: { type: Sequelize.BOOLEAN, allowNull: false, defaultValue: true },
      starts_at: { type: Sequelize.DATE, allowNull: true },
      ends_at: { type: Sequelize.DATE, allowNull: true },
      created_at: { type: Sequelize.DATE, allowNull: false, defaultValue: Sequelize.literal('CURRENT_TIMESTAMP') },
      updated_at: { type: Sequelize.DATE, allowNull: false, defaultValue: Sequelize.literal('CURRENT_TIMESTAMP') },
    });
  },

  async down(queryInterface) {
    await queryInterface.dropTable('announcements');
    await queryInterface.sequelize.query("DROP TYPE IF EXISTS \"enum_announcements_type\";");
  },
};
