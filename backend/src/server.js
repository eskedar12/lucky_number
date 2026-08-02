const express = require('express');
const cors = require('cors');
const helmet = require('helmet');
const http = require('http');

const env = require('./config/env');
const { testConnection, sequelize } = require('./config/database');
const routes = require('./routes');
const { errorMiddleware, notFoundMiddleware } = require('./middleware/error.middleware');
const { attachSocket } = require('./socket');
const { startGameEngine } = require('./services/gameEngine.service');
const logger = require('./utils/logger');

require('./models'); // ensures all associations are registered before sync/use

const app = express();

app.use(helmet());
app.use(cors({ origin: env.clientUrl, credentials: true }));
app.use(express.json());

app.get('/health', (req, res) => res.json({ status: 'ok', env: env.nodeEnv }));

app.use('/api', routes);

app.use(notFoundMiddleware);
app.use(errorMiddleware);

const httpServer = http.createServer(app);
attachSocket(httpServer);

async function start() {
  await testConnection();

  // In production, prefer running migrations explicitly via
  // `npx sequelize-cli db:migrate` instead of sync(). This is a dev convenience only.
  if (env.nodeEnv === 'development') {
    await sequelize.sync();
    logger.info('models synced (development mode)');
  }

  startGameEngine();

  httpServer.listen(env.port, () => {
    logger.info(`server listening on port ${env.port}`, { env: env.nodeEnv });
  });
}

start().catch((err) => {
  logger.error('failed to start server', { error: err.message, stack: err.stack });
  process.exit(1);
});

module.exports = app;
