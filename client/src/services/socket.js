import { io } from 'socket.io-client';
let socket = null;
export function connectSocket(token) {
  if (socket) socket.disconnect();
  socket = io(import.meta.env.VITE_SOCKET_URL || 'http://localhost:5000', {
    auth: { token }, withCredentials: true,
  });
  return socket;
}
export function getSocket() { return socket; }
