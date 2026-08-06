const jwt = require('jsonwebtoken');
const env = require('../config/env');
const logger = require('../utils/logger');

let ioInstance = null;

function initSocket(io) {
  ioInstance = io;

  io.use((socket, next) => {
    const token = socket.handshake.auth?.token;
    if (!token) return next(); // allow anonymous connect; gate actions per-event if needed

    try {
      const payload = jwt.verify(token, env.jwt.secret);
      socket.userId = payload.sub;
    } catch {
      // invalid token — proceed unauthenticated rather than hard-disconnect,
      // since Socket.IO reconnects frequently on mobile networks
    }
    next();
  });

  io.on('connection', (socket) => {
    logger.info('socket connected', { socketId: socket.id, userId: socket.userId });

    socket.on('JOIN_ROOM', ({ gameId }) => {
      if (!gameId) return;
      socket.join(`game:${gameId}`);
    });

    socket.on('LEAVE_ROOM', ({ gameId }) => {
      if (!gameId) return;
      socket.leave(`game:${gameId}`);
    });

    socket.on('disconnect', () => {
      logger.info('socket disconnected', { socketId: socket.id });
    });
  });
}

// --- Event emitters used by controllers/services (Section 12) ---

function emitGameCreated(game) {
  ioInstance?.emit('GAME_CREATED', {
    id: game.id,
    roomCode: game.room_code,
    entryFee: game.entry_fee,
    startTime: game.start_time,
  });
}

function emitPlayerJoined(gameId, playerCount) {
  ioInstance?.to(`game:${gameId}`).emit('PLAYER_JOINED', { playerCount });
}

function emitCardSelected(gameId, payload) {
  ioInstance?.to(`game:${gameId}`).emit('CARD_SELECTED', payload);
}

function emitCountdownUpdated(gameId, secondsLeft) {
  ioInstance?.to(`game:${gameId}`).emit('COUNTDOWN_UPDATED', { secondsLeft });
}

function emitGameStarted(gameId) {
  ioInstance?.to(`game:${gameId}`).emit('GAME_STARTED', {});
}

function emitShuffleStarted(gameId) {
  ioInstance?.to(`game:${gameId}`).emit('SHUFFLE_STARTED', {});
}

function emitWinnerSelected(gameId, payload) {
  ioInstance?.to(`game:${gameId}`).emit('WINNER_SELECTED', payload);
}

function emitPrizeDistributed(gameId, payload) {
  ioInstance?.to(`game:${gameId}`).emit('PRIZE_DISTRIBUTED', payload);
}

function emitGameCancelled(gameId, payload) {
  ioInstance?.to(`game:${gameId}`).emit('GAME_CANCELLED', payload);
}

module.exports = {
  initSocket,
  emitGameCreated,
  emitPlayerJoined,
  emitCardSelected,
  emitCountdownUpdated,
  emitGameStarted,
  emitShuffleStarted,
  emitWinnerSelected,
  emitPrizeDistributed,
  emitGameCancelled,
};
