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
    // Admin/support sessions are a desktop work session, not a mobile app
    // session — 15m was causing staff to get logged out mid-task (e.g.
    // filling out a form, hitting a validation error, fixing it, retrying).
    adminExpiresIn: required('ADMIN_JWT_EXPIRES_IN', '8h'),
  },

  // CORS needs to allow both the Mini App and the Admin Panel, which run on
  // different ports/origins in development. CLIENT_URL stays as the primary
  // value (used e.g. for links in emails/notifications later); CLIENT_URLS is
  // an optional comma-separated list of every origin allowed to call the API.
  clientUrl: required('CLIENT_URL', 'http://localhost:5173'),
  clientUrls: required('CLIENT_URLS', 'http://localhost:5173,http://localhost:5174')
    .split(',')
    .map((s) => s.trim())
    .filter(Boolean),
  apiBaseUrl: required('API_BASE_URL', 'http://localhost:5000/api'),

  telegramBotToken: required('TELEGRAM_BOT_TOKEN', ''),
  socketUrl: required('SOCKET_URL', 'http://localhost:5000'),
};
