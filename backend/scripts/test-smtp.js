/**
 * Test outbound email:
 *   cd backend && node scripts/test-smtp.js you@email.com
 */
import dotenv from 'dotenv';
import { verifySmtpConnection } from '../config/mailer.js';

dotenv.config();

const testTo = process.argv[2] || process.env.ADMIN_EMAIL || 'info@pwopak.org';

console.log('--- PWO Email Test ---');
console.log('SMTP_HOST:', process.env.SMTP_HOST);
console.log('SMTP_USER:', process.env.SMTP_USER);
console.log('SMTP_USE_SENDMAIL:', process.env.SMTP_USE_SENDMAIL);
console.log('Password set:', Boolean(process.env.SMTP_PASS && process.env.SMTP_PASS !== 'mockPassword'));
console.log('Test recipient:', testTo);
console.log('');

const result = await verifySmtpConnection();
console.log('Result:', result.ok ? 'SUCCESS' : 'FAILED');
console.log('Message:', result.message);
if (result.details) console.log('Details:', result.details);

if (!result.ok) {
  console.log('\n--- How to fix on cPanel ---');
  console.log('1. Add SMTP_USE_SENDMAIL=true to backend/.env');
  console.log('2. OR reset info@pwopak.org password in Email Accounts');
  console.log('3. Restart Node.js app in cPanel');
  process.exit(1);
}

process.exit(0);
