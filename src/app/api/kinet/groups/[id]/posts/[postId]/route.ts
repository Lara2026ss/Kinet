import { NextResponse } from 'next/server';
import { z } from 'zod';
import { attachKinetUidCookie, getKinetUserId } from '@/lib/server/kinetSession';
import { mutateRealPost } from '@/lib/server/kinetStore';

const PostActionSchema = z.discriminatedUnion('type', [
  z.object({ type: z.literal('react'), emoji: z.string().min(1).max(8) }),
  z.object({ type: z.literal('vote'), optionId: z.string().min(1).max(64) }),
  z.object({ type: z.literal('pin') }),
  z.object({ type: z.literal('comment'), text: z.string().trim().min(1).max(500) }),
  z.object({ type: z.literal('clear_group_files') }),
]);

export async function PATCH(
  req: Request,
  context: { params: Promise<{ id: string; postId: string }> }
) {
  const { uid, isNew } = await getKinetUserId();
  const { id, postId } = await context.params;
  try {
    const body = await req.json();
    const parsed = PostActionSchema.safeParse(body);
    if (!parsed.success) {
      return NextResponse.json({ ok: false, error: 'Acción inválida.' }, { status: 400 });
    }
    const result = mutateRealPost(uid, id, postId, parsed.data);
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
