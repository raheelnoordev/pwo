import nodemailer from 'nodemailer';
import dotenv from 'dotenv';
import pool from './db.js';

dotenv.config();

// Create transporter
const transporter = nodemailer.createTransport({
  host: process.env.SMTP_HOST || 'mail.pwopak.org',
  port: parseInt(process.env.SMTP_PORT || '465'),
  secure: process.env.SMTP_SECURE === 'true',
  auth: {
    user: process.env.SMTP_USER || '',
    pass: process.env.SMTP_PASS || ''
  }
});

/**
 * Sends a raw HTML email and logs it to EmailLogs.
 */
export async function sendEmail({ to, subject, html }) {
  let status = 'Sent';
  let errorMessage = null;

  try {
    // Only attempt to send if SMTP credentials are provided, otherwise log as "Simulated"
    if (process.env.SMTP_USER && process.env.SMTP_PASS && process.env.SMTP_PASS !== 'mockPassword') {
      await transporter.sendMail({
        from: `"${process.env.SMTP_USER.split('@')[0].toUpperCase()} - PWO" <${process.env.SMTP_USER}>`,
        to,
        subject,
        html
      });
      console.log(`Email successfully sent to: ${to}`);
    } else {
      console.log(`[SMTP SIMULATION] Email to ${to} subject "${subject}" logged successfully.`);
      status = 'Simulated';
    }
  } catch (err) {
    console.error('SMTP Mailer Error:', err);
    status = 'Failed';
    errorMessage = err.message;
  }

  // Log in database
  try {
    await pool.query(
      'INSERT INTO EmailLogs (ToEmail, Subject, Body, Status, ErrorMessage) VALUES (?, ?, ?, ?, ?)',
      [to, subject, html, status, errorMessage]
    );
  } catch (dbErr) {
    console.error('Failed to log email to EmailLogs table:', dbErr.message);
  }

  return { success: status === 'Sent' || status === 'Simulated', status };
}

/**
 * Sends a template-based email by reading from EmailTemplates table,
 * replacing double curly variables (e.g. {{FullName}}), and sending.
 */
export async function sendTemplatedEmail(toEmail, templateName, variables = {}, fallbackSubject = '', fallbackBody = '') {
  let subject = fallbackSubject;
  let body = fallbackBody;

  try {
    const [rows] = await pool.query(
      'SELECT Subject, Body FROM EmailTemplates WHERE TemplateName = ? AND IsActive = 1 LIMIT 1',
      [templateName]
    );

    if (rows && rows.length > 0) {
      subject = rows[0].Subject;
      body = rows[0].Body;
    }
  } catch (err) {
    console.error(`Error loading email template "${templateName}":`, err.message);
  }

  // Replace placeholders: e.g. {{FullName}} -> variables.FullName
  Object.keys(variables).forEach(key => {
    const regex = new RegExp(`{{\\s*${key}\\s*}}`, 'g');
    const value = variables[key] !== undefined && variables[key] !== null ? variables[key] : '';
    subject = subject.replace(regex, value);
    body = body.replace(regex, value);
  });

  return await sendEmail({ to: toEmail, subject, html: body });
}
