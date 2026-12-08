import crypto from 'crypto';
import { cookies } from 'next/headers';

export const ADMIN_COOKIE_NAME = 'thuhien_admin_session';
const SESSION_MAX_AGE_SEC = 12 * 60 * 60; // 12 hours

function getSessionSecret(): string {
  return process.env.SESSION_SECRET || process.env.ADMIN_SESSION_SECRET || 'thuhien_dev_secret_change_in_vercel_env';
}

export function verifyCredentials(username: string, password: string): boolean {
  const expectedUser = (process.env.ADMIN_USERNAME || 'admin').trim();
  if (username.trim() !== expectedUser) {
    return false;
  }

  const expectedHash = process.env.ADMIN_PASSWORD_HASH;
  const expectedSalt = process.env.ADMIN_PASSWORD_SALT || '';
  if (expectedHash) {
    const computed = crypto
      .createHash('sha256')
      .update(password.trim() + expectedSalt)
      .digest('hex');
    return crypto.timingSafeEqual(Buffer.from(computed), Buffer.from(expectedHash));
  }

  const plainPass = process.env.ADMIN_PASSWORD;
  if (plainPass) {
    const a = Buffer.from(password.trim());
    const b = Buffer.from(plainPass.trim());
    return a.length === b.length && crypto.timingSafeEqual(a, b);
  }

  // Fallback only in non-production local dev when env vars are not yet configured
  if (process.env.NODE_ENV !== 'production') {
    const devHash = '7880e57d1f3c390da434aa0b239ed21cf99946f056212a404079509cb3d5b42f';
    const computed = crypto
      .createHash('sha256')
      .update(password.trim() + 'thuhien_salt_secure_2026')
      .digest('hex');
    return computed === devHash;
  }

  return false;
}

export function signSessionToken(username: string): string {
  const payload = {
    u: username,
    exp: Date.now() + SESSION_MAX_AGE_SEC * 1000,
  };
  const encoded = Buffer.from(JSON.stringify(payload)).toString('base64url');
  const sig = crypto
    .createHmac('sha256', getSessionSecret())
    .update(encoded)
    .digest('base64url');
  return `${encoded}.${sig}`;
}

export function verifySessionToken(token: string | undefined | null): { username: string } | null {
  if (!token || !token.includes('.')) return null;
  const [encoded, sig] = token.split('.');
  if (!encoded || !sig) return null;

  const expectedSig = crypto
    .createHmac('sha256', getSessionSecret())
    .update(encoded)
    .digest('base64url');

  const sigBuf = Buffer.from(sig);
  const expBuf = Buffer.from(expectedSig);
  if (sigBuf.length !== expBuf.length || !crypto.timingSafeEqual(sigBuf, expBuf)) {
    return null;
  }

  try {
    const payload = JSON.parse(Buffer.from(encoded, 'base64url').toString('utf8')) as {
      u?: string;
      exp?: number;
    };
    if (!payload.u || !payload.exp || Date.now() > payload.exp) {
      return null;
    }
    return { username: payload.u };
  } catch {
    return null;
  }
}

export async function getAdminSession(): Promise<{ username: string } | null> {
  const cookieStore = await cookies();
  const token = cookieStore.get(ADMIN_COOKIE_NAME)?.value;
  return verifySessionToken(token);
}
