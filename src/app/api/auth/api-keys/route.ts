import { NextRequest, NextResponse } from 'next/server';
import { getCurrentSession, createApiKeyForUser, revokeApiKey } from '@/lib/server/auth';
import { z } from 'zod';

const KeyCreateSchema = z.object({
  name: z.string().trim().min(2).max(40),
});

export async function POST(req: NextRequest) {
  const current = await getCurrentSession();
  if (!current) {
    return NextResponse.json({ ok: false, error: 'No autenticado' }, { status: 401 });
  }

  try {
    const body = await req.json();
    const parsed = KeyCreateSchema.safeParse(body);
    if (!parsed.success) {
      return NextResponse.json({ ok: false, error: 'Nombre de clave inválido' }, { status: 400 });
    }

    const created = createApiKeyForUser(current.user.id, parsed.data.name);
    if (!created) {
      return NextResponse.json({ ok: false, error: 'No se pudo generar la clave' }, { status: 500 });
    }

    return NextResponse.json({
      ok: true,
      keyId: created.keyId,
      keyString: created.keyString,
      message: 'Guarda esta clave ahora. Por seguridad, no volverá a mostrarse completa.',
    });
  } catch {
    return NextResponse.json({ ok: false, error: 'Error al procesar solicitud' }, { status: 500 });
  }
}

export async function DELETE(req: NextRequest) {
  const current = await getCurrentSession();
  if (!current) {
    return NextResponse.json({ ok: false, error: 'No autenticado' }, { status: 401 });
  }

  const { searchParams } = new URL(req.url);
  const keyId = searchParams.get('id');
  if (!keyId) {
    return NextResponse.json({ ok: false, error: 'ID de clave requerido' }, { status: 400 });
  }

  const revoked = revokeApiKey(current.user.id, keyId);
  return NextResponse.json({ ok: revoked });
}
