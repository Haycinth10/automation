import dotenv from 'dotenv';
import path from 'node:path';

dotenv.config({ path: path.resolve(process.cwd(), '.env') });

function required(name: string): string {
  const value = process.env[name];
  if (!value || value.trim() === '') {
    throw new Error(`Missing required environment variable ${name}. Copy .env.example to .env and fill it in locally.`);
  }
  return value.trim();
}

export const env = {
  baseUrl: required('BASE_URL'),
  testEmail: required('TEST_EMAIL'),
  testPassword: required('TEST_PASSWORD'),
} as const;