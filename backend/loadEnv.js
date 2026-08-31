import dotenv from 'dotenv';
import path from 'path';
import { fileURLToPath } from 'url';
import fs from 'fs';

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const envPath = path.join(__dirname, '.env');

if (fs.existsSync(envPath)) {
  dotenv.config({ path: envPath });
  console.log('[ENV] Loaded:', envPath);
} else {
  dotenv.config();
  console.warn('[ENV] .env file not found at', envPath, '— using process environment only');
}
