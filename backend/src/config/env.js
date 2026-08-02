require('dotenv').config();

function required(name, fallback) {
  const value = process.env[name] ?? fallback;
  if (value === undefined) {
    throw new Error(`Missing required environment variable: ${name}`);
  }
  return value;
}

module.exports = {
  port: required('PORT', 5000),
  nodeEnv: required('NODE_ENV', 'development'),

  db: {
    host: required('DB_HOST', '127.0.0.1'),
    port: Number(required('DB_PORT', 3306)),
    name: required('DB_NAME', 'lucky_number_shuffle'),
    user: required('DB_USER', 'root'),
    password: required('DB_PASSWORD', ''),
  },

  jwt: {
    secret: required('JWT_SECRET', 'dev-secret-change-me'),
    expiresIn: required('JWT_EXPIRES_IN', '15m'),
  },

  clientUrl: required('CLIENT_URL', 'http://localhost:5173'),
  apiBaseUrl: required('API_BASE_URL', 'http://localhost:5000/api'),

  telegramBotToken: required('TELEGRAM_BOT_TOKEN', ''),
  socketUrl: required('SOCKET_URL', 'http://localhost:5000'),
};
