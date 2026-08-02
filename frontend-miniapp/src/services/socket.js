import { io } from 'socket.io-client';

let socket = null;

export function connectSocket() {
  if (socket?.connected) return socket;

  const token = localStorage.getItem('lns_token');
  socket = io(import.meta.env.VITE_SOCKET_URL || 'http://localhost:5000', {
    auth: { token },
    transports: ['websocket'],
    autoConnect: true,
  });

  return socket;
}

export function getSocket() {
  return socket;
}

export function joinRoom(gameId) {
  socket?.emit('JOIN_ROOM', { gameId });
}

export function leaveRoom(gameId) {
  socket?.emit('LEAVE_ROOM', { gameId });
}

export function disconnectSocket() {
  socket?.disconnect();
  socket = null;
}
