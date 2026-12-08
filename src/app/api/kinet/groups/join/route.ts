import { NextResponse } from 'next/server';
import { z } from 'zod';
import { attachKinetUidCookie, getKinetUserId } from '@/lib/server/kinetSession';
import { joinRealGroup } from '@/lib/server/kinetStore';

const JoinGroupSchema = z.object({
  inviteCode: z.string().trim().min(3).max(24).optional(),
  groupId: z.string().trim().min(3).max(48).optional(),
});

export async function POST(req: Request) {
  const { uid, isNew } = await getKinetUserId();
  try {
    const body = await req.json();
    const parsed = JoinGroupSchema.safeParse(body);
    if (!parsed.success || (!parsed.data.inviteCode && !parsed.data.groupId)) {
      return NextResponse.json(
        { ok: false, error: 'Ingresa un código de invitación válido.' },
        { status: 400 }
      );
    }
    const result = joinRealGroup(uid, parsed.data);
    if (!result.ok) {
      return NextResponse.json({ ok: false, error: result.error }, { status: 404 });
    }
    const res = NextResponse.json({ ok: true, group: result.group });
    if (isNew) attachKinetUidCookie(res, uid);
    return res;
  } catch {
    return NextResponse.json({ ok: false, error: 'JSON inválido.' }, { status: 400 });
  }
}
