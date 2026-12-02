import pool from '../config/db.js';
import { sendTemplatedEmail } from '../config/mailer.js';
import {
  buildCheckoutForm,
  createOrderReference,
  fetchTransactionStatus,
  getAccessToken,
  isPayfastConfigured,
  isSuccessfulGatewayStatus,
  verifySecuredHash,
} from '../services/payfastService.js';
import { getRecaptchaSiteKey, verifyRecaptchaToken } from '../services/recaptchaService.js';

function normalizePhone(phone) {
  return String(phone || '').replace(/[\s\-()]/g, '');
}

function parseAmount(value) {
  const amount = parseFloat(value);
  if (!Number.isFinite(amount) || amount < 100) return null;
  if (amount > 5000000) return null;
  return Math.round(amount * 100) / 100;
}

function isDemoEnabled() {
  return String(process.env.PAYMENT_DEMO_ENABLED || '').toLowerCase() === 'true';
}

const BANK_PAYMENT_METHODS = new Set(['allied-bank', 'easypaisa']);

async function getDonationByReference(orderReference) {
  const [rows] = await pool.query(
    'SELECT * FROM OnlineDonations WHERE OrderReference = ? LIMIT 1',
    [orderReference]
  );
  return rows[0] || null;
}

async function markDonationPaid(donation, transactionId, gatewayPayload) {
  if (donation.PaymentStatus === 'Paid') {
    return { alreadyProcessed: true };
  }

  await pool.query(
    `UPDATE OnlineDonations
     SET PaymentStatus = 'Paid',
         TransactionId = ?,
         GatewayResponse = ?,
         UpdatedAt = NOW()
     WHERE DonationId = ? AND PaymentStatus = 'Pending'`,
    [transactionId || null, JSON.stringify(gatewayPayload), donation.DonationId]
  );

  const variables = {
    DonorName: donation.DonorName,
    Email: donation.DonorEmail,
    Phone: donation.DonorPhone,
    Amount: donation.Amount,
    DonationType: donation.DonationType,
    OrderReference: donation.OrderReference,
    TransactionId: transactionId || 'N/A',
  };

  sendTemplatedEmail(donation.DonorEmail, 'donation_payment_user', variables);
  sendTemplatedEmail(
    process.env.ADMIN_EMAIL || process.env.SMTP_USER || 'info@pwopak.org',
    'donation_payment_admin',
    variables
  );

  return { alreadyProcessed: false };
}

async function markDonationFailed(donation, gatewayPayload) {
  if (donation.PaymentStatus === 'Paid') {
    return;
  }

  await pool.query(
    `UPDATE OnlineDonations
     SET PaymentStatus = 'Failed',
         GatewayResponse = ?,
         UpdatedAt = NOW()
     WHERE DonationId = ? AND PaymentStatus = 'Pending'`,
    [JSON.stringify(gatewayPayload), donation.DonationId]
  );
}

/**
 * GET /api/donations/config
 */
export async function getPaymentConfig(_req, res) {
  return res.status(200).json({
    success: true,
    data: {
      demoEnabled: isDemoEnabled(),
      payfastConfigured: isPayfastConfigured(),
      recaptchaSiteKey: getRecaptchaSiteKey(),
    },
  });
}

/**
 * POST /api/donations/create
 */
export async function createDonation(req, res) {
  const { donorName, donorEmail, donorPhone, amount, donationType, message, paymentMethod, captchaToken } = req.body;
  const method = String(paymentMethod || 'payfast').toLowerCase().trim();

  const captcha = await verifyRecaptchaToken(captchaToken, req.ip);
  if (!captcha.success) {
    return res.status(400).json({ success: false, message: captcha.message });
  }

  const parsedAmount = parseAmount(amount);
  if (!donorName?.trim() || donorName.trim().length < 2) {
    return res.status(400).json({ success: false, message: 'Donor name is required (min 2 characters).' });
  }
  if (!donorEmail?.trim() || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(donorEmail.trim())) {
    return res.status(400).json({ success: false, message: 'A valid donor email is required.' });
  }
  if (!donorPhone?.trim() || normalizePhone(donorPhone).length < 10) {
    return res.status(400).json({ success: false, message: 'A valid donor phone number is required.' });
  }
  if (!parsedAmount) {
    return res.status(400).json({ success: false, message: 'Amount must be between PKR 100 and PKR 5,000,000.' });
  }
  if (!donationType?.trim()) {
    return res.status(400).json({ success: false, message: 'Donation type is required.' });
  }

  if (BANK_PAYMENT_METHODS.has(method)) {
    return res.status(400).json({
      success: false,
      message:
        'Online checkout for this bank is not connected yet. Please transfer using the account details shown on the form, or choose Test Payment to try the online flow.',
    });
  }

  if (method !== 'demo' && method !== 'payfast') {
    return res.status(400).json({ success: false, message: 'Please select a valid payment method.' });
  }

  if (method === 'demo' && !isDemoEnabled()) {
    return res.status(403).json({
      success: false,
      message: 'Test payment is turned off. Please choose another payment method.',
    });
  }

  if (method === 'payfast' && !isPayfastConfigured()) {
    return res.status(400).json({
      success: false,
      message:
        'PayFast online checkout is not connected yet. Please choose Test Payment to try the flow, or transfer via Allied Bank or EasyPaisa.',
    });
  }

  const orderReference = createOrderReference();

  try {
    await pool.query(
      `INSERT INTO OnlineDonations
      (OrderReference, DonorName, DonorEmail, DonorPhone, Amount, DonationType, Message, PaymentGateway, PaymentStatus)
      VALUES (?, ?, ?, ?, ?, ?, ?, ?, 'Pending')`,
      [
        orderReference,
        donorName.trim(),
        donorEmail.trim().toLowerCase(),
        normalizePhone(donorPhone),
        parsedAmount,
        donationType.trim(),
        message?.trim() || null,
        method,
      ]
    );

    if (method === 'demo') {
      return res.status(200).json({
        success: true,
        message: 'Donation initiated. Redirecting to test checkout.',
        data: {
          orderReference,
          paymentGateway: 'demo',
          checkoutUrl: `/payment-demo?order=${encodeURIComponent(orderReference)}`,
          checkoutMethod: 'GET',
          checkoutFields: {},
        },
      });
    }

    const token = await getAccessToken(orderReference, parsedAmount);
    const checkout = buildCheckoutForm({
      token,
      orderReference,
      amount: parsedAmount,
      donorEmail: donorEmail.trim(),
      donorPhone: normalizePhone(donorPhone),
      donationType: donationType.trim(),
    });

    return res.status(200).json({
      success: true,
      message: 'Donation initiated. Redirecting to secure checkout.',
      data: {
        orderReference,
        paymentGateway: 'payfast',
        checkoutUrl: checkout.action,
        checkoutMethod: checkout.method,
        checkoutFields: checkout.fields,
      },
    });
  } catch (err) {
    console.error('Create donation error:', err);
    return res.status(500).json({
      success: false,
      message: err.message || 'Failed to initiate payment. Please try again.',
    });
  }
}

/**
 * GET /api/donations/status/:orderReference
 */
export async function getDonationStatus(req, res) {
  try {
    const donation = await getDonationByReference(req.params.orderReference);
    if (!donation) {
      return res.status(404).json({ success: false, message: 'Donation record not found.' });
    }

    return res.status(200).json({
      success: true,
      data: {
        orderReference: donation.OrderReference,
        amount: donation.Amount,
        donationType: donation.DonationType,
        paymentStatus: donation.PaymentStatus,
        paymentGateway: donation.PaymentGateway,
        donorName: donation.DonorName,
        transactionId: donation.TransactionId,
        createdAt: donation.CreatedAt,
      },
    });
  } catch (err) {
    return res.status(500).json({ success: false, message: err.message });
  }
}

/**
 * POST /api/payment/payfast/callback  (IPN / server callback)
 */
export async function payfastCallback(req, res) {
  const payload = { ...req.query, ...req.body };
  const orderReference =
    payload.order_id ||
    payload.BASKET_ID ||
    payload.basket_id ||
    req.query.order_id;

  if (!orderReference) {
    return res.status(400).json({ success: false, message: 'Missing order reference.' });
  }

  try {
    const donation = await getDonationByReference(orderReference);
    if (!donation) {
      return res.status(404).json({ success: false, message: 'Donation not found.' });
    }

    const securedHash = payload.secured_hash || payload.SECURED_HASH;
    if (securedHash && !verifySecuredHash(payload, securedHash)) {
      console.warn('PayFast callback hash verification failed for', orderReference);
      return res.status(400).json({ success: false, message: 'Invalid payment signature.' });
    }

    const transactionId =
      payload.transaction_id || payload.TRANSACTION_ID || payload.TransactionID || null;

    // Prevent duplicate processing
    if (donation.PaymentStatus === 'Paid') {
      return res.status(200).json({ success: true, message: 'Already processed.' });
    }
    if (transactionId && donation.TransactionId === transactionId) {
      return res.status(200).json({ success: true, message: 'Already processed.' });
    }

    let verifiedPayload = payload;
    let isSuccess = isSuccessfulGatewayStatus(payload);

    // Verify with PayFast status API when possible
    if (isPayfastConfigured()) {
      try {
        const orderDate = donation.CreatedAt
          ? new Date(donation.CreatedAt).toISOString().slice(0, 19).replace('T', ' ')
          : new Date().toISOString().slice(0, 19).replace('T', ' ');
        const statusData = await fetchTransactionStatus(orderReference, orderDate);
        verifiedPayload = { callback: payload, statusApi: statusData };
        if (statusData && (statusData.code || statusData.status_code)) {
          isSuccess = isSuccessfulGatewayStatus(statusData);
        }
      } catch (statusErr) {
        console.warn('PayFast status API check failed:', statusErr.message);
      }
    }

    if (isSuccess) {
      await markDonationPaid(donation, transactionId, verifiedPayload);
    } else {
      await markDonationFailed(donation, verifiedPayload);
    }

    return res.status(200).json({ success: true, message: 'Callback processed.' });
  } catch (err) {
    console.error('PayFast callback error:', err);
    return res.status(500).json({ success: false, message: err.message });
  }
}

/**
 * GET /api/payment/payfast/return  (optional browser return helper)
 */
export async function payfastReturn(req, res) {
  const orderReference = req.query.order || req.query.BASKET_ID || req.query.basket_id;
  if (!orderReference) {
    return res.redirect(process.env.PAYFAST_CANCEL_URL || '/payment-failed');
  }

  const donation = await getDonationByReference(orderReference);
  if (donation?.PaymentStatus === 'Paid') {
    const successUrl = process.env.PAYFAST_RETURN_URL || 'http://localhost:5173/payment-success';
    return res.redirect(`${successUrl}?order=${encodeURIComponent(orderReference)}`);
  }

  const cancelUrl = process.env.PAYFAST_CANCEL_URL || 'http://localhost:5173/payment-failed';
  return res.redirect(`${cancelUrl}?order=${encodeURIComponent(orderReference)}`);
}

/**
 * POST /api/payment/demo/complete
 */
export async function completeDemoPayment(req, res) {
  if (!isDemoEnabled()) {
    return res.status(403).json({
      success: false,
      message: 'Test payment is turned off.',
    });
  }

  const orderReference = String(req.body?.orderReference || '').trim();
  const outcome = String(req.body?.outcome || '').toLowerCase().trim();

  if (!orderReference) {
    return res.status(400).json({ success: false, message: 'Missing order reference.' });
  }
  if (outcome !== 'success' && outcome !== 'cancel') {
    return res.status(400).json({ success: false, message: 'Outcome must be success or cancel.' });
  }

  try {
    const donation = await getDonationByReference(orderReference);
    if (!donation) {
      return res.status(404).json({ success: false, message: 'Donation record not found.' });
    }
    if (donation.PaymentGateway !== 'demo') {
      return res.status(400).json({ success: false, message: 'This order is not a test payment.' });
    }
    if (donation.PaymentStatus !== 'Pending') {
      return res.status(200).json({
        success: true,
        message: 'Already processed.',
        data: { paymentStatus: donation.PaymentStatus },
      });
    }

    const gatewayPayload = {
      source: 'demo-checkout',
      outcome,
      completedAt: new Date().toISOString(),
    };

    if (outcome === 'success') {
      await markDonationPaid(donation, `DEMO-${orderReference}`, gatewayPayload);
      return res.status(200).json({
        success: true,
        message: 'Test payment completed.',
        data: { paymentStatus: 'Paid' },
      });
    }

    await pool.query(
      `UPDATE OnlineDonations
       SET PaymentStatus = 'Cancelled',
           GatewayResponse = ?,
           UpdatedAt = NOW()
       WHERE DonationId = ? AND PaymentStatus = 'Pending'`,
      [JSON.stringify(gatewayPayload), donation.DonationId]
    );

    return res.status(200).json({
      success: true,
      message: 'Test payment cancelled.',
      data: { paymentStatus: 'Cancelled' },
    });
  } catch (err) {
    console.error('Demo payment complete error:', err);
    return res.status(500).json({ success: false, message: err.message });
  }
}
