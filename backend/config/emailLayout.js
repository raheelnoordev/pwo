const BRAND_GREEN = '#006837';
const BRAND_DARK = '#1f2937';
const SITE_URL = 'https://pwopak.org';

/**
 * Professional PWO-branded HTML email wrapper.
 * Works in Gmail, Outlook, and Roundcube.
 */
export function pwoEmailLayout({ title, preheader = '', bodyContent, ctaText, ctaUrl }) {
  const ctaBlock =
    ctaText && ctaUrl
      ? `<tr>
          <td style="padding:0 32px 32px;text-align:center;">
            <a href="${ctaUrl}" style="display:inline-block;background:${BRAND_GREEN};color:#ffffff;text-decoration:none;font-weight:bold;font-size:14px;padding:14px 28px;border-radius:8px;">${ctaText}</a>
          </td>
        </tr>`
      : '';

  return `<!DOCTYPE html>
<html lang="en">
<head>
  <meta charset="UTF-8" />
  <meta name="viewport" content="width=device-width, initial-scale=1.0" />
  <title>${title}</title>
</head>
<body style="margin:0;padding:0;background:#f1f5f9;font-family:Arial,Helvetica,sans-serif;color:#334155;">
  <span style="display:none;max-height:0;overflow:hidden;">${preheader}</span>
  <table role="presentation" width="100%" cellspacing="0" cellpadding="0" style="background:#f1f5f9;padding:24px 12px;">
    <tr>
      <td align="center">
        <table role="presentation" width="600" cellspacing="0" cellpadding="0" style="max-width:600px;width:100%;background:#ffffff;border-radius:16px;overflow:hidden;box-shadow:0 4px 24px rgba(0,0,0,0.08);">
          <!-- Header -->
          <tr>
            <td style="background:linear-gradient(135deg,${BRAND_GREEN} 0%,#004a25 100%);padding:28px 32px;text-align:center;">
              <div style="color:#ffffff;font-size:11px;letter-spacing:2px;text-transform:uppercase;opacity:0.9;margin-bottom:6px;">ادارہ برائے انسانی فلاح و بہبود</div>
              <div style="color:#ffffff;font-size:22px;font-weight:bold;letter-spacing:0.5px;">PEOPLE WELFARE ORGANIZATION</div>
              <div style="color:#bbf7d0;font-size:11px;margin-top:6px;">Registered Non-Profit · Section 42 · Pakistan</div>
            </td>
          </tr>
          <!-- Body -->
          <tr>
            <td style="padding:32px 32px 24px;font-size:15px;line-height:1.7;color:#475569;">
              ${bodyContent}
            </td>
          </tr>
          ${ctaBlock}
          <!-- Footer -->
          <tr>
            <td style="background:#f8fafc;padding:24px 32px;border-top:1px solid #e2e8f0;text-align:center;">
              <p style="margin:0 0 8px;font-size:12px;color:#64748b;">
                <strong style="color:${BRAND_DARK};">People Welfare Organization (PWO)</strong>
              </p>
              <p style="margin:0 0 8px;font-size:11px;color:#94a3b8;line-height:1.6;">
                First Floor, Building # 5B/4 Main Canal Road, Lahore 54000, Pakistan<br/>
                📞 042-36524848 &nbsp;|&nbsp; ✉️ info@pwopak.org
              </p>
              <p style="margin:12px 0 0;font-size:11px;">
                <a href="${SITE_URL}" style="color:${BRAND_GREEN};text-decoration:none;font-weight:bold;">pwopak.org</a>
              </p>
            </td>
          </tr>
        </table>
        <p style="margin:16px 0 0;font-size:10px;color:#94a3b8;text-align:center;">
          This is an automated message from People Welfare Organization. Please do not reply to this system email directly unless instructed.
        </p>
      </td>
    </tr>
  </table>
</body>
</html>`;
}

function infoRow(label, value) {
  return `<tr>
    <td style="padding:10px 14px;border-bottom:1px solid #e2e8f0;font-size:12px;color:#64748b;width:120px;vertical-align:top;"><strong>${label}</strong></td>
    <td style="padding:10px 14px;border-bottom:1px solid #e2e8f0;font-size:14px;color:#1e293b;">${value || '—'}</td>
  </tr>`;
}

export function contactAdminEmail(vars) {
  const { FullName, Email, Phone, Subject, Message } = vars;
  const bodyContent = `
    <h2 style="margin:0 0 8px;color:${BRAND_DARK};font-size:20px;">📩 New Contact Inquiry</h2>
    <p style="margin:0 0 20px;color:#64748b;font-size:14px;">A visitor submitted the contact form on <strong>pwopak.org</strong>. Please respond within 24 working hours.</p>
    <table role="presentation" width="100%" cellspacing="0" cellpadding="0" style="background:#f8fafc;border-radius:12px;border:1px solid #e2e8f0;margin-bottom:20px;">
      ${infoRow('Full Name', FullName)}
      ${infoRow('Email', `<a href="mailto:${Email}" style="color:${BRAND_GREEN};">${Email}</a>`)}
      ${infoRow('Phone / WhatsApp', Phone)}
      ${infoRow('Subject', Subject)}
      ${infoRow('Message', Message?.replace(/\n/g, '<br/>'))}
    </table>
    <p style="margin:0;font-size:13px;color:#64748b;">Reply directly to the visitor at <a href="mailto:${Email}" style="color:${BRAND_GREEN};font-weight:bold;">${Email}</a> or check the Admin Dashboard.</p>
  `;

  return {
    subject: `New Contact Form: ${Subject}`,
    html: pwoEmailLayout({
      title: `New Contact: ${Subject}`,
      preheader: `New inquiry from ${FullName} via pwopak.org`,
      bodyContent,
      ctaText: 'Open Admin Dashboard',
      ctaUrl: `${SITE_URL}/admin/contact-messages`,
    }),
  };
}

export function contactUserEmail(vars) {
  const { FullName, Email, Subject, Message } = vars;
  const bodyContent = `
    <h2 style="margin:0 0 8px;color:${BRAND_DARK};font-size:20px;">Thank You, ${FullName}!</h2>
    <p style="margin:0 0 16px;">We have received your message and truly appreciate you reaching out to the <strong>People Welfare Organization (PWO)</strong>.</p>
    <div style="background:#ecfdf5;border-left:4px solid ${BRAND_GREEN};padding:16px 20px;border-radius:0 8px 8px 0;margin-bottom:20px;">
      <p style="margin:0 0 6px;font-size:12px;color:#047857;font-weight:bold;text-transform:uppercase;letter-spacing:1px;">Your Inquiry</p>
      <p style="margin:0;font-size:15px;color:#065f46;font-weight:bold;">${Subject}</p>
    </div>
    <p style="margin:0 0 16px;">Our team will review your message and respond within <strong>24 working hours</strong> via email or WhatsApp.</p>
    <table role="presentation" width="100%" cellspacing="0" cellpadding="0" style="background:#f8fafc;border-radius:12px;border:1px solid #e2e8f0;margin-bottom:8px;">
      ${infoRow('Your Email', Email)}
      ${infoRow('Your Message', Message?.replace(/\n/g, '<br/>'))}
    </table>
    <p style="margin:16px 0 0;font-size:13px;color:#64748b;">
      Together we serve humanity. Thank you for supporting our mission across Pakistan.
    </p>
  `;

  return {
    subject: 'Thank You for Contacting PWO — We Received Your Message',
    html: pwoEmailLayout({
      title: 'Thank You - PWO',
      preheader: `We received your message about "${Subject}". Our team will respond shortly.`,
      bodyContent,
      ctaText: 'Visit Our Website',
      ctaUrl: SITE_URL,
    }),
  };
}

export function stripHtml(html) {
  return html.replace(/<[^>]+>/g, ' ').replace(/\s+/g, ' ').trim();
}
