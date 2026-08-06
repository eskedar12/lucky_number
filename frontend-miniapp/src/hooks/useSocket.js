import { useEffect, useRef } from 'react';
import { connectSocket, joinRoom, leaveRoom } from '../services/socket';

// Subscribes to a fixed set of game events for a given room while the
// component is mounted, and cleans up listeners + room membership on unmount.
export function useSocket(gameId, handlers = {}) {
  const handlersRef = useRef(handlers);
  handlersRef.current = handlers;

  useEffect(() => {
    if (!gameId) return;
    const socket = connectSocket();

    const events = [
      'PLAYER_JOINED',
      'CARD_SELECTED',
      'COUNTDOWN_UPDATED',
      'GAME_STARTED',
      'SHUFFLE_STARTED',
      'WINNER_SELECTED',
      'PRIZE_DISTRIBUTED',
      'GAME_CANCELLED',
    ];

    const bound = {};
    events.forEach((evt) => {
      bound[evt] = (payload) => handlersRef.current[evt]?.(payload);
      socket.on(evt, bound[evt]);
    });

    joinRoom(gameId);

    return () => {
      events.forEach((evt) => socket.off(evt, bound[evt]));
      leaveRoom(gameId);
    };
  }, [gameId]);
}

export default useSocket;
