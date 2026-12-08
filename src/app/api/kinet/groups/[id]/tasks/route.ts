import { NextResponse } from 'next/server';
import { z } from 'zod';
import { attachKinetUidCookie, getKinetUserId } from '@/lib/server/kinetSession';
import { mutateGroupTasks } from '@/lib/server/kinetStore';

const TaskActionSchema = z.discriminatedUnion('type', [
  z.object({
    type: z.literal('add'),
    title: z.string().trim().min(1).max(200),
    meta: z.string().trim().max(48).optional(),
  }),
  z.object({
    type: z.literal('toggle'),
    taskId: z.string().min(1).max(64),
  }),
  z.object({
    type: z.literal('delete'),
    taskId: z.string().min(1).max(64),
  }),
]);

export async function POST(
  req: Request,
  context: { params: Promise<{ id: string }> }
) {
  const { uid, isNew } = await getKinetUserId();
  const { id } = await context.params;
  try {
    const body = await req.json();
    const parsed = TaskActionSchema.safeParse(body);
    if (!parsed.success) {
      return NextResponse.json({ ok: false, error: 'Acción de tarea inválida.' }, { status: 400 });
    }
    const result = mutateGroupTasks(uid, id, parsed.data);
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
