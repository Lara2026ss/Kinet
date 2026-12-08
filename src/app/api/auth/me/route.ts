import { NextResponse } from 'next/server';
import { getCurrentSession, getUserSessions } from '@/lib/server/auth';

export async function GET() {
  const current = await getCurrentSession();

  if (!current) {
    return NextResponse.json({ ok: false, user: null }, { status: 200 });
  }

  const { user, session } = current;
  const allSessions = getUserSessions(user.id);

  return NextResponse.json({
    ok: true,
    user: {
      id: user.id,
      email: user.email,
      name: user.name,
      role: user.role,
      avatarSeed: user.avatarSeed,
      createdAt: user.createdAt,
      isEmailVerified: user.isEmailVerified,
      preferences: user.preferences,
      apiKeys: user.apiKeys.map((k) => ({
        id: k.id,
        keyPrefix: k.keyPrefix,
        name: k.name,
        createdAt: k.createdAt,
      })),
    },
    currentSessionId: session.sessionId,
    sessions: allSessions.map((s) => ({
      sessionId: s.sessionId,
      ipAddress: s.ipAddress,
      userAgent: s.userAgent,
      lastActiveAt: s.lastActiveAt,
      isCurrent: s.sessionId === session.sessionId,
    })),
  });
}
