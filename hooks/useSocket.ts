'use client';

import { useEffect, useState } from 'react';
import { Socket } from 'socket.io-client';
import { getSocket } from '@/lib/socket';

export interface UseSocketReturn {
  socket: Socket | null;
  isConnected: boolean;
  sendMessage: (receiverId: string, content: string) => void;
}

export function useSocket(
  onMessageReceived?: (message: {
    id: string;
    senderId: string;
    senderName: string;
    content: string;
    createdAt: string;
  }) => void,
  onMessageSent?: (message: {
    id: string;
    receiverId: string;
    content: string;
    createdAt: string;
  }) => void
): UseSocketReturn {
  const [socket, setSocket] = useState<Socket | null>(null);
  const [isConnected, setIsConnected] = useState(false);

  useEffect(() => {
    // Client-side initialization
    const socketInstance = getSocket();
    if (!socketInstance) return;

    setSocket(socketInstance);
    setIsConnected(socketInstance.connected);

    const handleConnect = () => setIsConnected(true);
    const handleDisconnect = () => setIsConnected(false);

    // Register status event listeners
    socketInstance.on('connect', handleConnect);
    socketInstance.on('disconnect', handleDisconnect);

    // Register business logic listeners
    if (onMessageReceived) {
      socketInstance.on('message_received', onMessageReceived);
    }
    if (onMessageSent) {
      socketInstance.on('message_sent', onMessageSent);
    }

    // Clean up event listeners on component unmount
    return () => {
      socketInstance.off('connect', handleConnect);
      socketInstance.off('disconnect', handleDisconnect);
      if (onMessageReceived) {
        socketInstance.off('message_received', onMessageReceived);
      }
      if (onMessageSent) {
        socketInstance.off('message_sent', onMessageSent);
      }
    };
  }, [onMessageReceived, onMessageSent]);

  /**
   * Helper to send real-time private messages
   */
  const sendMessage = (receiverId: string, content: string) => {
    const socketInstance = socket || getSocket();
    if (socketInstance?.connected) {
      socketInstance.emit('send_message', { receiverId, content });
    } else {
      console.warn('Cannot emit message: Real-time Socket.IO is not connected.');
    }
  };

  return {
    socket,
    isConnected,
    sendMessage,
  };
}

export default useSocket;
