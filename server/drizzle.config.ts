import type { Config } from 'drizzle-kit';

export default {
  schema: './src/db/schema/index.ts',
  out: './src/db/migrations',
  driver: 'pg',
  dbCredentials: {
    connectionString: process.env.DATABASE_URL || 'postgresql://pupsplay_user:secure_password@localhost:5432/pupsplay',
  },
  verbose: true,
  strict: true,
} satisfies Config;
