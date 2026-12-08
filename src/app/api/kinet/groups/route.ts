import { NextResponse } from 'next/server';
import { z } from 'zod';
import { attachKinetUidCookie, getKinetUserId } from '@/lib/server/kinetSession';
import { createRealGroup, getOrCreateProfile, listGroupsForUser } from '@/lib/server/kinetStore';

const CreateGroupSchema = z.object({
  name: z.string().trim().min(2).max(48),
  topic: z.string().trim().max(120).optional().default(''),
  visibility: z.enum(['public', 'private']).optional().default('public'),
});

export async function GET() {
  const { uid, isNew } = await getKinetUserId();
  getOrCreateProfile(uid);
  const groups = listGroupsForUser(uid);
  const res = NextResponse.json({ ok: true, uid, groups });
  if (isNew) attachKinetUidCookie(res, uid);
  return res;
}

export async function POST(req: Request) {
  const { uid, isNew } = await getKinetUserId();
  try {
    const body = await req.json();
    const parsed = CreateGroupSchema.safeParse(body);
    if (!parsed.success) {
      return NextResponse.json(
        { ok: false, error: 'Nombre de grupo inválido (2–48 caracteres).' },
        { status: 400 }
      );
    }

    const group = createRealGroup(uid, parsed.data);
    const res = NextResponse.json({ ok: true, group }, { status: 201 });
    if (isNew) attachKinetUidCookie(res, uid);
    return res;
  } catch {
    return NextResponse.json({ ok: false, error: 'JSON inválido.' }, { status: 400 });
  }
}
