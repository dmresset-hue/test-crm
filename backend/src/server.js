const app = require('./app');
const env = require('./config/env');
const db = require('./config/database');

async function bootstrap() {
  await db.query('SELECT 1');
  app.listen(env.port, () => {
    console.log(`Backend API listening on port ${env.port}`);
  });
}

bootstrap().catch((error) => {
  console.error('Failed to start backend', error);
  process.exit(1);
});
