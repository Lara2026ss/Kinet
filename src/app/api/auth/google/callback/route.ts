import { cookies } from 'next/headers';
import { NextResponse } from 'next/server';
import { attachKinetUidCookie, getKinetUserId, resolveAppOrigin } from '@/lib/server/kinetSession';
import { upsertGoogleProfile } from '@/lib/server/kinetStore';

export async function GET(req: Request) {
  const url = new URL(req.url);
  const origin = resolveAppOrigin(req);
  const code = url.searchParams.get('code');
  const state = url.searchParams.get('state');
  const errorParam = url.searchParams.get('error');

  if (errorParam || !code) {
    return NextResponse.redirect(`${origin}/?google_error=cancelled`);
  }

  const cookieStore = await cookies();
  const expectedState = cookieStore.get('kinet_oauth_state')?.value;
  if (!expectedState || expectedState !== state) {
    return NextResponse.redirect(`${origin}/?google_error=invalid_state`);
  }

  const clientId = process.env.GOOGLE_CLIENT_ID?.trim();
  const clientSecret = process.env.GOOGLE_CLIENT_SECRET?.trim();
  if (!clientId || !clientSecret) {
    return NextResponse.redirect(`${origin}/?google_setup=required`);
  }

  try {
    const redirectUri = `${origin}/api/auth/google/callback`;
    const tokenRes = await fetch('https://oauth2.googleapis.com/token', {
      method: 'POST',
      headers: { 'Content-Type': 'application/x-www-form-urlencoded' },
      body: new URLSearchParams({
        code,
        client_id: clientId,
        client_secret: clientSecret,
        redirect_uri: redirectUri,
        grant_type: 'authorization_code',
      }),
    });

    if (!tokenRes.ok) {
      return NextResponse.redirect(`${origin}/?google_error=token_exchange`);
    }

    const tokenData = (await tokenRes.json()) as { access_token?: string };
    if (!tokenData.access_token) {
      return NextResponse.redirect(`${origin}/?google_error=no_token`);
    }

    const userRes = await fetch('https://www.googleapis.com/oauth2/v3/userinfo', {
      headers: { Authorization: `Bearer ${tokenData.access_token}` },
    });

    if (!userRes.ok) {
      return NextResponse.redirect(`${origin}/?google_error=userinfo`);
    }

    const info = (await userRes.json()) as {
      sub: string;
      email?: string;
      name?: string;
      picture?: string;
    };

    const { uid } = await getKinetUserId();
    const profile = upsertGoogleProfile({
      currentUid: uid,
      googleId: info.sub,
      email: info.email ?? '',
      name: info.name ?? 'Atleta Kinet',
      picture: info.picture ?? null,
    });

    const res = NextResponse.redirect(`${origin}/?google_connected=1`);
    attachKinetUidCookie(res, profile.id);
    res.headers.append(
      'Set-Cookie',
      'kinet_oauth_state=; Path=/; HttpOnly; SameSite=Lax; Max-Age=0'
    );
    return res;
  } catch {
    return NextResponse.redirect(`${origin}/?google_error=network`);
  }
}
