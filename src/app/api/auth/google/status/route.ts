import { NextResponse } from 'next/server';
import { resolveAppOrigin } from '@/lib/server/kinetSession';

export async function GET(req: Request) {
  const origin = resolveAppOrigin(req);
  const clientId = process.env.GOOGLE_CLIENT_ID?.trim();
  const clientSecret = process.env.GOOGLE_CLIENT_SECRET?.trim();
  return NextResponse.json({
    ok: true,
    configured: Boolean(clientId && clientSecret),
    redirectUri: `${origin}/api/auth/google/callback`,
  });
}
