import type { IncomingMessage, ServerResponse } from 'node:http';
import {
  PayloadTooLargeError,
  clientIp,
  getMailConfig,
  htmlEscape,
  isRateLimited,
  isValidEmail,
  json,
  readBody,
  sendResendEmail,
} from './_resend';

interface ContactPayload {
  name?: unknown;
  email?: unknown;
  phone?: unknown;
  subject?: unknown;
  message?: unknown;
  website?: unknown; // honeypot
}

const asString = (value: unknown): string =>
  typeof value === 'string' ? value.trim() : '';

export default async function handler(
  req: IncomingMessage,
  res: ServerResponse,
): Promise<void> {
  if (req.method !== 'POST') {
    json(res, 405, { error: 'Method not allowed' });
    return;
  }

  let payload: ContactPayload;
  try {
    payload = JSON.parse((await readBody(req)) || '{}');
  } catch (err) {
    if (err instanceof PayloadTooLargeError) {
      json(res, 413, { error: 'Request body too large' });
    } else {
      json(res, 400, { error: 'Invalid JSON body' });
    }
    return;
  }

  if (asString(payload.website) !== '') {
    json(res, 200, { success: true });
    return;
  }

  if (isRateLimited(`contact:${clientIp(req)}`)) {
    json(res, 429, { error: 'Too many requests. Try again later.' });
    return;
  }

  const name = asString(payload.name);
  const email = asString(payload.email).toLowerCase();
  const phone = asString(payload.phone);
  const subject = asString(payload.subject) || 'New project inquiry';
  const message = asString(payload.message);

  if (!name) {
    json(res, 400, { error: 'Name is required' });
    return;
  }
  if (!isValidEmail(email)) {
    json(res, 400, { error: 'A valid email address is required' });
    return;
  }
  if (!message) {
    json(res, 400, { error: 'Message is required' });
    return;
  }

  const mailConfig = getMailConfig();
  if (!mailConfig) {
    json(res, 500, { error: 'Missing sender configuration' });
    return;
  }

  const safeName = htmlEscape(name);
  const safeEmail = htmlEscape(email);
  const safePhone = htmlEscape(phone || 'Not provided');
  const safeSubject = htmlEscape(subject);
  const safeMessage = htmlEscape(message).replace(/\n/g, '<br/>');
  const timestamp = new Date().toLocaleString('en-US', {
    dateStyle: 'medium',
    timeStyle: 'short',
  });

  try {
    const ownerRes = await sendResendEmail({
      to: mailConfig.ownerEmail,
      replyTo: email,
      subject: `Portfolio inquiry: ${subject} — ${name}`,
      text: `New contact form submission\n\nName: ${name}\nEmail: ${email}\nPhone: ${phone || 'Not provided'}\nSubject: ${subject}\nWhen: ${timestamp}\n\nMessage:\n${message}`,
      html: `
        <div style="font-family:Arial,Helvetica,sans-serif;background:#f5f5f5;padding:32px 16px;">
          <div style="max-width:560px;margin:0 auto;background:#ffffff;border-radius:16px;padding:32px;border:1px solid #e5e5e5;">
            <div style="font-size:12px;letter-spacing:2px;text-transform:uppercase;color:#737373;margin-bottom:16px;">New contact inquiry</div>
            <h1 style="color:#0d130d;font-size:20px;margin:0 0 16px;">${safeSubject}</h1>
            <table style="width:100%;font-size:14px;color:#404040;margin-bottom:20px;">
              <tr>
                <td style="padding:6px 0;color:#737373;">Name</td>
                <td style="padding:6px 0;text-align:right;font-weight:600;color:#0d130d;">${safeName}</td>
              </tr>
              <tr>
                <td style="padding:6px 0;color:#737373;">Email</td>
                <td style="padding:6px 0;text-align:right;font-weight:600;color:#0d130d;">${safeEmail}</td>
              </tr>
              <tr>
                <td style="padding:6px 0;color:#737373;">Phone</td>
                <td style="padding:6px 0;text-align:right;color:#0d130d;">${safePhone}</td>
              </tr>
              <tr>
                <td style="padding:6px 0;color:#737373;">When</td>
                <td style="padding:6px 0;text-align:right;color:#0d130d;">${timestamp}</td>
              </tr>
            </table>
            <div style="padding:16px;background:#f5f5f5;border-radius:12px;color:#0d130d;font-size:14px;line-height:1.6;">
              ${safeMessage}
            </div>
          </div>
        </div>`,
    });

    if (!ownerRes.ok) {
      const detail = await ownerRes.text();
      console.error('[resend] contact owner email rejected', ownerRes.status, detail);
      json(res, 502, {
        error: 'Failed to send message',
        detail: process.env.NODE_ENV === 'production' ? undefined : detail,
      });
      return;
    }

    const confirmRes = await sendResendEmail({
      to: email,
      subject: 'Thanks for reaching out — Anish Debnath',
      text: `Hi ${name},\n\nThanks for your message. I received your inquiry about "${subject}" and will get back to you shortly.\n\n— Anish Debnath`,
      html: `
        <div style="font-family:Arial,Helvetica,sans-serif;background:#f5f5f5;padding:32px 16px;">
          <div style="max-width:520px;margin:0 auto;background:#ffffff;border-radius:16px;padding:32px;border:1px solid #e5e5e5;">
            <div style="font-size:12px;letter-spacing:2px;text-transform:uppercase;color:#737373;margin-bottom:16px;">Anish Debnath</div>
            <h1 style="color:#0d130d;font-size:22px;margin:0 0 12px;">Message received</h1>
            <p style="color:#525252;font-size:15px;line-height:1.6;margin:0 0 20px;">
              Hi ${safeName}, thanks for reaching out. I got your message about "${safeSubject}" and will get back to you shortly.
            </p>
            <p style="color:#0d130d;font-size:15px;line-height:1.6;margin:0;">
              — Anish Debnath
            </p>
          </div>
        </div>`,
    });

    if (!confirmRes.ok) {
      const detail = await confirmRes.text();
      console.error('[resend] contact confirmation rejected', confirmRes.status, detail);
    }

    json(res, 200, { success: true });
  } catch (err) {
    const messageText = err instanceof Error ? err.message : 'Unknown error';
    console.error('[resend] contact send failed', messageText);
    json(res, 500, {
      error: 'Failed to send message',
      detail: process.env.NODE_ENV === 'production' ? undefined : messageText,
    });
  }
}
