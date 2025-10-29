import { createServer } from 'node:http';

import { app } from './app.js';
import { initSockets } from './sockets.js';
import { loadEnv } from './config/env.js';

const env = loadEnv();
const server = createServer(app);

initSockets(server);

const port = env.PORT ?? 5000;

server.listen(port, () => {
  // eslint-disable-next-line no-console
  console.log(`🚕 Saffar Taxi API ready on port ${port}`);
});
