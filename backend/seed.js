import bcrypt from 'bcryptjs';
import pool from './config/db.js';
import { contactAdminEmail, contactUserEmail } from './config/emailLayout.js';

async function seed() {
  console.log('Starting PWO Database Seeder...');

  try {
    // 1. Seed Admin User
    const [adminCheck] = await pool.query('SELECT * FROM AdminUsers LIMIT 1');
    if (adminCheck.length === 0) {
      const email = 'admin@pwopak.org';
      const password = 'adminPassword123';
      const salt = await bcrypt.genSalt(10);
      const hashedPassword = await bcrypt.hash(password, salt);

      await pool.query(
        'INSERT INTO AdminUsers (FullName, Email, PasswordHash, Role) VALUES (?, ?, ?, ?)',
        ['PWO System Admin', email, hashedPassword, 'SuperAdmin']
      );
      console.log(`✅ Admin user created! Email: ${email}, Password: ${password}`);
    } else {
      console.log('ℹ️ AdminUsers table is not empty. Skipping admin seed.');
    }

    // 2. Seed Default SiteSettings (Using INSERT IGNORE or checking keys)
    const defaultSettings = [
      { key: 'site_name', val: 'People Welfare Organization' },
      { key: 'phone', val: '042-36524848' },
      { key: 'email', val: 'info@pwopak.org' },
      { key: 'whatsapp', val: '+92 370 7718611' },
      { key: 'address', val: 'First Floor, Building # 5B/4 Main Canal Road, Lahore, Pakistan' },
      { key: 'facebook', val: 'https://facebook.com/pwopak.org' },
      { key: 'instagram', val: 'https://instagram.com/pwopak' },
      { key: 'youtube', val: 'https://youtube.com/pwopak' },
      { key: 'linkedin', val: 'https://linkedin.com/company/pwopak' },
      { key: 'google_map_url', val: 'https://www.google.com/maps/embed?pb=...' }
    ];

    for (const setting of defaultSettings) {
      await pool.query(
        'INSERT INTO SiteSettings (SettingKey, SettingValue) VALUES (?, ?) ON DUPLICATE KEY UPDATE SettingValue = VALUES(SettingValue)',
        [setting.key, setting.val]
      );
    }
    console.log('✅ Site settings seeded successfully.');

    // 3. Seed Email Templates
    const defaultTemplates = [
      {
        name: 'contact_received_admin',
        subject: 'New Contact Form: {{Subject}}',
        body: contactAdminEmail({ FullName: '{{FullName}}', Email: '{{Email}}', Phone: '{{Phone}}', Subject: '{{Subject}}', Message: '{{Message}}' }).html,
      },
      {
        name: 'contact_received_user',
        subject: 'Thank You for Contacting PWO — We Received Your Message',
        body: contactUserEmail({ FullName: '{{FullName}}', Email: '{{Email}}', Phone: '{{Phone}}', Subject: '{{Subject}}', Message: '{{Message}}' }).html,
      },
      {
        name: 'application_received_admin',
        subject: 'New [{{ApplicationType}}] Application Submitted',
        body: `
          <h3>Hello HR / Admin,</h3>
          <p>A new application has been submitted on the PWO website.</p>
          <hr />
          <p><strong>Type:</strong> {{ApplicationType}}</p>
          <p><strong>Name:</strong> {{FullName}}</p>
          <p><strong>Email:</strong> {{Email}}</p>
          <p><strong>Phone:</strong> {{Phone}}</p>
          <p><strong>City:</strong> {{City}}</p>
          <p><strong>Details/Motivation:</strong></p>
          <p>{{Message}}</p>
          <p><strong>Uploaded CV:</strong> {{CVFile}}</p>
          <hr />
          <p>Log in to the Admin Dashboard to view CV downloads and update application status.</p>
        `
      },
      {
        name: 'application_received_user',
        subject: 'Application Received - People Welfare Organization',
        body: `
          <h3>Dear {{FullName}},</h3>
          <p>Thank you for submitting your application to join the People Welfare Organization (PWO) as a <strong>{{ApplicationType}}</strong>.</p>
          <p>Our recruitment / volunteer coordination team is reviewing your profile and will update your application status shortly.</p>
          <br />
          <p>Best Regards,</p>
          <p><strong>PWO Secretariat</strong></p>
        `
      },
      {
        name: 'donation_pickup_admin',
        subject: 'New Doorstep Donation Pickup Request',
        body: `
          <h3>Hello Logistics Team,</h3>
          <p>A donor has requested doorstep donation pickup.</p>
          <hr />
          <p><strong>Donor Name:</strong> {{DonorName}}</p>
          <p><strong>Phone:</strong> {{Phone}}</p>
          <p><strong>Email:</strong> {{Email}}</p>
          <p><strong>Donation Type:</strong> {{DonationType}}</p>
          <p><strong>Quantity:</strong> {{Quantity}}</p>
          <p><strong>Preferred Date:</strong> {{PreferredDate}}</p>
          <p><strong>Pickup Address:</strong> {{PickupAddress}}</p>
          <p><strong>Special Instructions:</strong> {{Message}}</p>
          <hr />
          <p>Please call the donor to coordinate vehicle arrival.</p>
        `
      },
      {
        name: 'donation_pickup_user',
        subject: 'Doorstep Pickup Requested - Thank you!',
        body: `
          <h3>Dear {{DonorName}},</h3>
          <p>Thank you for your generous in-kind contribution to the People Welfare Organization.</p>
          <p>We have scheduled a doorstep pickup request for <strong>{{DonationType}}</strong> (Approx. {{Quantity}}) on <strong>{{PreferredDate}}</strong>.</p>
          <p>Our driver/officer will call you at <strong>{{Phone}}</strong> to coordinate pickup.</p>
          <br />
          <p>Best Regards,</p>
          <p><strong>PWO Logistics Team</strong></p>
        `
      },
      {
        name: 'newsletter_welcome',
        subject: 'Welcome to PWO Newsletter!',
        body: `
          <h3>Welcome to People Welfare Organization (PWO)</h3>
          <p>Thank you for subscribing to our official newsletter. You will receive monthly updates on our programs, campaigns, and charity events.</p>
          <p>To unsubscribe, please contact info@pwopak.org.</p>
          <br />
          <p>Warm Regards,</p>
          <p><strong>PWO Media Team</strong></p>
        `
      },
      {
        name: 'donation_payment_user',
        subject: 'Thank You for Your Donation - PWO',
        body: `
          <h3>Dear {{DonorName}},</h3>
          <p>Thank you for your generous donation to the <strong>People Welfare Organization (PWO)</strong>.</p>
          <p>Your payment has been received successfully.</p>
          <hr />
          <p><strong>Amount:</strong> PKR {{Amount}}</p>
          <p><strong>Donation Type:</strong> {{DonationType}}</p>
          <p><strong>Order Reference:</strong> {{OrderReference}}</p>
          <p><strong>Transaction ID:</strong> {{TransactionId}}</p>
          <hr />
          <p>Your contribution helps us serve underprivileged communities across Pakistan.</p>
          <br />
          <p>With gratitude,</p>
          <p><strong>PWO Finance Team</strong></p>
          <p>Website: <a href="https://pwopak.org">pwopak.org</a></p>
        `
      },
      {
        name: 'donation_payment_admin',
        subject: 'New Online Donation Received - PKR {{Amount}}',
        body: `
          <h3>Hello Admin,</h3>
          <p>A new online donation has been completed via PayFast.</p>
          <hr />
          <p><strong>Donor:</strong> {{DonorName}}</p>
          <p><strong>Email:</strong> {{Email}}</p>
          <p><strong>Phone:</strong> {{Phone}}</p>
          <p><strong>Amount:</strong> PKR {{Amount}}</p>
          <p><strong>Type:</strong> {{DonationType}}</p>
          <p><strong>Order Reference:</strong> {{OrderReference}}</p>
          <p><strong>Transaction ID:</strong> {{TransactionId}}</p>
          <hr />
          <p>Login to the Admin Dashboard to review donation records.</p>
        `
      }
    ];

    for (const temp of defaultTemplates) {
      await pool.query(
        'INSERT INTO EmailTemplates (TemplateName, Subject, Body) VALUES (?, ?, ?) ON DUPLICATE KEY UPDATE Subject = VALUES(Subject), Body = VALUES(Body)',
        [temp.name, temp.subject, temp.body]
      );
    }
    console.log('✅ Email templates seeded successfully.');

  } catch (err) {
    console.error('Seeder execution error:', err.message);
  } finally {
    process.exit(0);
  }
}

seed();
