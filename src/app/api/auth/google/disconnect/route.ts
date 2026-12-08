import { NextResponse } from 'next/server';
import { getKinetUserId } from '@/lib/server/kinetSession';
import { updateProfile } from '@/lib/server/kinetStore';

export async function POST() {
  const { uid } = await getKinetUserId();
  const profile = updateProfile(uid, {
    provider: 'local',
    googleId: undefined,
    email: undefined,
  });
  return NextResponse.json({ ok: true, profile });
}
