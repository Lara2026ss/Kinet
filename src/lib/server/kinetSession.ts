import crypto from 'node:crypto';
import { cookies } from 'next/headers';

export const KINET_UID_COOKIE = 'kinet_uid_v1';

export async function getKinetUserId(): Promise<{ uid: string; isNew: boolean }> {
  const store = await cookies();
  const existing = store.get(KINET_UID_COOKIE)?.value;
  if (existing && /^[a-zA-Z0-9_-]{8,64}$/.test(existing)) {
    return { uid: existing, isNew: false };
  }
  const uid = `usr_${crypto.randomBytes(10).toString('hex')}`;
  return { uid, isNew: true };
}

export function attachKinetUidCookie(res: Response, uid: string) {
  const isProd = process.env.NODE_ENV === 'production';
  const maxAge = 60 * 60 * 24 * 365;
  const cookieVal = `${KINET_UID_COOKIE}=${uid}; Path=/; HttpOnly; SameSite=Lax; Max-Age=${maxAge}${isProd ? '; Secure' : ''}`;
  res.headers.append('Set-Cookie', cookieVal);
}

/**
 * Resolves the public origin behind Render / reverse proxies.
 */
export function resolveAppOrigin(req: Request): string {
  const explicit =
    process.env.NEXT_PUBLIC_APP_URL?.trim() ||
    process.env.RENDER_EXTERNAL_URL?.trim();
  if (explicit) return explicit.replace(/\/+$/, '');

  const proto = req.headers.get('x-forwarded-proto')?.split(',')[0]?.trim();
  const host = req.headers.get('x-forwarded-host')?.split(',')[0]?.trim() || req.headers.get('host');
  if (proto && host) return `${proto}://${host}`;
  return new URL(req.url).origin;
}
