import { NextRequest, NextResponse } from 'next/server';
import { registerUser, authenticateUser, COOKIE_NAME } from '@/lib/server/auth';
import { z } from 'zod';

const RegisterSchema = z.object({
  email: z.string().email('Dirección de correo inválida'),
  name: z.string().min(2, 'El nombre debe tener al menos 2 caracteres'),
  password: z.string().min(8, 'La contraseña debe contener al menos 8 caracteres'),
});

export async function POST(req: NextRequest) {
  try {
    const body = await req.json();
    const parsed = RegisterSchema.safeParse(body);

    if (!parsed.success) {
      return NextResponse.json(
        { ok: false, error: parsed.error.issues[0]?.message || 'Datos incompletos' },
        { status: 400 }
      );
    }

    const { email, name, password } = parsed.data;
    const regRes = await registerUser(email, name, password);

    if (!regRes.ok || !regRes.user) {
      return NextResponse.json({ ok: false, error: regRes.error }, { status: 400 });
    }

    // Autenticar inmediatamente tras registro
    const ip = req.headers.get('x-forwarded-for') || '127.0.0.1';
    const userAgent = req.headers.get('user-agent') || 'Browser';
    const authRes = await authenticateUser(email, password, ip, userAgent);

    const response = NextResponse.json(
      {
        ok: true,
        message: 'Cuenta de desarrollador creada exitosamente',
        user: {
          id: regRes.user.id,
          email: regRes.user.email,
          name: regRes.user.name,
          role: regRes.user.role,
        },
      },
      { status: 201 }
    );

    if (authRes.session) {
      response.cookies.set({
        name: COOKIE_NAME,
        value: authRes.session.sessionId,
        httpOnly: true,
        secure: process.env.NODE_ENV === 'production',
        sameSite: 'lax',
        path: '/',
        maxAge: 7 * 24 * 60 * 60,
      });
    }

    return response;
  } catch (err: unknown) {
    const message = err instanceof Error ? err.message : 'Error interno';
    return NextResponse.json({ ok: false, error: message }, { status: 500 });
  }
}
