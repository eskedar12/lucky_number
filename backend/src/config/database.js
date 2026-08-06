const { Sequelize } = require('sequelize');
const env = require('./env');

// The game engine polls the DB once a second (see gameEngine.service.js), so
// Sequelize's raw-SQL query logger was flooding the terminal with two SELECTs
// every tick. Off by default; set DB_LOGGING=true in .env to turn it back on
// for debugging a specific query.
const sequelize = new Sequelize(env.db.name, env.db.user, env.db.password, {
  host: env.db.host,
  port: env.db.port,
  dialect: 'mysql',
  logging: process.env.DB_LOGGING === 'true' ? console.log : false,
  define: {
    underscored: true,
    timestamps: true,
  },
  pool: {
    max: 10,
    min: 0,
    acquire: 30000,
    idle: 10000,
  },
});

async function testConnection() {
  try {
    await sequelize.authenticate();
    console.log('✅ Database connection established.');
  } catch (err) {
    console.error('❌ Unable to connect to the database:', err.message);
    process.exit(1);
  }
}

module.exports = { sequelize, testConnection };
