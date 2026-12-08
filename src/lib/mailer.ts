import nodemailer from 'nodemailer';

const RATE_LIMIT_WINDOW_MS = 60 * 1000;
const MAX_REQUESTS_PER_WINDOW = 20;
const ipRequests = new Map<string, number[]>();

export function isRateLimited(ip: string): boolean {
  const now = Date.now();
  const recent = (ipRequests.get(ip) || []).filter((ts) => now - ts < RATE_LIMIT_WINDOW_MS);
  if (recent.length >= MAX_REQUESTS_PER_WINDOW) {
    ipRequests.set(ip, recent);
    return true;
  }
  recent.push(now);
  ipRequests.set(ip, recent);
  return false;
}

export function isForbiddenHost(host: string): boolean {
  const h = String(host || '').toLowerCase().trim();
  if (!h) return true;
  if (h === 'localhost' || h === '127.0.0.1' || h === '::1' || h === '0.0.0.0') return true;
  if (h.startsWith('10.') || h.startsWith('192.168.') || h.startsWith('169.254.')) return true;
  if (/^172\.(1[6-9]|2[0-9]|3[0-1])\./.test(h)) return true;
  if (h.includes('metadata.google.internal')) return true;
  return false;
}

export function sanitizeHeader(val: string): string {
  return String(val || '').replace(/[\r\n\x00-\x1F]/g, ' ').trim();
}

export function isValidEmail(email: string): boolean {
  return /^[a-zA-Z0-9.!#$%&'*+/=?^_`{|}~-]+@[a-zA-Z0-9-]+(?:\.[a-zA-Z0-9-]+)+$/.test(email.trim());
}

export async function sendNotificationMail(params: {
  to?: string;
  subject: string;
  html: string;
}): Promise<{ ok: boolean; error?: string }> {
  const host = process.env.SMTP_HOST || 'smtp.gmail.com';
  const port = Number(process.env.SMTP_PORT) || 465;
  const user = process.env.SMTP_USER;
  const pass = process.env.SMTP_PASS;

  if (!user || !pass) {
    return { ok: false, error: 'SMTP chưa được cấu hình trên server (SMTP_USER / SMTP_PASS).' };
  }
  if (isForbiddenHost(host)) {
    return { ok: false, error: 'SMTP host không hợp lệ (Anti-SSRF).' };
  }

  const recipient = sanitizeHeader(params.to || process.env.ADMIN_NOTIFY_EMAIL || user);
  if (!isValidEmail(recipient)) {
    return { ok: false, error: 'Email người nhận không hợp lệ.' };
  }

  const transporter = nodemailer.createTransport({
    host,
    port,
    secure: port === 465,
    auth: { user, pass: pass.replace(/\s+/g, '') },
    connectionTimeout: 10000,
    greetingTimeout: 8000,
    socketTimeout: 15000,
  });

  await transporter.sendMail({
    from: `"Thu Hiền - Cùng Mẹ Hiểu Con" <${user}>`,
    to: recipient,
    subject: sanitizeHeader(params.subject),
    html: params.html,
  });

  return { ok: true };
}
