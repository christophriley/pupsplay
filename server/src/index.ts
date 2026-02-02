import app from './app';
import { env } from './config/env';
import { testDatabaseConnection } from './config/database';

const PORT = parseInt(env.PORT, 10);

// Initialize server
async function startServer() {
  try {
    // Test database connection
    await testDatabaseConnection();

    // Start the server
    console.log(`🚀 Server starting on port ${PORT}...`);

    const server = Bun.serve({
      port: PORT,
      fetch: app.fetch,
    });

    console.log(`✅ Server running at http://localhost:${server.port}`);
    console.log(`📝 Environment: ${env.NODE_ENV}`);
  } catch (error) {
    console.error('Failed to start server:', error);
    process.exit(1);
  }
}

startServer();
