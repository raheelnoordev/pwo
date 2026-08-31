import pool from '../config/db.js';
import { sendTemplatedEmail, sendBrandedEmail } from '../config/mailer.js';
import { contactAdminEmail, contactUserEmail } from '../config/emailLayout.js';

// GET Programs
export async function getPrograms(req, res) {
  try {
    const [rows] = await pool.query('SELECT * FROM Programs WHERE IsActive = 1 ORDER BY DisplayOrder ASC');
    res.status(200).json({ success: true, data: rows });
  } catch (err) {
    res.status(500).json({ success: false, message: err.message });
  }
}

// GET Campaigns
export async function getCampaigns(req, res) {
  try {
    const [rows] = await pool.query('SELECT * FROM Campaigns WHERE IsActive = 1 ORDER BY CreatedAt DESC');
    res.status(200).json({ success: true, data: rows });
  } catch (err) {
    res.status(500).json({ success: false, message: err.message });
  }
}

// GET Blogs
export async function getBlogs(req, res) {
  try {
    const [rows] = await pool.query('SELECT * FROM Blogs WHERE IsPublished = 1 ORDER BY PublishedAt DESC, CreatedAt DESC');
    res.status(200).json({ success: true, data: rows });
  } catch (err) {
    res.status(500).json({ success: false, message: err.message });
  }
}

// GET Gallery
export async function getGallery(req, res) {
  try {
    const [rows] = await pool.query('SELECT * FROM Gallery WHERE IsActive = 1 ORDER BY DisplayOrder ASC, CreatedAt DESC');
    res.status(200).json({ success: true, data: rows });
  } catch (err) {
    res.status(500).json({ success: false, message: err.message });
  }
}

// GET FAQs
export async function getFaqs(req, res) {
  try {
    const [rows] = await pool.query('SELECT * FROM FAQs WHERE IsActive = 1 ORDER BY DisplayOrder ASC');
    res.status(200).json({ success: true, data: rows });
  } catch (err) {
    res.status(500).json({ success: false, message: err.message });
  }
}

// GET Settings
export async function getSettings(req, res) {
  try {
    const [rows] = await pool.query('SELECT SettingKey, SettingValue FROM SiteSettings');
    const settingsMap = {};
    rows.forEach(r => {
      settingsMap[r.SettingKey] = r.SettingValue;
    });
    res.status(200).json({ success: true, data: settingsMap });
  } catch (err) {
    res.status(500).json({ success: false, message: err.message });
  }
}

// GET Audit Reports
export async function getAuditReports(req, res) {
  try {
    const [rows] = await pool.query('SELECT * FROM AuditReports WHERE IsActive = 1 ORDER BY ReportYear DESC, CreatedAt DESC');
    res.status(200).json({ success: true, data: rows });
  } catch (err) {
    res.status(500).json({ success: false, message: err.message });
  }
}

// GET Registrations
export async function getRegistrations(req, res) {
  try {
    const [rows] = await pool.query('SELECT * FROM Registrations WHERE IsActive = 1 ORDER BY CreatedAt DESC');
    res.status(200).json({ success: true, data: rows });
  } catch (err) {
    res.status(500).json({ success: false, message: err.message });
  }
}

// GET Employee Verification by Code
export async function verifyEmployee(req, res) {
  const { employeeCode } = req.params;
  try {
    const [rows] = await pool.query('SELECT * FROM Employees WHERE EmployeeCode = ? AND Status = "Active" LIMIT 1', [employeeCode]);
    if (rows.length === 0) {
      return res.status(404).json({ success: false, message: 'Invalid or inactive staff registration code.' });
    }
    res.status(200).json({ success: true, data: rows[0] });
  } catch (err) {
    res.status(500).json({ success: false, message: err.message });
  }
}

// POST Contact Message
export async function submitContact(req, res) {
  const { name, email, phone, subject, message } = req.body;
  try {
    await pool.query(
      'INSERT INTO ContactMessages (Name, Email, Phone, Subject, Message) VALUES (?, ?, ?, ?, ?)',
      [name, email, phone, subject, message]
    );

    const variables = { FullName: name, Email: email, Phone: phone, Subject: subject, Message: message };

    // Admin notification — branded PWO template
    const adminTpl = contactAdminEmail(variables);
    const adminResult = await sendBrandedEmail({
      to: process.env.ADMIN_EMAIL || 'info@pwopak.org',
      subject: adminTpl.subject,
      html: adminTpl.html,
    });

    // Visitor thank-you — branded PWO template
    const userTpl = contactUserEmail(variables);
    const userResult = await sendBrandedEmail({
      to: email,
      subject: userTpl.subject,
      html: userTpl.html,
    });

    const emailFailed = !adminResult.success || !userResult.success;

    res.status(200).json({
      success: true,
      message: emailFailed
        ? 'Your message has been received. Email confirmation could not be sent — our team will still respond to you.'
        : 'Your message has been received. A thank-you email has been sent to your inbox.',
      emailSent: !emailFailed,
      emailError: emailFailed
        ? [adminResult.errorMessage, userResult.errorMessage].filter(Boolean).join(' | ')
        : undefined,
    });
  } catch (err) {
    res.status(500).json({ success: false, message: err.message });
  }
}

// GET Email / SMTP status (verify deployment & config)
export async function getEmailStatus(req, res) {
  const pass = (process.env.SMTP_PASS || '').replace(/^["']|["']$/g, '');
  res.status(200).json({
    success: true,
    version: '2.3.0-email-templates',
    email: {
      smtpHost: process.env.SMTP_HOST || 'mail.pwopak.org',
      smtpUser: process.env.SMTP_USER || '',
      passwordSet: Boolean(pass && pass !== 'mockPassword'),
      sendmailEnabled: process.env.SMTP_USE_SENDMAIL === 'true',
      adminEmail: process.env.ADMIN_EMAIL || '',
    },
    hint: process.env.SMTP_USE_SENDMAIL !== 'true'
      ? 'Add SMTP_USE_SENDMAIL=true to backend/.env then click Deploy in cPanel'
      : 'Config looks correct. Test contact form and check Admin → Email Logs',
  });
}

// POST Application (Volunteer, Career, CSR, Executive, Partner)
export async function submitApplication(req, res) {
  const { type, name, email, phone, city, companyName, profession, positionApplied, website, notes } = req.body;
  const cvFile = req.file ? `/uploads/cv/${req.file.filename}` : null;

  try {
    // Insert application row
    const [result] = await pool.query(
      `INSERT INTO Applications 
      (ApplicationType, FullName, CompanyName, Email, Phone, City, Profession, PositionApplied, Website, CVFile, Message)
      VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?)` ,
      [type, name, companyName, email, phone, city, profession, positionApplied, website, cvFile, notes]
    );

    // Send email notifications
    const variables = {
      ApplicationType: type,
      FullName: name || companyName || 'Partner Entity',
      Email: email,
      Phone: phone,
      City: city || 'Not Specified',
      Message: notes || 'No detailed message provided.',
      CVFile: cvFile ? cvFile : 'None'
    };

    sendTemplatedEmail(process.env.ADMIN_EMAIL || 'admin@pwopak.org', 'application_received_admin', variables);
    sendTemplatedEmail(email, 'application_received_user', variables);

    res.status(200).json({ success: true, message: 'Application submitted successfully.' });
  } catch (err) {
    res.status(500).json({ success: false, message: err.message });
  }
}

// POST Donation Request (Doorstep Pickup)
export async function submitDonationRequest(req, res) {
  const { name, email, phone, donationType, quantity, pickupAddress, date, notes } = req.body;

  try {
    // Map details to fields (PreferredDate is stored inside Message because it is not a column in the DB schema)
    const fullMessage = `Preferred Date: ${date || 'Not specified'}. Quantity: ${quantity || 'Not specified'}. Special notes: ${notes || 'None'}`;
    await pool.query(
      `INSERT INTO DonationRequests 
      (DonorName, Email, Phone, DonationType, PickupAddress, Message)
      VALUES (?, ?, ?, ?, ?, ?)` ,
      [name, email, phone, donationType, pickupAddress, fullMessage]
    );

    // Send emails
    const variables = {
      DonorName: name,
      Email: email,
      Phone: phone,
      DonationType: donationType,
      Quantity: quantity,
      PreferredDate: date,
      PickupAddress: pickupAddress,
      Message: notes || 'None'
    };

    sendTemplatedEmail(process.env.ADMIN_EMAIL || 'admin@pwopak.org', 'donation_pickup_admin', variables);
    if (email) {
      sendTemplatedEmail(email, 'donation_pickup_user', variables);
    }

    res.status(200).json({ success: true, message: 'Doorstep pickup request saved.' });
  } catch (err) {
    res.status(500).json({ success: false, message: err.message });
  }
}

// POST Newsletter Subscriber
export async function submitNewsletter(req, res) {
  const { email } = req.body;
  try {
    await pool.query('INSERT INTO NewsletterSubscribers (Email) VALUES (?) ON DUPLICATE KEY UPDATE IsActive = 1', [email]);

    sendTemplatedEmail(email, 'newsletter_welcome', { Email: email });

    res.status(200).json({ success: true, message: 'Subscribed to newsletter successfully.' });
  } catch (err) {
    res.status(500).json({ success: false, message: err.message });
  }
}

// GET Public Employees (Active staff & leadership)
export async function getPublicEmployees(req, res) {
  try {
    const [rows] = await pool.query('SELECT * FROM Employees WHERE Status = "Active" ORDER BY DisplayOrder ASC, EmployeeId DESC');
    res.status(200).json({ success: true, data: rows });
  } catch (err) {
    res.status(500).json({ success: false, message: err.message });
  }
}
