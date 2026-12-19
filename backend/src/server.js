const app = require('./app');
const environment = require('./config/environment');
const { closeDatabase } = require('./config/database');

const server = app.listen(environment.port, () => {
  console.log(
    `Server running in ${environment.nodeEnv} mode on port ${environment.port}`,
  );
});

async function shutdown(signal) {
  console.log(`${signal} received. Shutting down gracefully...`);
  server.close(async () => {
    try {
      await closeDatabase();
    } catch (error) {
      console.error('Error closing Oracle database pool:', error);
    }
    process.exit(0);
  });
}

process.on('SIGINT', () => shutdown('SIGINT'));
process.on('SIGTERM', () => shutdown('SIGTERM'));
