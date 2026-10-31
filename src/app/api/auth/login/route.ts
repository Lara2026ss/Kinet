import { NextRequest, NextResponse } from 'next/server';
import { authenticateUser, COOKIE_NAME } from '@/lib/server/auth';
import { z } from 'zod';

const LoginSchema = z.object({
  email: z.string().email('Correo electrónico inválido'),
  password: z.string().min(1, 'Contraseña requerida'),
  rememberMe: z.boolean().optional(),
});

export async function POST(req: NextRequest) {
  try {
    const body = await req.json();
    const parsed = LoginSchema.safeParse(body);

    if (!parsed.success) {
      return NextResponse.json(
        { ok: false, error: parsed.error.issues[0]?.message || 'Datos incompletos' },
        { status: 400 }
      );
    }

    const { email, password, rememberMe } = parsed.data;
    const ip = req.headers.get('x-forwarded-for') || '127.0.0.1';
    const userAgent = req.headers.get('user-agent') || 'Browser';

    const authRes = await authenticateUser(email, password, ip, userAgent);

    if (!authRes.ok || !authRes.session || !authRes.user) {
      return NextResponse.json(
        { ok: false, error: authRes.error || 'Autenticación fallida' },
        { status: 401 }
      );
    }

    const response = NextResponse.json({
      ok: true,
      user: {
        id: authRes.user.id,
        email: authRes.user.email,
        name: authRes.user.name,
        role: authRes.user.role,
        avatarSeed: authRes.user.avatarSeed,
        preferences: authRes.user.preferences,
      },
    });

    // Fijar cookie de sesión HTTP-Only
    const maxAge = rememberMe ? 30 * 24 * 60 * 60 : 24 * 60 * 60; // 30 días o 1 día
    response.cookies.set({
      name: COOKIE_NAME,
      value: authRes.session.sessionId,
      httpOnly: true,
      secure: process.env.NODE_ENV === 'production',
      sameSite: 'lax',
      path: '/',
      maxAge,
    });

    return response;
  } catch (err: unknown) {
    const message = err instanceof Error ? err.message : 'Error interno';
    return NextResponse.json({ ok: false, error: message }, { status: 500 });
  }
}
