import pool from '../config/db.js';

// ==========================================
// 1. DASHBOARD STATS
// ==========================================
export async function getDashboardStats(req, res) {
  try {
    const [[{ count: contacts }]] = await pool.query('SELECT COUNT(*) as count FROM ContactMessages');
    const [[{ count: applications }]] = await pool.query('SELECT COUNT(*) as count FROM Applications');
    const [[{ count: donations }]] = await pool.query('SELECT COUNT(*) as count FROM DonationRequests');
    const [[{ count: blogs }]] = await pool.query('SELECT COUNT(*) as count FROM Blogs');
    const [[{ count: gallery }]] = await pool.query('SELECT COUNT(*) as count FROM Gallery');
    const [[{ count: employees }]] = await pool.query('SELECT COUNT(*) as count FROM Employees');
    const [[{ count: subscribers }]] = await pool.query('SELECT COUNT(*) as count FROM NewsletterSubscribers');

    res.status(200).json({
      success: true,
      data: { contacts, applications, donations, blogs, gallery, employees, subscribers }
    });
  } catch (err) {
    res.status(500).json({ success: false, message: err.message });
  }
}

// ==========================================
// 2. CONTACT MESSAGES CRUD
// ==========================================
export async function getContactMessages(req, res) {
  try {
    const [rows] = await pool.query('SELECT * FROM ContactMessages ORDER BY CreatedAt DESC');
    res.status(200).json({ success: true, data: rows });
  } catch (err) {
    res.status(500).json({ success: false, message: err.message });
  }
}

export async function getContactMessageById(req, res) {
  try {
    const [rows] = await pool.query('SELECT * FROM ContactMessages WHERE ContactId = ? LIMIT 1', [req.params.id]);
    if (rows.length === 0) return res.status(404).json({ success: false, message: 'Message not found.' });
    res.status(200).json({ success: true, data: rows[0] });
  } catch (err) {
    res.status(500).json({ success: false, message: err.message });
  }
}

export async function updateContactMessageStatus(req, res) {
  const { status } = req.body;
  try {
    await pool.query('UPDATE ContactMessages SET Status = ? WHERE ContactId = ?', [status, req.params.id]);
    res.status(200).json({ success: true, message: 'Status updated.' });
  } catch (err) {
    res.status(500).json({ success: false, message: err.message });
  }
}

export async function deleteContactMessage(req, res) {
  try {
    await pool.query('DELETE FROM ContactMessages WHERE ContactId = ?', [req.params.id]);
    res.status(200).json({ success: true, message: 'Message deleted successfully.' });
  } catch (err) {
    res.status(500).json({ success: false, message: err.message });
  }
}

// ==========================================
// 3. APPLICATIONS CRUD
// ==========================================
export async function getApplications(req, res) {
  try {
    const [rows] = await pool.query('SELECT * FROM Applications ORDER BY CreatedAt DESC');
    res.status(200).json({ success: true, data: rows });
  } catch (err) {
    res.status(500).json({ success: false, message: err.message });
  }
}

export async function getApplicationById(req, res) {
  try {
    const [rows] = await pool.query('SELECT * FROM Applications WHERE ApplicationId = ? LIMIT 1', [req.params.id]);
    if (rows.length === 0) return res.status(404).json({ success: false, message: 'Application not found.' });
    res.status(200).json({ success: true, data: rows[0] });
  } catch (err) {
    res.status(500).json({ success: false, message: err.message });
  }
}

export async function updateApplicationStatus(req, res) {
  const { status } = req.body;
  try {
    await pool.query('UPDATE Applications SET Status = ? WHERE ApplicationId = ?', [status, req.params.id]);
    res.status(200).json({ success: true, message: 'Status updated.' });
  } catch (err) {
    res.status(500).json({ success: false, message: err.message });
  }
}

export async function deleteApplication(req, res) {
  try {
    await pool.query('DELETE FROM Applications WHERE ApplicationId = ?', [req.params.id]);
    res.status(200).json({ success: true, message: 'Application deleted.' });
  } catch (err) {
    res.status(500).json({ success: false, message: err.message });
  }
}

// ==========================================
// 4. DONATION REQUESTS CRUD
// ==========================================
export async function getDonationRequests(req, res) {
  try {
    const [rows] = await pool.query('SELECT * FROM DonationRequests ORDER BY CreatedAt DESC');
    res.status(200).json({ success: true, data: rows });
  } catch (err) {
    res.status(500).json({ success: false, message: err.message });
  }
}

export async function getDonationRequestById(req, res) {
  try {
    const [rows] = await pool.query('SELECT * FROM DonationRequests WHERE DonationId = ? LIMIT 1', [req.params.id]);
    if (rows.length === 0) return res.status(404).json({ success: false, message: 'Donation not found.' });
    res.status(200).json({ success: true, data: rows[0] });
  } catch (err) {
    res.status(500).json({ success: false, message: err.message });
  }
}

export async function updateDonationRequestStatus(req, res) {
  const { status, paymentStatus, paymentMethod } = req.body;
  try {
    await pool.query(
      'UPDATE DonationRequests SET Status = ?, PaymentStatus = ?, PaymentMethod = ? WHERE DonationId = ?',
      [status, paymentStatus, paymentMethod, req.params.id]
    );
    res.status(200).json({ success: true, message: 'Donation request updated.' });
  } catch (err) {
    res.status(500).json({ success: false, message: err.message });
  }
}

export async function deleteDonationRequest(req, res) {
  try {
    await pool.query('DELETE FROM DonationRequests WHERE DonationId = ?', [req.params.id]);
    res.status(200).json({ success: true, message: 'Donation request deleted.' });
  } catch (err) {
    res.status(500).json({ success: false, message: err.message });
  }
}

// ==========================================
// 5. PROGRAMS CRUD
// ==========================================
export async function getAdminPrograms(req, res) {
  try {
    const [rows] = await pool.query('SELECT * FROM Programs ORDER BY DisplayOrder ASC, ProgramId DESC');
    res.status(200).json({ success: true, data: rows });
  } catch (err) {
    res.status(500).json({ success: false, message: err.message });
  }
}

export async function createProgram(req, res) {
  const { title, slug, shortDescription, fullDescription, icon, displayOrder, isActive } = req.body;
  const image = req.file ? `/uploads/programs/${req.file.filename}` : null;
  try {
    await pool.query(
      'INSERT INTO Programs (Title, Slug, ShortDescription, FullDescription, Image, Icon, DisplayOrder, IsActive) VALUES (?, ?, ?, ?, ?, ?, ?, ?)',
      [title, slug, shortDescription, fullDescription, image, icon, displayOrder || 0, isActive !== undefined ? isActive : 1]
    );
    res.status(201).json({ success: true, message: 'Program created successfully.' });
  } catch (err) {
    res.status(500).json({ success: false, message: err.message });
  }
}

export async function updateProgram(req, res) {
  const { title, slug, shortDescription, fullDescription, icon, displayOrder, isActive } = req.body;
  const image = req.file ? `/uploads/programs/${req.file.filename}` : undefined;

  try {
    let query = 'UPDATE Programs SET Title = ?, Slug = ?, ShortDescription = ?, FullDescription = ?, Icon = ?, DisplayOrder = ?, IsActive = ?';
    let params = [title, slug, shortDescription, fullDescription, icon, displayOrder, isActive];

    if (image !== undefined) {
      query += ', Image = ?';
      params.push(image);
    }

    query += ' WHERE ProgramId = ?';
    params.push(req.params.id);

    await pool.query(query, params);
    res.status(200).json({ success: true, message: 'Program updated successfully.' });
  } catch (err) {
    res.status(500).json({ success: false, message: err.message });
  }
}

export async function deleteProgram(req, res) {
  try {
    await pool.query('DELETE FROM Programs WHERE ProgramId = ?', [req.params.id]);
    res.status(200).json({ success: true, message: 'Program deleted.' });
  } catch (err) {
    res.status(500).json({ success: false, message: err.message });
  }
}

// ==========================================
// 6. CAMPAIGNS CRUD
// ==========================================
export async function getAdminCampaigns(req, res) {
  try {
    const [rows] = await pool.query('SELECT * FROM Campaigns ORDER BY CreatedAt DESC');
    res.status(200).json({ success: true, data: rows });
  } catch (err) {
    res.status(500).json({ success: false, message: err.message });
  }
}

export async function createCampaign(req, res) {
  const { title, slug, shortDescription, fullDescription, targetAmount, collectedAmount, isFeatured, isActive } = req.body;
  const image = req.file ? `/uploads/campaigns/${req.file.filename}` : null;
  try {
    await pool.query(
      'INSERT INTO Campaigns (Title, Slug, ShortDescription, FullDescription, Image, TargetAmount, CollectedAmount, IsFeatured, IsActive) VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?)',
      [title, slug, shortDescription, fullDescription, image, targetAmount, collectedAmount || 0, isFeatured || 0, isActive !== undefined ? isActive : 1]
    );
    res.status(201).json({ success: true, message: 'Campaign created.' });
  } catch (err) {
    res.status(500).json({ success: false, message: err.message });
  }
}

export async function updateCampaign(req, res) {
  const { title, slug, shortDescription, fullDescription, targetAmount, collectedAmount, isFeatured, isActive } = req.body;
  const image = req.file ? `/uploads/campaigns/${req.file.filename}` : undefined;
  try {
    let query = 'UPDATE Campaigns SET Title = ?, Slug = ?, ShortDescription = ?, FullDescription = ?, TargetAmount = ?, CollectedAmount = ?, IsFeatured = ?, IsActive = ?';
    let params = [title, slug, shortDescription, fullDescription, targetAmount, collectedAmount, isFeatured, isActive];

    if (image !== undefined) {
      query += ', Image = ?';
      params.push(image);
    }

    query += ' WHERE CampaignId = ?';
    params.push(req.params.id);

    await pool.query(query, params);
    res.status(200).json({ success: true, message: 'Campaign updated.' });
  } catch (err) {
    res.status(500).json({ success: false, message: err.message });
  }
}

export async function deleteCampaign(req, res) {
  try {
    await pool.query('DELETE FROM Campaigns WHERE CampaignId = ?', [req.params.id]);
    res.status(200).json({ success: true, message: 'Campaign deleted.' });
  } catch (err) {
    res.status(500).json({ success: false, message: err.message });
  }
}

// ==========================================
// 7. BLOGS CRUD
// ==========================================
export async function getAdminBlogs(req, res) {
  try {
    const [rows] = await pool.query('SELECT * FROM Blogs ORDER BY CreatedAt DESC');
    res.status(200).json({ success: true, data: rows });
  } catch (err) {
    res.status(500).json({ success: false, message: err.message });
  }
}

export async function createBlog(req, res) {
  const { title, slug, shortDescription, content, authorName, isPublished } = req.body;
  const featuredImage = req.file ? `/uploads/blogs/${req.file.filename}` : null;
  const publishedAt = isPublished == 1 ? new Date() : null;

  try {
    await pool.query(
      'INSERT INTO Blogs (Title, Slug, ShortDescription, Content, FeaturedImage, AuthorName, IsPublished, PublishedAt) VALUES (?, ?, ?, ?, ?, ?, ?, ?)',
      [title, slug, shortDescription, content, featuredImage, authorName || 'PWO Team', isPublished || 0, publishedAt]
    );
    res.status(201).json({ success: true, message: 'Blog created.' });
  } catch (err) {
    res.status(500).json({ success: false, message: err.message });
  }
}

export async function updateBlog(req, res) {
  const { title, slug, shortDescription, content, authorName, isPublished } = req.body;
  const featuredImage = req.file ? `/uploads/blogs/${req.file.filename}` : undefined;
  const publishedAt = isPublished == 1 ? new Date() : null;

  try {
    let query = 'UPDATE Blogs SET Title = ?, Slug = ?, ShortDescription = ?, Content = ?, AuthorName = ?, IsPublished = ?, PublishedAt = ?';
    let params = [title, slug, shortDescription, content, authorName, isPublished, publishedAt];

    if (featuredImage !== undefined) {
      query += ', FeaturedImage = ?';
      params.push(featuredImage);
    }

    query += ' WHERE BlogId = ?';
    params.push(req.params.id);

    await pool.query(query, params);
    res.status(200).json({ success: true, message: 'Blog updated.' });
  } catch (err) {
    res.status(500).json({ success: false, message: err.message });
  }
}

export async function deleteBlog(req, res) {
  try {
    await pool.query('DELETE FROM Blogs WHERE BlogId = ?', [req.params.id]);
    res.status(200).json({ success: true, message: 'Blog deleted.' });
  } catch (err) {
    res.status(500).json({ success: false, message: err.message });
  }
}

// ==========================================
// 8. GALLERY CRUD
// ==========================================
export async function getAdminGallery(req, res) {
  try {
    const [rows] = await pool.query('SELECT * FROM Gallery ORDER BY DisplayOrder ASC, GalleryId DESC');
    res.status(200).json({ success: true, data: rows });
  } catch (err) {
    res.status(500).json({ success: false, message: err.message });
  }
}

export async function createGallery(req, res) {
  const { title, category, displayOrder, isActive } = req.body;
  const image = req.file ? `/uploads/gallery/${req.file.filename}` : null;
  if (!image) return res.status(400).json({ success: false, message: 'Image file is required.' });

  try {
    await pool.query(
      'INSERT INTO Gallery (Title, Category, Image, DisplayOrder, IsActive) VALUES (?, ?, ?, ?, ?)',
      [title, category, image, displayOrder || 0, isActive !== undefined ? isActive : 1]
    );
    res.status(201).json({ success: true, message: 'Gallery item added.' });
  } catch (err) {
    res.status(500).json({ success: false, message: err.message });
  }
}

export async function updateGallery(req, res) {
  const { title, category, displayOrder, isActive } = req.body;
  const image = req.file ? `/uploads/gallery/${req.file.filename}` : undefined;

  try {
    let query = 'UPDATE Gallery SET Title = ?, Category = ?, DisplayOrder = ?, IsActive = ?';
    let params = [title, category, displayOrder, isActive];

    if (image !== undefined) {
      query += ', Image = ?';
      params.push(image);
    }

    query += ' WHERE GalleryId = ?';
    params.push(req.params.id);

    await pool.query(query, params);
    res.status(200).json({ success: true, message: 'Gallery item updated.' });
  } catch (err) {
    res.status(500).json({ success: false, message: err.message });
  }
}

export async function deleteGallery(req, res) {
  try {
    await pool.query('DELETE FROM Gallery WHERE GalleryId = ?', [req.params.id]);
    res.status(200).json({ success: true, message: 'Gallery item deleted.' });
  } catch (err) {
    res.status(500).json({ success: false, message: err.message });
  }
}

// ==========================================
// 9. FAQS CRUD
// ==========================================
export async function getAdminFaqs(req, res) {
  try {
    const [rows] = await pool.query('SELECT * FROM FAQs ORDER BY DisplayOrder ASC');
    res.status(200).json({ success: true, data: rows });
  } catch (err) {
    res.status(500).json({ success: false, message: err.message });
  }
}

export async function createFaq(req, res) {
  const { category, question, answer, displayOrder, isActive } = req.body;
  try {
    await pool.query(
      'INSERT INTO FAQs (Category, Question, Answer, DisplayOrder, IsActive) VALUES (?, ?, ?, ?, ?)',
      [category, question, answer, displayOrder || 0, isActive !== undefined ? isActive : 1]
    );
    res.status(201).json({ success: true, message: 'FAQ created.' });
  } catch (err) {
    res.status(500).json({ success: false, message: err.message });
  }
}

export async function updateFaq(req, res) {
  const { category, question, answer, displayOrder, isActive } = req.body;
  try {
    await pool.query(
      'UPDATE FAQs SET Category = ?, Question = ?, Answer = ?, DisplayOrder = ?, IsActive = ? WHERE FAQId = ?',
      [category, question, answer, displayOrder, isActive, req.params.id]
    );
    res.status(200).json({ success: true, message: 'FAQ updated.' });
  } catch (err) {
    res.status(500).json({ success: false, message: err.message });
  }
}

export async function deleteFaq(req, res) {
  try {
    await pool.query('DELETE FROM FAQs WHERE FAQId = ?', [req.params.id]);
    res.status(200).json({ success: true, message: 'FAQ deleted.' });
  } catch (err) {
    res.status(500).json({ success: false, message: err.message });
  }
}

// ==========================================
// 10. EMPLOYEES CRUD
// ==========================================
export async function getAdminEmployees(req, res) {
  try {
    const [rows] = await pool.query('SELECT * FROM Employees ORDER BY EmployeeId DESC');
    res.status(200).json({ success: true, data: rows });
  } catch (err) {
    res.status(500).json({ success: false, message: err.message });
  }
}

export async function createEmployee(req, res) {
  const { employeeCode, fullName, designation, department, phone, email, status, bio, isChairman, displayOrder } = req.body;
  const image = req.file ? `/uploads/employees/${req.file.filename}` : null;
  try {
    await pool.query(
      'INSERT INTO Employees (EmployeeCode, FullName, Designation, Department, Phone, Email, Image, Status, Bio, IsChairman, DisplayOrder) VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?)',
      [employeeCode, fullName, designation, department, phone, email, image, status || 'Active', bio || '', isChairman || 0, displayOrder || 0]
    );
    res.status(201).json({ success: true, message: 'Employee added.' });
  } catch (err) {
    res.status(500).json({ success: false, message: err.message });
  }
}

export async function updateEmployee(req, res) {
  const { employeeCode, fullName, designation, department, phone, email, status, bio, isChairman, displayOrder } = req.body;
  const image = req.file ? `/uploads/employees/${req.file.filename}` : undefined;
  try {
    let query = 'UPDATE Employees SET EmployeeCode = ?, FullName = ?, Designation = ?, Department = ?, Phone = ?, Email = ?, Status = ?, Bio = ?, IsChairman = ?, DisplayOrder = ?';
    let params = [employeeCode, fullName, designation, department, phone, email, status, bio || '', isChairman || 0, displayOrder || 0];

    if (image !== undefined) {
      query += ', Image = ?';
      params.push(image);
    }

    query += ' WHERE EmployeeId = ?';
    params.push(req.params.id);

    await pool.query(query, params);
    res.status(200).json({ success: true, message: 'Employee updated.' });
  } catch (err) {
    res.status(500).json({ success: false, message: err.message });
  }
}

export async function deleteEmployee(req, res) {
  try {
    await pool.query('DELETE FROM Employees WHERE EmployeeId = ?', [req.params.id]);
    res.status(200).json({ success: true, message: 'Employee deleted.' });
  } catch (err) {
    res.status(500).json({ success: false, message: err.message });
  }
}

// ==========================================
// 11. AUDIT REPORTS CRUD
// ==========================================
export async function getAdminAuditReports(req, res) {
  try {
    const [rows] = await pool.query('SELECT * FROM AuditReports ORDER BY ReportYear DESC, CreatedAt DESC');
    res.status(200).json({ success: true, data: rows });
  } catch (err) {
    res.status(500).json({ success: false, message: err.message });
  }
}

export async function createAuditReport(req, res) {
  const { title, reportType, reportYear, isActive } = req.body;
  const fileUrl = req.file ? `/uploads/reports/${req.file.filename}` : null;
  if (!fileUrl) return res.status(400).json({ success: false, message: 'Report PDF file is required.' });

  try {
    await pool.query(
      'INSERT INTO AuditReports (Title, ReportType, ReportYear, FileUrl, IsActive) VALUES (?, ?, ?, ?, ?)',
      [title, reportType, reportYear, fileUrl, isActive !== undefined ? isActive : 1]
    );
    res.status(201).json({ success: true, message: 'Report uploaded.' });
  } catch (err) {
    res.status(500).json({ success: false, message: err.message });
  }
}

export async function updateAuditReport(req, res) {
  const { title, reportType, reportYear, isActive } = req.body;
  const fileUrl = req.file ? `/uploads/reports/${req.file.filename}` : undefined;

  try {
    let query = 'UPDATE AuditReports SET Title = ?, ReportType = ?, ReportYear = ?, IsActive = ?';
    let params = [title, reportType, reportYear, isActive];

    if (fileUrl !== undefined) {
      query += ', FileUrl = ?';
      params.push(fileUrl);
    }

    query += ' WHERE ReportId = ?';
    params.push(req.params.id);

    await pool.query(query, params);
    res.status(200).json({ success: true, message: 'Report updated.' });
  } catch (err) {
    res.status(500).json({ success: false, message: err.message });
  }
}

export async function deleteAuditReport(req, res) {
  try {
    await pool.query('DELETE FROM AuditReports WHERE ReportId = ?', [req.params.id]);
    res.status(200).json({ success: true, message: 'Report deleted.' });
  } catch (err) {
    res.status(500).json({ success: false, message: err.message });
  }
}

// ==========================================
// 12. REGISTRATIONS CRUD
// ==========================================
export async function getAdminRegistrations(req, res) {
  try {
    const [rows] = await pool.query('SELECT * FROM Registrations ORDER BY CreatedAt DESC');
    res.status(200).json({ success: true, data: rows });
  } catch (err) {
    res.status(500).json({ success: false, message: err.message });
  }
}

export async function createRegistration(req, res) {
  const { title, registrationNumber, description, isActive } = req.body;
  
  // Extract files
  const logo = req.files && req.files.logo ? `/uploads/registrations/${req.files.logo[0].filename}` : null;
  const certificateFile = req.files && req.files.certificateFile ? `/uploads/registrations/${req.files.certificateFile[0].filename}` : null;

  try {
    await pool.query(
      'INSERT INTO Registrations (Title, RegistrationNumber, Description, Logo, CertificateFile, IsActive) VALUES (?, ?, ?, ?, ?, ?)',
      [title, registrationNumber, description, logo, certificateFile, isActive !== undefined ? isActive : 1]
    );
    res.status(201).json({ success: true, message: 'Registration added.' });
  } catch (err) {
    res.status(500).json({ success: false, message: err.message });
  }
}

export async function updateRegistration(req, res) {
  const { title, registrationNumber, description, isActive } = req.body;
  const logo = req.files && req.files.logo ? `/uploads/registrations/${req.files.logo[0].filename}` : undefined;
  const certificateFile = req.files && req.files.certificateFile ? `/uploads/registrations/${req.files.certificateFile[0].filename}` : undefined;

  try {
    let query = 'UPDATE Registrations SET Title = ?, RegistrationNumber = ?, Description = ?, IsActive = ?';
    let params = [title, registrationNumber, description, isActive];

    if (logo !== undefined) {
      query += ', Logo = ?';
      params.push(logo);
    }
    if (certificateFile !== undefined) {
      query += ', CertificateFile = ?';
      params.push(certificateFile);
    }

    query += ' WHERE RegistrationId = ?';
    params.push(req.params.id);

    await pool.query(query, params);
    res.status(200).json({ success: true, message: 'Registration updated.' });
  } catch (err) {
    res.status(500).json({ success: false, message: err.message });
  }
}

export async function deleteRegistration(req, res) {
  try {
    await pool.query('DELETE FROM Registrations WHERE RegistrationId = ?', [req.params.id]);
    res.status(200).json({ success: true, message: 'Registration deleted.' });
  } catch (err) {
    res.status(500).json({ success: false, message: err.message });
  }
}

// ==========================================
// 13. SITE SETTINGS CRUD
// ==========================================
export async function getAdminSettings(req, res) {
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

export async function updateAdminSettings(req, res) {
  const settings = req.body; // Expecting { site_name: 'PWO', phone: '123', ... }
  try {
    for (const key of Object.keys(settings)) {
      await pool.query(
        'INSERT INTO SiteSettings (SettingKey, SettingValue) VALUES (?, ?) ON DUPLICATE KEY UPDATE SettingValue = VALUES(SettingValue)',
        [key, String(settings[key])]
      );
    }
    res.status(200).json({ success: true, message: 'Site settings updated.' });
  } catch (err) {
    res.status(500).json({ success: false, message: err.message });
  }
}

// ==========================================
// 14. EMAIL TEMPLATES CRUD
// ==========================================
export async function getAdminEmailTemplates(req, res) {
  try {
    const [rows] = await pool.query('SELECT * FROM EmailTemplates ORDER BY TemplateId DESC');
    res.status(200).json({ success: true, data: rows });
  } catch (err) {
    res.status(500).json({ success: false, message: err.message });
  }
}

export async function createEmailTemplate(req, res) {
  const { templateName, subject, body, isActive } = req.body;
  try {
    await pool.query(
      'INSERT INTO EmailTemplates (TemplateName, Subject, Body, IsActive) VALUES (?, ?, ?, ?)',
      [templateName, subject, body, isActive !== undefined ? isActive : 1]
    );
    res.status(201).json({ success: true, message: 'Email template created.' });
  } catch (err) {
    res.status(500).json({ success: false, message: err.message });
  }
}

export async function updateEmailTemplate(req, res) {
  const { templateName, subject, body, isActive } = req.body;
  try {
    await pool.query(
      'UPDATE EmailTemplates SET TemplateName = ?, Subject = ?, Body = ?, IsActive = ? WHERE TemplateId = ?',
      [templateName, subject, body, isActive, req.params.id]
    );
    res.status(200).json({ success: true, message: 'Email template updated.' });
  } catch (err) {
    res.status(500).json({ success: false, message: err.message });
  }
}

export async function deleteEmailTemplate(req, res) {
  try {
    await pool.query('DELETE FROM EmailTemplates WHERE TemplateId = ?', [req.params.id]);
    res.status(200).json({ success: true, message: 'Template deleted.' });
  } catch (err) {
    res.status(500).json({ success: false, message: err.message });
  }
}

// ==========================================
// 15. EMAIL LOGS READ
// ==========================================
export async function getAdminEmailLogs(req, res) {
  try {
    const [rows] = await pool.query('SELECT * FROM EmailLogs ORDER BY SentAt DESC');
    res.status(200).json({ success: true, data: rows });
  } catch (err) {
    res.status(500).json({ success: false, message: err.message });
  }
}

// ==========================================
// 16. NEWSLETTER SUBSCRIBERS
// ==========================================
export async function getNewsletterSubscribers(req, res) {
  try {
    const [rows] = await pool.query('SELECT * FROM NewsletterSubscribers ORDER BY CreatedAt DESC');
    res.status(200).json({ success: true, data: rows });
  } catch (err) {
    res.status(500).json({ success: false, message: err.message });
  }
}

export async function deleteNewsletterSubscriber(req, res) {
  try {
    await pool.query('DELETE FROM NewsletterSubscribers WHERE SubscriberId = ?', [req.params.id]);
    res.status(200).json({ success: true, message: 'Subscriber removed.' });
  } catch (err) {
    res.status(500).json({ success: false, message: err.message });
  }
}
