// src/config/env.ts
import 'dotenv/config'; // Omit this line if using Node's --env-file flag

function getEnvVar(key: string, defaultValue?: string): string {
  const value = process.env[key] ?? defaultValue;
  if (value === undefined) {
    throw new Error(`Missing required environment variable: ${key}`);
  }
  return value;
}

export const envConfig = {
  // PORT: Number(getEnvVar('PORT', '3000')),
  // NODE_ENV: getEnvVar('NODE_ENV', 'development'),
  // DATABASE_URL: getEnvVar('DATABASE_URL'), // Throws error on startup if missing
  oauth: {
    google: {
      clientID: getEnvVar('GOOGLE_CLIENT_ID'),
      clientSecret: getEnvVar('GOOGLE_CLIENT_SECRET'),
    },
  },
};
