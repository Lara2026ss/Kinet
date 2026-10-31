import { NextResponse } from 'next/server';
import { getCurrentSession, terminateSession, COOKIE_NAME } from '@/lib/server/auth';

export async function POST() {
  const current = await getCurrentSession();
  if (current?.session) {
    terminateSession(current.session.sessionId);
  }

  const res = NextResponse.json({ ok: true, message: 'Sesión finalizada exitosamente' });
  res.cookies.delete(COOKIE_NAME);
  return res;
}
