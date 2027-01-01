// HTTP server startup entrypoint for the VISHREA STUDIO modular monolith.
import path from 'path';
import { fileURLToPath } from 'url';
import { assertNotProductionTarget, config } from './config/index.js';
import { adminAllowlist } from './middleware/index.js';
import { log } from './core/logging/index.js';
import { createApp, startBackgroundJobs } from './app.js';

export { createApp, startBackgroundJobs };

export async function startServer() {
  assertNotProductionTarget('Server start', { script: false });
  const app = await createApp();
  const server = app.listen(config.port, () => {
    log.info('server.started', {
      port: config.port,
      mode: config.isProd ? 'production' : 'development',
      razorpay: config.razorpay.configured,
      membership_plan: Boolean(config.razorpay.membershipPlanId),
      email: Boolean(config.email.resendApiKey),
      origins: config.allowedOrigins,
    });
    if (config.isProd && !config.email.resendApiKey) {
      log.warn('server.email_unconfigured', { effect: 'sign-in codes and dispatch emails cannot be sent' });
    }
    if (config.isProd && !adminAllowlist()) {
      log.warn('server.admin_allowlist_unset', {
        effect: 'every account with an admin role in the database has admin access; set ADMIN_ALLOWED_EMAILS to the owner-approved list',
      });
    }
  });
  startBackgroundJobs();
  const shutdown = (signal) => {
    log.info('server.shutdown', { signal });
    server.close(() => process.exit(0));
    setTimeout(() => process.exit(1), 10_000).unref();
  };
  process.on('SIGTERM', shutdown);
  process.on('SIGINT', shutdown);
  process.on('unhandledRejection', (err) => log.error('process.unhandled_rejection', { message: err?.message }));
  return server;
}

const samePath = (a, b) => (process.platform === 'win32' ? a.toLowerCase() === b.toLowerCase() : a === b);
const isMain = process.argv[1] && samePath(path.resolve(process.argv[1]), fileURLToPath(import.meta.url));
if (isMain) {
  await startServer();
}
