import { NextRequest, NextResponse } from 'next/server';
import { generatePasswordResetToken } from '@/lib/server/auth';
import { z } from 'zod';

const ForgotSchema = z.object({
  email: z.string().email('Dirección de correo inválida'),
});

export async function POST(req: NextRequest) {
  try {
    const body = await req.json();
    const parsed = ForgotSchema.safeParse(body);

    if (!parsed.success) {
      return NextResponse.json({ ok: false, error: 'Correo inválido' }, { status: 400 });
    }

    const token = generatePasswordResetToken(parsed.data.email);

    // Por seguridad (mitigación de user-enumeration), respondemos éxito incluso si no existe
    return NextResponse.json({
      ok: true,
      message: 'Solicitud procesada. La aplicación no tiene configurado el envío de correos de recuperación.',
      // En entorno local de desarrollo proporcionamos el token para testeo guiado
      devToken: process.env.NODE_ENV !== 'production' ? token : undefined,
    });
  } catch (err: unknown) {
    const message = err instanceof Error ? err.message : 'Error interno';
    return NextResponse.json({ ok: false, error: message }, { status: 500 });
  }
}
