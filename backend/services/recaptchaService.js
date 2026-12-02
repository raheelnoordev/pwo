const VERIFY_URL = 'https://www.google.com/recaptcha/api/siteverify';

export function getRecaptchaSiteKey() {
  return String(process.env.RECAPTCHA_SITE_KEY || '').trim();
}

export function getRecaptchaSecretKey() {
  return String(process.env.RECAPTCHA_SECRET_KEY || '').trim();
}

export function isRecaptchaConfigured() {
  return Boolean(getRecaptchaSiteKey() && getRecaptchaSecretKey());
}

export async function verifyRecaptchaToken(token, remoteIp) {
  const secret = getRecaptchaSecretKey();
  const captchaToken = String(token || '').trim();

  if (!captchaToken) {
    return { success: false, message: 'Please complete the CAPTCHA before submitting.' };
  }
  if (!secret) {
    return { success: false, message: 'CAPTCHA is not configured on the server.' };
  }

  try {
    const body = new URLSearchParams({
      secret,
      response: captchaToken,
    });
    if (remoteIp) {
      body.set('remoteip', String(remoteIp));
    }

    const response = await fetch(VERIFY_URL, {
      method: 'POST',
      headers: { 'Content-Type': 'application/x-www-form-urlencoded' },
      body,
    });

    const data = await response.json();
    if (!data?.success) {
      return { success: false, message: 'CAPTCHA verification failed. Please try again.' };
    }

    return { success: true };
  } catch (err) {
    console.error('reCAPTCHA verify error:', err);
    return { success: false, message: 'Unable to verify CAPTCHA. Please try again.' };
  }
}
