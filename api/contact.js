import {cleanText, readJsonBody, RequestError, respond} from '../server/http.js';

function escapeHtml(value) {
  return String(value).replace(/[&<>"']/g, (character) => ({
    '&': '&amp;',
    '<': '&lt;',
    '>': '&gt;',
    '"': '&quot;',
    "'": '&#39;',
  })[character]);
}

const emailBrandHeader = `
<tr>
  <td style="padding:24px 28px;background:#0b1f33;border-bottom:4px solid #06b6d4;">
    <table role="presentation" cellspacing="0" cellpadding="0">
      <tr>
        <td style="padding-right:14px;vertical-align:middle;">
          <img src="https://aurzivo.com/aurzivo-mark.svg" alt="AURZIVO logo" width="44" height="44" style="display:block;width:44px;height:44px;border:0;border-radius:10px;" />
        </td>
        <td style="vertical-align:middle;">
          <div style="color:#ffffff;font-size:20px;font-weight:700;letter-spacing:2px;">AURZIVO</div>
          <div style="margin-top:5px;color:#cbd5e1;font-size:13px;">Digital &amp; Energy Solutions</div>
        </td>
      </tr>
    </table>
  </td>
</tr>`;

export default async function handler(req, res, environment) {
  const runtimeEnv = environment || process.env;

  if (req.method !== 'POST') {
    res.setHeader('Allow', 'POST');
    return respond(res, 405, {error: 'Only POST requests are accepted.'});
  }

  let body;
  try {
    body = await readJsonBody(req);
  } catch (error) {
    if (error instanceof RequestError) {
      return respond(res, error.status, {error: error.message});
    }
    throw error;
  }

  if (cleanText(body.faxNumber, 200) || cleanText(body.companyWebsite, 200)) {
    return respond(res, 400, {error: 'Unable to process this enquiry.'});
  }

  const name = cleanText(body.name, 100);
  const email = cleanText(body.email, 254);
  const phone = cleanText(body.phone, 40);
  const division = cleanText(body.division, 40);
  const service = cleanText(body.service, 120);
  const city = cleanText(body.city, 100);
  const propertyType = cleanText(body.propertyType, 80);
  const capacity = cleanText(body.capacity, 40);
  const message = cleanText(body.message, 4000);

  if (!name || (email && !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) || !service || !message) {
    return respond(res, 400, {error: 'Please provide a name, valid email if supplied, enquiry type, and message.'});
  }

  const apiKey = runtimeEnv.RESEND_API_KEY;
  const from = runtimeEnv.CONTACT_FROM_EMAIL;
  const to = runtimeEnv.CONTACT_TO_EMAIL;

  if (!apiKey || !from || !to) {
    return respond(res, 503, {error: 'Enquiry email is not configured yet. Please contact AURZIVO on WhatsApp.'});
  }

  const text = [
    'New enquiry from the AURZIVO website',
    '',
    `Name: ${name}`,
    `Email: ${email || 'Not provided'}`,
    `Phone / WhatsApp: ${phone || 'Not provided'}`,
    `Division: ${division || 'Not specified'}`,
    `Interested in: ${service}`,
    ...(city ? [`City: ${city}`] : []),
    ...(propertyType ? [`Property type: ${propertyType}`] : []),
    ...(capacity ? [`Required solar capacity: ${capacity}`] : []),
    '',
    'Message:',
    message,
  ].join('\n');

  const details = [
    ['Name', name],
    ['Email', email || 'Not provided'],
    ['Phone / WhatsApp', phone || 'Not provided'],
    ['Division', division || 'Not specified'],
    ['Interested in', service],
    ...(city ? [['City', city]] : []),
    ...(propertyType ? [['Property type', propertyType]] : []),
    ...(capacity ? [['Required solar capacity', capacity]] : []),
  ];
  const detailRows = details.map(([label, value]) => `
    <tr>
      <td style="padding:12px 14px;color:#64748b;font-size:13px;border-bottom:1px solid #e2e8f0;vertical-align:top;">${escapeHtml(label)}</td>
      <td style="padding:12px 14px;color:#0f172a;font-size:14px;font-weight:600;border-bottom:1px solid #e2e8f0;vertical-align:top;">${escapeHtml(value)}</td>
    </tr>`).join('');
  const replyButton = email
    ? `<a href="mailto:${escapeHtml(email)}" style="display:inline-block;padding:11px 18px;background:#0e7490;color:#ffffff;text-decoration:none;border-radius:6px;font-size:14px;font-weight:600;">Reply to customer</a>`
    : '';
  const html = `<!doctype html>
<html lang="en">
  <body style="margin:0;padding:24px 12px;background:#f1f5f9;font-family:Arial,Helvetica,sans-serif;color:#0f172a;">
    <table role="presentation" width="100%" cellspacing="0" cellpadding="0" style="max-width:640px;margin:0 auto;background:#ffffff;border:1px solid #e2e8f0;border-radius:12px;overflow:hidden;">
      ${emailBrandHeader}
      <tr>
        <td style="padding:28px;">
          <div style="color:#0e7490;font-size:12px;font-weight:700;letter-spacing:1px;text-transform:uppercase;">Website enquiry</div>
          <h1 style="margin:8px 0 6px;font-size:24px;line-height:1.3;color:#0f172a;">New customer enquiry</h1>
          <p style="margin:0 0 22px;color:#64748b;font-size:14px;line-height:1.6;">A customer has sent an enquiry through the AURZIVO website.</p>
          <table role="presentation" width="100%" cellspacing="0" cellpadding="0" style="border:1px solid #e2e8f0;border-radius:8px;border-spacing:0;">
            ${detailRows}
          </table>
          <h2 style="margin:24px 0 10px;font-size:16px;color:#0f172a;">Customer message</h2>
          <div style="padding:16px;background:#f8fafc;border-left:3px solid #06b6d4;border-radius:4px;color:#334155;font-size:14px;line-height:1.7;white-space:pre-wrap;overflow-wrap:anywhere;">${escapeHtml(message)}</div>
          ${replyButton ? `<div style="margin-top:22px;">${replyButton}</div>` : ''}
        </td>
      </tr>
      <tr>
        <td style="padding:16px 28px;background:#f8fafc;border-top:1px solid #e2e8f0;color:#64748b;font-size:12px;">Sent automatically from <a href="https://aurzivo.com" style="color:#0e7490;text-decoration:none;">aurzivo.com</a></td>
      </tr>
    </table>
  </body>
</html>`;

  let providerResponse;
  try {
    providerResponse = await fetch('https://api.resend.com/emails', {
      method: 'POST',
      headers: {
        Authorization: `Bearer ${apiKey}`,
        'Content-Type': 'application/json',
      },
      body: JSON.stringify({
        from,
        to: [to],
        ...(email ? {reply_to: email} : {}),
        subject: `New AURZIVO enquiry: ${service}`,
        text,
        html,
      }),
    });
  } catch {
    return respond(res, 502, {error: 'Email delivery is temporarily unavailable. Please try again or contact AURZIVO on WhatsApp.'});
  }

  if (!providerResponse.ok) {
    const errorPayload = await providerResponse.json().catch(() => null);
    const providerMessage = errorPayload && typeof errorPayload === 'object'
      ? cleanText(errorPayload.message, 300)
      : '';
    if (providerResponse.status === 401) {
      return respond(res, 502, {error: 'Resend rejected the API key. Check that RESEND_API_KEY is active and copied correctly.'});
    }
    if (providerResponse.status === 403 || providerResponse.status === 422) {
      const details = providerMessage ? ` Resend details: ${providerMessage}` : '';
      return respond(res, 502, {error: `Resend rejected the sender.${details} Confirm the sender domain is verified in the same Resend workspace as RESEND_API_KEY.`});
    }
    if (providerResponse.status === 400) {
      const details = providerMessage ? ` Resend details: ${providerMessage}` : '';
      return respond(res, 502, {error: `Resend rejected the email details.${details} Check CONTACT_FROM_EMAIL and CONTACT_TO_EMAIL.`});
    }
    if (providerResponse.status === 429) {
      return respond(res, 502, {error: 'Resend rate limit reached. Please wait a moment and try again.'});
    }
    return respond(res, 502, {error: 'Resend could not deliver the enquiry. Please try again later or contact AURZIVO on WhatsApp.'});
  }

  if (email) {
    const confirmationText = [
      `Hi ${name},`,
      '',
      'Thank you for contacting AURZIVO. We have received your enquiry, and our team will contact you soon.',
      '',
      `Enquiry type: ${service}`,
      '',
      'AURZIVO',
      'https://aurzivo.com',
    ].join('\n');
    const confirmationHtml = `<!doctype html>
<html lang="en">
  <body style="margin:0;padding:24px 12px;background:#f1f5f9;font-family:Arial,Helvetica,sans-serif;color:#0f172a;">
    <table role="presentation" width="100%" cellspacing="0" cellpadding="0" style="max-width:600px;margin:0 auto;background:#ffffff;border:1px solid #e2e8f0;border-radius:12px;overflow:hidden;">
      ${emailBrandHeader}
      <tr>
        <td style="padding:30px 28px;">
          <h1 style="margin:0 0 16px;font-size:24px;line-height:1.3;color:#0f172a;">Thanks for reaching out, ${escapeHtml(name)}!</h1>
          <p style="margin:0 0 14px;color:#334155;font-size:15px;line-height:1.7;">We have received your enquiry about <strong>${escapeHtml(service)}</strong>.</p>
          <p style="margin:0;color:#334155;font-size:15px;line-height:1.7;">Our team will review your details and contact you soon.</p>
          <p style="margin:24px 0 0;color:#334155;font-size:14px;line-height:1.7;">Regards,<br><strong>AURZIVO</strong></p>
        </td>
      </tr>
      <tr>
        <td style="padding:16px 28px;background:#f8fafc;border-top:1px solid #e2e8f0;color:#64748b;font-size:12px;">This is an automatic confirmation from <a href="https://aurzivo.com" style="color:#0e7490;text-decoration:none;">aurzivo.com</a>.</td>
      </tr>
    </table>
  </body>
</html>`;

    try {
      const confirmationResponse = await fetch('https://api.resend.com/emails', {
        method: 'POST',
        headers: {
          Authorization: `Bearer ${apiKey}`,
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({
          from,
          to: [email],
          reply_to: to,
          subject: 'We received your enquiry - AURZIVO',
          text: confirmationText,
          html: confirmationHtml,
        }),
      });

      if (!confirmationResponse.ok) {
        return respond(res, 200, {
          message: 'Your enquiry was received, but we could not send a confirmation email. Our team will contact you soon.',
          confirmationSent: false,
        });
      }
    } catch {
      return respond(res, 200, {
        message: 'Your enquiry was received, but we could not send a confirmation email. Our team will contact you soon.',
        confirmationSent: false,
      });
    }

    return respond(res, 200, {
      message: 'Thanks for contacting AURZIVO. We received your enquiry and sent you a confirmation email. Our team will contact you soon.',
      confirmationSent: true,
    });
  }

  return respond(res, 200, {
    message: 'Thanks for contacting AURZIVO. Your enquiry has been sent. Our team will contact you soon.',
    confirmationSent: false,
  });
}
