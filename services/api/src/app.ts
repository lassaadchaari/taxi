import express from 'express';
import cors from 'cors';
import { createServer } from 'http';
import { WebSocketServer } from 'ws';
import { env } from './config/env.js';
import { router } from './routes/index.js';
import { errorHandler } from './middleware/errorHandler.js';

export function buildServer() {
  const app = express();
  app.use(cors());
  app.use(express.json());
  app.use('/api', router);
  app.use(errorHandler);

  const server = createServer(app);
  const wss = new WebSocketServer({ server, path: '/ws/driver-location' });

  wss.on('connection', (socket) => {
    socket.send(JSON.stringify({ type: 'welcome', message: 'Driver location stream established' }));
  });

  server.listen(env.port, () => {
    console.log(`API listening on http://localhost:${env.port}`);
  });

  return { app, server, wss };
}
