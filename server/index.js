import { mkdirSync } from 'node:fs';
import { dirname } from 'node:path';
import { createApp } from './app.js';
import { openStore } from './store.js';

const env = process.env;
const file = env.DB_FILE || 'data/arbalma.db';
mkdirSync(dirname(file), { recursive: true });
const store = openStore(file);
const server = createApp({
  store,
  allowedOrigin: env.ALLOWED_ORIGIN || 'http://localhost:8123',
  statsToken: env.STATS_TOKEN,
});
const port = Number(env.PORT) || 8787;
const host = env.HOST || '127.0.0.1';
server.listen(port, host, () => console.log(`Arbalma API: http://${host}:${port}`));

for (const signal of ['SIGINT', 'SIGTERM']) {
  process.on(signal, () => {
    server.close(() => { store.close(); process.exit(0); });
    server.closeIdleConnections();
  });
}
