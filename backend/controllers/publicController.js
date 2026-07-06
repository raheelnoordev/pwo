import pool from '../config/db.js';
import { sendTemplatedEmail } from '../config/mailer.js';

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

    // Send emails in background
    const variables = { FullName: name, Email: email, Phone: phone, Subject: subject, Message: message };
    sendTemplatedEmail(process.env.ADMIN_EMAIL || 'admin@pwopak.org', 'contact_received_admin', variables);
    sendTemplatedEmail(email, 'contact_received_user', variables);

    res.status(200).json({ success: true, message: 'Your message has been received.' });
  } catch (err) {
    res.status(500).json({ success: false, message: err.message });
  }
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
