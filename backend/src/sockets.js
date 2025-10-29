import { Server } from 'socket.io';

export function initSockets(httpServer) {
  const io = new Server(httpServer, {
    cors: {
      origin: '*',
    },
  });

  io.on('connection', (socket) => {
    socket.on('ride:join', (rideId) => {
      socket.join(`ride:${rideId}`);
    });

    socket.on('ride:leave', (rideId) => {
      socket.leave(`ride:${rideId}`);
    });
  });

  return io;
}
