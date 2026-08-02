'use strict';
const bcrypt = require('bcryptjs');
const crypto = require('crypto');

module.exports = {
  up: async (queryInterface) => {
    const passwordHash = await bcrypt.hash('ChangeMe123!', 10);

    await queryInterface.bulkInsert('admin_users', [
      {
        id: crypto.randomUUID(),
        email: 'admin@luckynumbershuffle.local',
        password_hash: passwordHash,
        full_name: 'Default Administrator',
        role: 'ADMINISTRATOR',
        status: 'ACTIVE',
        created_at: new Date(),
        updated_at: new Date(),
      },
    ]);
  },
  down: async (queryInterface) => {
    await queryInterface.bulkDelete('admin_users', {
      email: 'admin@luckynumbershuffle.local',
    });
  },
};
