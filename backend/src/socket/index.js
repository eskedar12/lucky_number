const { Server } = require('socket.io');
const env = require('../config/env');
const { initSocket } = require('./game.socket');

function attachSocket(httpServer) {
  const io = new Server(httpServer, {
    cors: {
      origin: env.clientUrl,
      methods: ['GET', 'POST'],
    },
  });

  initSocket(io);
  return io;
}

module.exports = { attachSocket };
