import './loadEnv.js';
import express from 'express';
import cors from 'cors';
import path from 'path';
import { fileURLToPath } from 'url';
import fs from 'fs';

// Routes imports
import authRoutes from './routes/authRoutes.js';
import publicRoutes from './routes/publicRoutes.js';
import adminRoutes from './routes/adminRoutes.js';
import donationRoutes, { paymentRouter } from './routes/donationRoutes.js';

const app = express();
const PORT = process.env.PORT || 5000;

// Resolve directories for ES Modules
const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

// Ensure upload folders exist
const uploadDirs = [
  'uploads/blogs',
  'uploads/gallery',
  'uploads/cv',
  'uploads/employees',
  'uploads/reports',
  'uploads/registrations',
  'uploads/programs',
  'uploads/campaigns'
];
uploadDirs.forEach(dir => {
  const fullPath = path.join(__dirname, dir);
  if (!fs.existsSync(fullPath)) {
    fs.mkdirSync(fullPath, { recursive: true });
  }
});

// Middleware
app.use(cors({
  origin: '*', // Allow all origins for local/development APIs
  methods: ['GET', 'POST', 'PUT', 'DELETE'],
  allowedHeaders: ['Content-Type', 'Authorization']
}));

app.use(express.json());
app.use(express.urlencoded({ extended: true }));

// Serve Static Uploaded Files
app.use('/uploads', express.static(path.join(__dirname, 'uploads')));
app.use('/api/uploads', express.static(path.join(__dirname, 'uploads')));

// Log requests
app.use((req, res, next) => {
  console.log(`[${new Date().toISOString()}] ${req.method} ${req.url}`);
  next();
});

// API Routes
app.use('/api/auth', authRoutes);
app.use('/api/public', publicRoutes);
app.use('/api/admin', adminRoutes);
app.use('/api/donations', donationRoutes);
app.use('/api/payment', paymentRouter);

// Base Welcome Route
app.get('/', (req, res) => {
  res.status(200).json({ success: true, message: 'Welcome to the People Welfare Organization (PWO) API Server.' });
});

// Health Check (includes email config — use this to verify deployment)
app.get('/api/health', (req, res) => {
  const pass = (process.env.SMTP_PASS || '').replace(/^["']|["']$/g, '');
  res.status(200).json({
    success: true,
    message: 'PWO API Server is healthy and running.',
    version: '2.3.0-email-templates',
    email: {
      smtpHost: process.env.SMTP_HOST || 'mail.pwopak.org',
      smtpUser: process.env.SMTP_USER || '',
      passwordSet: Boolean(pass && pass !== 'Rs*;Pbr(HDnCdfTy'),
      sendmailEnabled: process.env.SMTP_USE_SENDMAIL === 'true',
      adminEmail: process.env.ADMIN_EMAIL || '',
      envLoaded: Boolean(process.env.SMTP_USER),
    },
    hint: process.env.SMTP_USE_SENDMAIL !== 'true'
      ? 'Add SMTP_USE_SENDMAIL=true to backend/.env then Deploy'
      : 'Email should use cPanel sendmail. Submit contact form and check Admin → Email Logs',
  });
});

// SMTP diagnostics (alias)
app.get('/api/health/smtp', (req, res) => {
  res.redirect(307, '/api/health');
});

// Catch-all route handler for 404
app.use((req, res) => {
  res.status(404).json({ success: false, message: `Route ${req.method} ${req.url} not found.` });
});

// Global Error Handler
app.use((err, req, res, next) => {
  console.error('Unhandled Server Error:', err);
  res.status(500).json({
    success: false,
    message: 'An unexpected internal server error occurred.',
    error: process.env.NODE_ENV === 'development' ? err.message : undefined
  });
});

// Start Server (skip listen when running under cPanel Passenger)
const isPassenger = Boolean(process.env.PASSENGER_APP_ENV || process.env.PASSENGER_LISTEN_FD);

if (!isPassenger) {
  app.listen(PORT, () => {
    console.log(`🚀 PWO Server successfully running on http://localhost:${PORT}`);
    console.log(`📂 Static files served at: http://localhost:${PORT}/uploads/`);
    console.log(`📧 SMTP_USE_SENDMAIL=${process.env.SMTP_USE_SENDMAIL || 'false'}`);
  });
}

export default app;
