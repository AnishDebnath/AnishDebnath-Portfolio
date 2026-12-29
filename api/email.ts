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

interface JoinPayload {
  email?: unknown;
  website?: unknown; // honeypot
}

export default async function handler(
  req: IncomingMessage,
  res: ServerResponse,
): Promise<void> {
  if (req.method !== 'POST') {
    json(res, 405, { error: 'Method not allowed' });
    return;
  }

  let payload: JoinPayload;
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

  if (typeof payload.website === 'string' && payload.website.trim() !== '') {
    json(res, 200, { success: true });
    return;
  }

  if (isRateLimited(`join:${clientIp(req)}`)) {
    json(res, 429, { error: 'Too many requests. Try again later.' });
    return;
  }

  const subscriberEmail =
    typeof payload.email === 'string' ? payload.email.trim().toLowerCase() : '';

  if (!isValidEmail(subscriberEmail)) {
    json(res, 400, { error: 'A valid email address is required' });
    return;
  }

  const mailConfig = getMailConfig();
  if (!mailConfig) {
    json(res, 500, { error: 'Missing sender configuration' });
    return;
  }

  const safeEmail = htmlEscape(subscriberEmail);
  const safeFrom = htmlEscape(mailConfig.fromEmail);
  const timestamp = new Date().toLocaleString('en-US', {
    dateStyle: 'medium',
    timeStyle: 'short',
  });

  try {
    const confirmRes = await sendResendEmail({
      to: subscriberEmail,
      subject: 'You are on the list — Anish Debnath',
      text: `Hi,\n\nThank you for joining my updates list. You will be the first to know when my new portfolio goes live.\n\n— Anish Debnath`,
      html: `
        <div style="font-family:Arial,Helvetica,sans-serif;background:#f5f5f5;padding:32px 16px;">
          <div style="max-width:520px;margin:0 auto;background:#ffffff;border-radius:16px;padding:32px;border:1px solid #e5e5e5;">
            <div style="font-size:12px;letter-spacing:2px;text-transform:uppercase;color:#737373;margin-bottom:16px;">Anish Debnath</div>
            <h1 style="color:#0d130d;font-size:22px;margin:0 0 12px;">You are on the list</h1>
            <p style="color:#525252;font-size:15px;line-height:1.6;margin:0 0 20px;">
              Thanks for joining. You will be the first to know when my new portfolio goes live.
            </p>
            <p style="color:#0d130d;font-size:15px;line-height:1.6;margin:0;">
              — Anish Debnath<br/>
              <a href="mailto:${safeFrom}" style="color:#f2512d;text-decoration:none;">${safeFrom}</a>
            </p>
          </div>
        </div>`,
    });

    if (!confirmRes.ok) {
      const detail = await confirmRes.text();
      console.error('[resend] confirmation rejected', confirmRes.status, detail);
      json(res, 502, {
        error: 'Failed to send confirmation email',
        detail: process.env.NODE_ENV === 'production' ? undefined : detail,
      });
      return;
    }

    const notifyRes = await sendResendEmail({
      to: mailConfig.ownerEmail,
      subject: `New subscriber joined: ${subscriberEmail}`,
      text: `A person just joined your updates list.\n\nEmail: ${subscriberEmail}\nWhen:  ${timestamp}\n\n— join form, coming-soon page`,
      html: `
        <div style="font-family:Arial,Helvetica,sans-serif;background:#f5f5f5;padding:32px 16px;">
          <div style="max-width:520px;margin:0 auto;background:#ffffff;border-radius:16px;padding:32px;border:1px solid #e5e5e5;">
            <div style="font-size:12px;letter-spacing:2px;text-transform:uppercase;color:#737373;margin-bottom:16px;">New join notification</div>
            <h1 style="color:#0d130d;font-size:20px;margin:0 0 16px;">A person joined your updates list</h1>
            <table style="width:100%;font-size:14px;color:#404040;">
              <tr>
                <td style="padding:6px 0;color:#737373;">Email</td>
                <td style="padding:6px 0;text-align:right;font-weight:600;color:#0d130d;">${safeEmail}</td>
              </tr>
              <tr>
                <td style="padding:6px 0;color:#737373;">When</td>
                <td style="padding:6px 0;text-align:right;font-weight:600;color:#0d130d;">${timestamp}</td>
              </tr>
            </table>
          </div>
        </div>`,
    });

    if (!notifyRes.ok) {
      const detail = await notifyRes.text();
      console.error('[resend] notification rejected', notifyRes.status, detail);
    }

    json(res, 200, { success: true });
  } catch (err) {
    const message = err instanceof Error ? err.message : 'Unknown error';
    console.error('[resend] send failed', message);
    json(res, 500, {
      error: 'Failed to send emails',
      detail: process.env.NODE_ENV === 'production' ? undefined : message,
    });
  }
}
