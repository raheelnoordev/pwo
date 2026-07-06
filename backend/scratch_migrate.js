import pool from './config/db.js';

async function migrate() {
  console.log('Running Database Migration for PWO Employees...');
  try {
    // 1. Alter table
    console.log('Checking/Altering Employees table...');
    const [columns] = await pool.query("SHOW COLUMNS FROM Employees LIKE 'Bio'");
    if (columns.length === 0) {
      await pool.query(`
        ALTER TABLE Employees 
        ADD COLUMN Bio TEXT NULL AFTER Email,
        ADD COLUMN IsChairman TINYINT(1) DEFAULT 0 AFTER Status,
        ADD COLUMN DisplayOrder INT DEFAULT 0 AFTER IsChairman
      `);
      console.log('✅ Employees table altered successfully (Added Bio, IsChairman, DisplayOrder).');
    } else {
      console.log('ℹ️ Employees table already contains Bio column.');
    }

    // 2. Seed data
    console.log('Checking/Seeding initial leadership board members...');
    const [rows] = await pool.query("SELECT * FROM Employees WHERE EmployeeCode LIKE 'PWO-DIR-%'");
    if (rows.length === 0) {
      await pool.query(`
        INSERT INTO Employees (EmployeeCode, FullName, Designation, Department, Phone, Email, Image, Status, Bio, IsChairman, DisplayOrder) VALUES
        ('PWO-DIR-001', 'Mr. Fawad Ur Rehman', 'Founder & Chairman', 'Board of Directors', '03039040322', 'info@pwopak.org', NULL, 'Active', 'At the core of the People Welfare Organization is a very simple belief: serving humanity is a direct expression of our shared values. In a country as diverse and dynamic as Pakistan, socio-economic challenges are deep, yet the power of collective compassion is infinite.\\n\\nThrough programs like Aqua Care and Qasb-e-Hunar, we have witnessed communities transform. We remain dedicated to running this organization with absolute financial transparency and localized accountability, ensuring every rupee you transfer reaches those in need. I invite you to join us as a donor, partner, or volunteer.', 1, 1),
        ('PWO-DIR-002', 'Mr. Sajjad ur Rehman Rai', 'V. Chairman', 'Board of Directors', NULL, NULL, NULL, 'Active', 'As a proud founding member of People Welfare Organization (PWO), I have had the privilege of witnessing and contributing to the organization\\'s journey from its inception to its continued growth and impact. It is my privilege to serve as the President of People Welfare Organization (PWO) and contribute to our shared vision of building stronger, healthier, and more resilient communities.', 0, 2),
        ('PWO-DIR-003', 'Ms. Tahsina Latif', 'Director Health Care', 'Board of Directors', NULL, NULL, NULL, 'Active', 'As a healthcare professional and a Director of Pharmacy, I have witnessed first-hand the devastation of limited access to healthcare services, inadequate resources, and a lack of public awareness. Throughout my professional career, I have seen many lives affected—and, in some cases, lost—due to preventable circumstances. These experiences inspired me to become a founding member of People Welfare Organization (PWO) and contribute to its vision of building healthier, stronger, and more informed communities.', 0, 3),
        ('PWO-DIR-004', 'Miss Memuna Wali Muhammad', 'Director Finance', 'Board of Directors', NULL, NULL, NULL, 'Active', 'As a founding member and Director Finance of People Welfare Organization (PWO), I have had the privilege to contribute my professional expertise and fulfill my social responsibility by supporting initiatives that create meaningful and lasting impact. As a financial consultant, I firmly believe that accountability and credibility of any organization depend on its commitment to accountability, transparency, and responsible financial management. Strong financial governance is the foundation upon which trust is built and long-term success is achieved.', 0, 4),
        ('PWO-DIR-005', 'Mr. Saleem Raza Mehr', 'President', 'Board of Directors', NULL, NULL, NULL, 'Active', 'As a proud founding member and Senior Vice President of People Welfare Organization (PWO), I have had the privilege of being part of our journey from its very beginning. What started as a shared vision to serve humanity has evolved into a collective movement dedicated to creating meaningful and sustainable change. I firmly believe that true leadership begins with active community engagement.', 0, 5),
        ('PWO-DIR-006', 'Mr. Syed Salman Rizvi', 'Manager', 'Administration', NULL, NULL, NULL, 'Active', 'As a proud founding member and Senior Vice President of People Welfare Organization (PWO), I have had the privilege of being part of our journey from its very beginning. What started as a shared vision to serve humanity has evolved into a collective movement dedicated to creating meaningful and sustainable change. I firmly believe that true leadership begins with active community engagement. Since the inception of PWO, I have remained closely connected with the communities we serve, working voluntarily in the field to understand their needs, challenges, and aspirations firsthand. This ground-level work enables us to design initiatives that are relevant, impactful, and responsive.', 0, 6)
      `);
      console.log('✅ Seeding completed! 6 leadership profiles inserted.');
    } else {
      console.log('ℹ️ Leadership board entries already exist in Employees.');
    }
    
  } catch (err) {
    console.error('❌ Migration Error:', err.message);
  } finally {
    process.exit(0);
  }
}

migrate();
