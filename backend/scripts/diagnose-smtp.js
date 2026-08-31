import dotenv from 'dotenv';
import nodemailer from 'nodemailer';

dotenv.config();

function normalizePass(pass) {
  if (!pass) return '';
  if ((pass.startsWith('"') && pass.endsWith('"')) || (pass.startsWith("'") && pass.endsWith("'"))) {
    return pass.slice(1, -1);
  }
  return pass;
}

const pass = normalizePass(process.env.SMTP_PASS || '');
console.log('Password length:', pass.length);

const hosts = ['mail.pwopak.org', 'pwopak.org', 'localhost'];
const users = ['info@pwopak.org', 'info'];

for (const host of hosts) {
  for (const user of users) {
    const t = nodemailer.createTransport({
      host,
      port: 465,
      secure: true,
      auth: { user, pass },
      tls: { rejectUnauthorized: false },
      connectionTimeout: 8000,
    });
    try {
      await t.verify();
      console.log(`OK  host=${host} user=${user}`);
    } catch (e) {
      console.log(`FAIL host=${host} user=${user} -> ${e.message}`);
    }
  }
}
