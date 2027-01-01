// Root production entry shim — delegates to server/src/index.js.
import path from 'path';
import { fileURLToPath } from 'url';
import { createApp, startBackgroundJobs, startServer } from './server/src/index.js';

export { createApp, startBackgroundJobs, startServer };

const samePath = (a, b) => (process.platform === 'win32' ? a.toLowerCase() === b.toLowerCase() : a === b);
const isMain = process.argv[1] && samePath(path.resolve(process.argv[1]), fileURLToPath(import.meta.url));
if (isMain) {
  await startServer();
}
