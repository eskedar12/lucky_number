'use strict';

module.exports = {
  async up(queryInterface, Sequelize) {
    await queryInterface.addColumn('users', 'verification_status', {
      type: Sequelize.ENUM('UNVERIFIED', 'PENDING', 'VERIFIED', 'REJECTED'),
      allowNull: false,
      defaultValue: 'UNVERIFIED',
    });
  },

  async down(queryInterface) {
    await queryInterface.removeColumn('users', 'verification_status');
    await queryInterface.sequelize.query("DROP TYPE IF EXISTS \"enum_users_verification_status\";");
  },
};
