import { NextResponse } from 'next/server';
import { attachKinetUidCookie, getKinetUserId } from '@/lib/server/kinetSession';
import { leaveOrDeleteGroup } from '@/lib/server/kinetStore';

export async function DELETE(
  _req: Request,
  context: { params: Promise<{ id: string }> }
) {
  const { uid, isNew } = await getKinetUserId();
  const { id } = await context.params;
  const result = leaveOrDeleteGroup(uid, id);
  if (!result.ok) {
    return NextResponse.json({ ok: false, error: 'Grupo no encontrado.' }, { status: 404 });
  }
  const res = NextResponse.json({ ok: true, deleted: result.deleted });
  if (isNew) attachKinetUidCookie(res, uid);
  return res;
}
