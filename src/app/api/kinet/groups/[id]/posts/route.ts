import { NextResponse } from 'next/server';
import { z } from 'zod';
import { attachKinetUidCookie, getKinetUserId } from '@/lib/server/kinetSession';
import { createRealPost } from '@/lib/server/kinetStore';

const CreatePostSchema = z.object({
  text: z.string().max(1500).optional(),
  attachment: z
    .object({
      id: z.string(),
      name: z.string(),
      sizeKb: z.number(),
      mime: z.string(),
      url: z.string(),
    })
    .optional(),
  attachments: z
    .array(
      z.object({
        id: z.string(),
        name: z.string(),
        sizeKb: z.number(),
        mime: z.string(),
        url: z.string(),
      })
    )
    .max(4)
    .optional(),
  poll: z
    .object({
      question: z.string().trim().min(2).max(160),
      options: z.array(z.string().trim().min(1).max(60)).min(2).max(4),
    })
    .optional(),
  prCard: z
    .object({
      exercise: z.string().trim().min(1).max(60),
      weight: z.string().trim().min(1).max(24),
      reps: z.string().trim().min(1).max(12),
    })
    .optional(),
  sticker: z
    .object({
      id: z.string().min(1).max(32),
      label: z.string().min(1).max(40),
      sub: z.string().max(60),
      emoji: z.string().min(1).max(8),
      color: z.string().min(4).max(20),
    })
    .optional(),
  replyTo: z
    .object({
      authorName: z.string().max(60),
      text: z.string().max(240),
    })
    .optional(),
});

export async function POST(
  req: Request,
  context: { params: Promise<{ id: string }> }
) {
  const { uid, isNew } = await getKinetUserId();
  const { id } = await context.params;
  try {
    const body = await req.json();
    const parsed = CreatePostSchema.safeParse(body);
    if (!parsed.success) {
      return NextResponse.json({ ok: false, error: 'Publicación inválida.' }, { status: 400 });
    }
    const d = parsed.data;
    if (
      !d.text?.trim() &&
      !d.attachment &&
      !(d.attachments && d.attachments.length > 0) &&
      !d.poll &&
      !d.prCard &&
      !d.sticker
    ) {
      return NextResponse.json({ ok: false, error: 'La publicación está vacía.' }, { status: 400 });
    }

    const result = createRealPost(uid, id, d);
    if (!result.ok) {
      return NextResponse.json({ ok: false, error: result.error }, { status: 404 });
    }
    const res = NextResponse.json(
      { ok: true, post: result.post, group: result.group },
      { status: 201 }
    );
    if (isNew) attachKinetUidCookie(res, uid);
    return res;
  } catch {
    return NextResponse.json({ ok: false, error: 'JSON inválido.' }, { status: 400 });
  }
}
