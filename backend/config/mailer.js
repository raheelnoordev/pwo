import '../loadEnv.js';
import nodemailer from 'nodemailer';
import pool from './db.js';
import { stripHtml } from './emailLayout.js';

/** Strip accidental quotes copied into .env password values */
function normalizeSmtpPass(pass) {
  if (!pass) return '';
  const trimmed = pass.trim();
  if (
    (trimmed.startsWith('"') && trimmed.endsWith('"')) ||
    (trimmed.startsWith("'") && trimmed.endsWith("'"))
  ) {
    return trimmed.slice(1, -1);
  }
  return trimmed;
}

function getSmtpPass() {
  return normalizeSmtpPass(process.env.SMTP_PASS || '');
}

function createSmtpTransporter() {
  const port = parseInt(process.env.SMTP_PORT || '465', 10);
  const secure = process.env.SMTP_SECURE === 'true' || port === 465;

  return nodemailer.createTransport({
    host: process.env.SMTP_HOST || 'mail.pwopak.org',
    port,
    secure,
    auth: {
      user: process.env.SMTP_USER || '',
      pass: getSmtpPass(),
    },
    tls: {
      rejectUnauthorized: false,
      minVersion: 'TLSv1.2',
    },
    connectionTimeout: 20000,
    greetingTimeout: 20000,
    socketTimeout: 20000,
  });
}

/** cPanel servers often allow sendmail without SMTP auth when app runs on same host */
function createSendmailTransporter() {
  return nodemailer.createTransport({
    sendmail: true,
    newline: 'unix',
    path: process.env.SENDMAIL_PATH || '/usr/sbin/sendmail',
  });
}

function isSmtpConfigured() {
  const pass = getSmtpPass();
  return Boolean(process.env.SMTP_USER && pass && pass !== 'mockPassword');
}

function useSendmail() {
  return process.env.SMTP_TRANSPORT === 'sendmail' || process.env.SMTP_USE_SENDMAIL === 'true';
}

async function deliverMail(mailOptions) {
  const errors = [];

  // Option 1: cPanel sendmail (no password needed on same server)
  if (useSendmail()) {
    try {
      const transporter = createSendmailTransporter();
      await transporter.sendMail(mailOptions);
      return { transport: 'sendmail' };
    } catch (err) {
      errors.push(`sendmail: ${err.message}`);
    }
  }

  // Option 2: SMTP with login
  if (isSmtpConfigured()) {
    try {
      const transporter = createSmtpTransporter();
      await transporter.sendMail(mailOptions);
      return { transport: 'smtp' };
    } catch (err) {
      errors.push(`smtp: ${err.message}`);
    }
  }

  if (!isSmtpConfigured() && !useSendmail()) {
    return { error: 'SMTP not configured. Set SMTP_PASS or SMTP_USE_SENDMAIL=true in backend/.env' };
  }

  return { error: errors.join(' | ') || 'No mail transport available' };
}

/**
 * Sends a raw HTML email and logs it to EmailLogs.
 */
export async function sendEmail({ to, subject, html }) {
  let status = 'Sent';
  let errorMessage = null;
  let transport = null;

  if (!to || !subject || !html) {
    status = 'Failed';
    errorMessage = 'Missing to, subject, or html body';
  } else {
    const mailOptions = {
      from: `"People Welfare Organization" <${process.env.SMTP_USER || 'info@pwopak.org'}>`,
      to,
      subject,
      html,
      text: stripHtml(html),
      replyTo: process.env.SMTP_USER || 'info@pwopak.org',
    };

    const result = await deliverMail(mailOptions);

    if (result.error) {
      console.error('[SMTP] Send failed:', result.error);
      status = 'Failed';
      errorMessage = result.error;
    } else {
      transport = result.transport;
      console.log(`[SMTP] Sent via ${transport} to ${to}: ${subject}`);
    }
  }

  try {
    await pool.query(
      'INSERT INTO EmailLogs (ToEmail, Subject, Body, Status, ErrorMessage) VALUES (?, ?, ?, ?, ?)',
      [to, subject, html, status, errorMessage]
    );
  } catch (dbErr) {
    console.error('Failed to log email to EmailLogs table:', dbErr.message);
  }

  return { success: status === 'Sent', status, errorMessage, transport };
}

/**
 * Sends a template-based email by reading from EmailTemplates table,
 * replacing {{Variable}} placeholders, and sending.
 */
export async function sendTemplatedEmail(toEmail, templateName, variables = {}, fallbackSubject = '', fallbackBody = '') {
  let subject = fallbackSubject;
  let body = fallbackBody;

  try {
    const [rows] = await pool.query(
      'SELECT Subject, Body FROM EmailTemplates WHERE TemplateName = ? AND IsActive = 1 LIMIT 1',
      [templateName]
    );

    if (rows?.length > 0) {
      subject = rows[0].Subject || fallbackSubject;
      body = rows[0].Body || fallbackBody;
    }
  } catch (err) {
    console.error(`Error loading email template "${templateName}":`, err.message);
  }

  Object.keys(variables).forEach((key) => {
    const regex = new RegExp(`{{\\s*${key}\\s*}}`, 'g');
    const value = variables[key] !== undefined && variables[key] !== null ? variables[key] : '';
    subject = subject.replace(regex, value);
    body = body.replace(regex, value);
  });

  if (!subject || !body) {
    console.error(`[SMTP] Template "${templateName}" has empty subject/body for ${toEmail}`);
  }

  return sendEmail({ to: toEmail, subject, html: body });
}

/**
 * Send a pre-built branded HTML email (bypasses DB templates).
 */
export async function sendBrandedEmail({ to, subject, html }) {
  return sendEmail({ to, subject, html });
}

/**
 * Verify mail transport — used by health check and test script.
 */
export async function verifySmtpConnection() {
  const details = {
    smtpConfigured: isSmtpConfigured(),
    sendmailEnabled: useSendmail(),
    smtpHost: process.env.SMTP_HOST || 'mail.pwopak.org',
    smtpUser: process.env.SMTP_USER || '',
    smtpPort: process.env.SMTP_PORT || '465',
  };

  if (!isSmtpConfigured() && !useSendmail()) {
    return { ok: false, message: 'Mail not configured. Set SMTP_PASS or SMTP_USE_SENDMAIL=true', details };
  }

  const testTo = process.env.ADMIN_EMAIL || process.env.SMTP_USER || 'info@pwopak.org';
  const result = await sendEmail({
    to: testTo,
    subject: `[PWO] SMTP health check ${new Date().toISOString()}`,
    html: '<p>PWO mail health check — if you see this, outbound email is working.</p>',
  });

  return {
    ok: result.success,
    message: result.success ? `Mail sent via ${result.transport}` : result.errorMessage,
    details: { ...details, transport: result.transport, status: result.status },
  };
}
