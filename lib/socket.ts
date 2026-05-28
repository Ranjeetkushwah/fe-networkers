import { io, Socket } from 'socket.io-client';
import { safeStorage } from '@/utils/storage';

const SOCKET_URL = process.env.NEXT_PUBLIC_WS_URL || 'http://localhost:3001';

let socketInstance: Socket | null = null;

/**
 * Initializes and returns the Socket.IO client connection.
 * Guarantees a single connection instance across client-side page transitions.
 */
export const getSocket = (): Socket | null => {
  if (typeof window === 'undefined') return null;

  if (socketInstance?.connected) {
    return socketInstance;
  }

  const token = safeStorage.getItem('token');
  if (!token) {
    console.warn('Socket connection requested but no auth token found in storage.');
    return null;
  }

  // Create the socket instance with appropriate JWT handshake parameters
  socketInstance = io(SOCKET_URL, {
    autoConnect: true,
    reconnection: true,
    reconnectionAttempts: 5,
    reconnectionDelay: 1000,
    auth: {
      token,
    },
    // Also attach token via query parameter or headers for server compatibility
    query: {
      token,
    },
    extraHeaders: {
      Authorization: `Bearer ${token}`,
    },
  });

  // Attach standard debug listeners
  socketInstance.on('connect', () => {
    console.log('⚡ Realtime Chat WebSocket established successfully with B2B server.', socketInstance?.id);
  });

  socketInstance.on('disconnect', (reason) => {
    console.log('🔌 Chat WebSocket disconnected:', reason);
  });

  socketInstance.on('connect_error', (error) => {
    console.error('❌ Chat WebSocket connection handshake error:', error.message);
  });

  return socketInstance;
};

/**
 * Cleanly disconnects the current Socket.IO connection.
 * Recommended during logout operations.
 */
export const disconnectSocket = (): void => {
  if (socketInstance) {
    socketInstance.disconnect();
    socketInstance = null;
    console.log('🔒 Chat WebSocket connection closed.');
  }
};
