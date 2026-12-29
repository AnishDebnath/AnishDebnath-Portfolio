import { config as loadEnv } from 'dotenv';
import { fileURLToPath } from 'node:url';
import type { IncomingMessage, ServerResponse } from 'node:http';

// Load .env from project root in local dev only.
// On Vercel env vars are injected directly by the platform.
if (process.env.NODE_ENV !== 'production') {
  loadEnv({ path: fileURLToPath(new URL('../.env', import.meta.url)) });
}

const RESEND_URL = 'https://api.resend.com/emails';
export const OWNER_NAME = 'Anish Debnath';

// Per-instance sliding-window rate limit (best-effort on serverless).
const RATE_LIMIT_MAX = 10;
const RATE_LIMIT_WINDOW_MS = 60 * 60 * 1000;
const rateHits = new Map<string, number[]>();

export function isRateLimited(key: string): boolean {
  const now = Date.now();
  const hits = (rateHits.get(key) ?? []).filter(
    (t) => now - t < RATE_LIMIT_WINDOW_MS,
  );
  if (hits.length >= RATE_LIMIT_MAX) {
    rateHits.set(key, hits);
    return true;
  }
  hits.push(now);
  rateHits.set(key, hits);
  return false;
}

export function clientIp(req: IncomingMessage): string {
  const fwd = req.headers['x-forwarded-for'];
  if (typeof fwd === 'string') {
    const parts = fwd
      .split(',')
      .map((s) => s.trim())
      .filter(Boolean);
    if (parts.length > 0) return parts[parts.length - 1];
  }
  return req.socket.remoteAddress ?? 'unknown';
}

export class PayloadTooLargeError extends Error {}

export function readBody(req: IncomingMessage): Promise<string> {
  return new Promise((resolve, reject) => {
    let data = '';
    req.on('data', (chunk: Buffer) => {
      data += chunk.toString('utf8');
      if (data.length > 10_000) {
        reject(new PayloadTooLargeError('Request body too large'));
        req.destroy();
      }
    });
    req.on('end', () => resolve(data));
    req.on('error', reject);
  });
}

export function isValidEmail(email: string): boolean {
  return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email);
}

export function htmlEscape(value: string): string {
  return value
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;')
    .replace(/'/g, '&#39;');
}

export function getMailConfig(): { fromEmail: string; ownerEmail: string } | null {
  const fromEmail = process.env.RESEND_FROM_EMAIL?.trim();
  if (!fromEmail) return null;
  const ownerEmail = process.env.OWNER_EMAIL?.trim() || fromEmail;
  return { fromEmail, ownerEmail };
}

export async function sendResendEmail(options: {
  to: string;
  replyTo?: string;
  subject: string;
  text: string;
  html: string;
}): Promise<Response> {
  const apiKey = process.env.RESEND_API_KEY;
  if (!apiKey) {
    throw new Error('Missing RESEND_API_KEY env var');
  }

  const fromEmail = process.env.RESEND_FROM_EMAIL?.trim() ?? '';

  const body: Record<string, unknown> = {
    from: `${OWNER_NAME} <${fromEmail}>`,
    to: [options.to],
    subject: options.subject,
    text: options.text,
    html: options.html,
  };

  if (options.replyTo) {
    body.reply_to = options.replyTo;
  }

  return fetch(RESEND_URL, {
    method: 'POST',
    headers: {
      Authorization: `Bearer ${apiKey}`,
      'Content-Type': 'application/json',
    },
    body: JSON.stringify(body),
  });
}

export function json(
  res: ServerResponse,
  status: number,
  payload: Record<string, unknown>,
): void {
  res.statusCode = status;
  res.setHeader('Content-Type', 'application/json');
  res.end(JSON.stringify(payload));
}
