import crypto from 'node:crypto';
import { NextResponse } from 'next/server';
import { resolveAppOrigin } from '@/lib/server/kinetSession';

export async function GET(req: Request) {
  const origin = resolveAppOrigin(req);
  const clientId = process.env.GOOGLE_CLIENT_ID?.trim();
  const clientSecret = process.env.GOOGLE_CLIENT_SECRET?.trim();

  if (!clientId || !clientSecret) {
    return NextResponse.redirect(`${origin}/?google_setup=required`);
  }

  const state = crypto.randomBytes(16).toString('hex');
  const redirectUri = `${origin}/api/auth/google/callback`;

  const authUrl = new URL('https://accounts.google.com/o/oauth2/v2/auth');
  authUrl.searchParams.set('client_id', clientId);
  authUrl.searchParams.set('redirect_uri', redirectUri);
  authUrl.searchParams.set('response_type', 'code');
  authUrl.searchParams.set('scope', 'openid email profile');
  authUrl.searchParams.set('access_type', 'offline');
  authUrl.searchParams.set('prompt', 'select_account');
  authUrl.searchParams.set('state', state);

  const res = NextResponse.redirect(authUrl.toString());
  const isProd = process.env.NODE_ENV === 'production';
  res.headers.append(
    'Set-Cookie',
    `kinet_oauth_state=${state}; Path=/; HttpOnly; SameSite=Lax; Max-Age=600${isProd ? '; Secure' : ''}`
  );
  return res;
}
