import pool from '../config/db.js';

async function migrate() {
  console.log('Running OnlineDonations migration...');
  try {
    await pool.query(`
      CREATE TABLE IF NOT EXISTS OnlineDonations (
        DonationId INT AUTO_INCREMENT PRIMARY KEY,
        OrderReference VARCHAR(64) NOT NULL,
        DonorName VARCHAR(255) NOT NULL,
        DonorEmail VARCHAR(255) NOT NULL,
        DonorPhone VARCHAR(50) NOT NULL,
        Amount DECIMAL(12, 2) NOT NULL,
        DonationType VARCHAR(100) NOT NULL DEFAULT 'General',
        Message TEXT NULL,
        PaymentGateway VARCHAR(50) NOT NULL DEFAULT 'payfast',
        PaymentStatus ENUM('Pending', 'Paid', 'Failed', 'Cancelled') NOT NULL DEFAULT 'Pending',
        TransactionId VARCHAR(100) NULL,
        GatewayResponse JSON NULL,
        CreatedAt TIMESTAMP NOT NULL DEFAULT CURRENT_TIMESTAMP,
        UpdatedAt TIMESTAMP NOT NULL DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP,
        UNIQUE KEY uq_order_reference (OrderReference),
        KEY idx_payment_status (PaymentStatus),
        KEY idx_transaction_id (TransactionId),
        KEY idx_donor_email (DonorEmail),
        KEY idx_created_at (CreatedAt)
      ) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci
    `);
    console.log('✅ OnlineDonations table ready.');
  } catch (err) {
    console.error('Migration failed:', err.message);
    process.exit(1);
  } finally {
    process.exit(0);
  }
}

migrate();
