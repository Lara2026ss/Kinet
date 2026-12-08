import { NextResponse } from 'next/server';
import { z } from 'zod';
import { attachKinetUidCookie, getKinetUserId } from '@/lib/server/kinetSession';
import { getOrCreateProfile, updateProfile } from '@/lib/server/kinetStore';

const PatchProfileSchema = z.object({
  name: z.string().trim().min(1).max(60).optional(),
  handle: z.string().trim().min(2).max(32).optional(),
  avatarUrl: z.string().max(500).nullable().optional(),
  goal: z.enum(['hypertrophy', 'strength', 'endurance', 'health']).optional(),
  level: z.enum(['beginner', 'intermediate', 'advanced']).optional(),
  daysPerWeek: z.union([z.literal(2), z.literal(3), z.literal(4), z.literal(5)]).optional(),
  equipment: z.enum(['full_gym', 'dumbbells', 'bodyweight']).optional(),
  bodyWeight: z.string().max(12).optional(),
  discoverySource: z.string().max(40).optional(),
});

export async function GET() {
  const { uid, isNew } = await getKinetUserId();
  const profile = getOrCreateProfile(uid);
  const res = NextResponse.json({ ok: true, profile });
  if (isNew) attachKinetUidCookie(res, uid);
  return res;
}

export async function PATCH(req: Request) {
  const { uid, isNew } = await getKinetUserId();
  try {
    const body = await req.json();
    const parsed = PatchProfileSchema.safeParse(body);
    if (!parsed.success) {
      return NextResponse.json(
        { ok: false, error: 'Datos de perfil inválidos.' },
        { status: 400 }
      );
    }

    const updated = updateProfile(uid, parsed.data);
    const res = NextResponse.json({ ok: true, profile: updated });
    if (isNew) attachKinetUidCookie(res, uid);
    return res;
  } catch {
    return NextResponse.json({ ok: false, error: 'JSON inválido.' }, { status: 400 });
  }
}
