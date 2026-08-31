import crypto from 'crypto';

const SANDBOX_BASE = 'https://ipguat.apps.net.pk';
const LIVE_BASE = 'https://ipg.apps.net.pk';

/**
 * PayFast Pakistan (apps.net.pk) configuration.
 * Docs: https://gopayfast.com/docs/
 * Sandbox signup: https://getstarted.apps.net.pk/signup
 */
export function getPayfastConfig() {
  const mode = (process.env.PAYFAST_MODE || 'sandbox').toLowerCase();
  const baseUrl = process.env.PAYFAST_API_BASE_URL || (mode === 'live' ? LIVE_BASE : SANDBOX_BASE);

  return {
    mode,
    baseUrl,
    merchantId: process.env.PAYFAST_MERCHANT_ID || '',
    merchantName: process.env.PAYFAST_MERCHANT_NAME || 'People Welfare Organization',
    securedKey:
      process.env.PAYFAST_SECRET_KEY ||
      process.env.PAYFAST_SECURED_KEY ||
      process.env.PAYFAST_API_KEY ||
      '',
    integritySalt: process.env.PAYFAST_INTEGRITY_SALT || '',
    storeId: process.env.PAYFAST_STORE_ID || '',
    accountId: process.env.PAYFAST_ACCOUNT_ID || '',
    tokenUrl:
      process.env.PAYFAST_TOKEN_URL ||
      `${baseUrl}/Ecommerce/api/Transaction/GetAccessToken`,
    checkoutUrl:
      process.env.PAYFAST_CHECKOUT_URL ||
      `${baseUrl}/Ecommerce/api/Transaction/PostTransaction`,
    statusUrlBase:
      process.env.PAYFAST_STATUS_URL ||
      `${baseUrl}/Ecommerce/api/Transaction`,
    returnUrl: process.env.PAYFAST_RETURN_URL || 'http://localhost:5173/payment-success',
    cancelUrl: process.env.PAYFAST_CANCEL_URL || 'http://localhost:5173/payment-failed',
    callbackUrl:
      process.env.PAYFAST_CALLBACK_URL ||
      'http://localhost:5000/api/payment/payfast/callback',
  };
}

export function isPayfastConfigured() {
  const { merchantId, securedKey } = getPayfastConfig();
  return Boolean(merchantId && securedKey);
}

export function createOrderReference() {
  const stamp = Date.now().toString(36).toUpperCase();
  const rand = crypto.randomBytes(3).toString('hex').toUpperCase();
  return `PWO-${stamp}-${rand}`;
}

export function createHostedSignature(merchantId, merchantName, amount, orderId) {
  const raw = `${merchantId}:${merchantName}:${amount}:${orderId}`;
  return crypto.createHash('md5').update(raw).digest('hex');
}

/**
 * Fetch PayFast access token (Ecommerce API pattern used in Pakistan sandbox).
 */
export async function getAccessToken(basketId, amount) {
  const config = getPayfastConfig();

  const body = new URLSearchParams({
    MERCHANT_ID: config.merchantId,
    SECURED_KEY: config.securedKey,
    TXNAMT: String(amount),
    BASKET_ID: basketId,
  });

  const response = await fetch(config.tokenUrl, {
    method: 'POST',
    headers: {
      'Content-Type': 'application/x-www-form-urlencoded',
      'User-Agent': 'PWO-Donation-Gateway/1.0',
    },
    body: body.toString(),
  });

  const text = await response.text();
  let data;
  try {
    data = JSON.parse(text);
  } catch {
    throw new Error(`PayFast token API returned invalid JSON: ${text.slice(0, 200)}`);
  }

  const token = data.ACCESS_TOKEN || data.token || data.access_token;
  if (!token) {
    const message = data.error_description || data.message || data.status_msg || 'Access token not returned';
    throw new Error(`PayFast token error: ${message}`);
  }

  return token;
}

export function buildCheckoutForm({ token, orderReference, amount, donorEmail, donorPhone, donationType }) {
  const config = getPayfastConfig();
  const signature = createHostedSignature(
    config.merchantId,
    config.merchantName,
    amount,
    orderReference
  );

  const orderDate = new Date().toISOString().slice(0, 19).replace('T', ' ');
  const successUrl = `${config.returnUrl}${config.returnUrl.includes('?') ? '&' : '?'}order=${encodeURIComponent(orderReference)}`;
  const failureUrl = `${config.cancelUrl}${config.cancelUrl.includes('?') ? '&' : '?'}order=${encodeURIComponent(orderReference)}`;
  const checkoutCallback = `${config.callbackUrl}?order_id=${encodeURIComponent(orderReference)}&signature=${signature}`;

  return {
    action: config.checkoutUrl,
    method: 'POST',
    fields: {
      MERCHANT_ID: config.merchantId,
      MERCHANT_NAME: config.merchantName,
      TOKEN: token,
      PROCCODE: '00',
      TXNAMT: String(amount),
      CUSTOMER_MOBILE_NO: donorPhone,
      CUSTOMER_EMAIL_ADDRESS: donorEmail,
      SIGNATURE: signature,
      VERSION: 'PWO-DONATE-1.0',
      TXNDESC: `Donation to PWO - ${donationType}`,
      SUCCESS_URL: successUrl,
      FAILURE_URL: failureUrl,
      BASKET_ID: orderReference,
      ORDER_DATE: orderDate,
      CHECKOUT_URL: checkoutCallback,
    },
  };
}

/**
 * Verify HMAC-SHA256 secured_hash when integrity salt is configured.
 * PayFast docs: Hash Algorithm sha256, Hash Key = ASCII integrity salt.
 */
export function verifySecuredHash(payload, securedHash) {
  const { integritySalt } = getPayfastConfig();
  if (!integritySalt || !securedHash) {
    return !integritySalt; // skip when salt not configured (sandbox dev)
  }

  const basketId = payload.basket_id || payload.BASKET_ID || '';
  const txnAmt = payload.txnamt || payload.TXNAMT || payload.amount || '';
  const merchantId = payload.merchant_id || payload.MERCHANT_ID || getPayfastConfig().merchantId;
  const raw = `${basketId}${txnAmt}${merchantId}`;

  const expected = crypto
    .createHmac('sha256', integritySalt)
    .update(raw)
    .digest('hex');

  return expected.toLowerCase() === String(securedHash).toLowerCase();
}

export function isSuccessfulGatewayStatus(payload) {
  const code = String(payload.code || payload.status_code || payload.STATUS_CODE || '').trim();
  const msg = String(payload.status_msg || payload.STATUS_MSG || payload.rdv_message_key || '').toLowerCase();

  if (code === '00' || code === '000') return true;
  if (msg.includes('success') || msg.includes('approved')) return true;
  return false;
}

/**
 * Double-check payment status with PayFast status API.
 */
export async function fetchTransactionStatus(basketId, orderDate) {
  const config = getPayfastConfig();
  const token = await getAccessToken(basketId, 0);
  const url = `${config.statusUrlBase}/basket_id/${encodeURIComponent(basketId)}?order_date=${encodeURIComponent(orderDate)}`;

  const response = await fetch(url, {
    method: 'GET',
    headers: {
      Authorization: `Bearer ${token}`,
      'Content-Type': 'application/x-www-form-urlencoded',
    },
  });

  const text = await response.text();
  try {
    return JSON.parse(text);
  } catch {
    return { raw: text };
  }
}
