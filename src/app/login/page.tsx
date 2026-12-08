'use client';

import React, { useState } from 'react';
import Link from 'next/link';
import { useRouter } from 'next/navigation';
import { motion, useReducedMotion } from 'motion/react';
import { useAuth } from '@/components/auth/AuthContext';
import { AlvryxLogo } from '@/components/brand/AlvryxLogo';
import { ArrowRight, ShieldCheck, AlertCircle, Eye, EyeOff, RefreshCw } from 'lucide-react';

export default function LoginPage() {
  const router = useRouter();
  const prefersReduced = useReducedMotion();
  const { login } = useAuth();

  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [showPassword, setShowPassword] = useState(false);
  const [rememberMe, setRememberMe] = useState(true);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [touched, setTouched] = useState({ email: false, password: false });

  const emailInvalid = touched.email && (!email.includes('@') || email.trim().length < 5);
  const passwordInvalid = touched.password && password.length < 8;

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setTouched({ email: true, password: true });
    setError(null);

    if (!email.includes('@') || password.length < 8) {
      setError('Introduce un correo electrónico válido y una contraseña de al menos 8 caracteres.');
      return;
    }

    setLoading(true);
    try {
      const res = await login(email, password, rememberMe);
      if (!res.ok) {
        setError(res.error || 'Credenciales incorrectas');
        setLoading(false);
      } else {
        router.push('/account');
      }
    } catch {
      setError('No se pudo conectar con el servicio de autenticación.');
      setLoading(false);
    }
  };

  return (
    <main
      id="main-content"
      className="min-h-[100dvh] grid grid-cols-1 lg:grid-cols-12 bg-[#070B10] text-[#F4F7F9]"
    >
      {/* Columna izquierda: Monolito corporativo con render 3D de Blender */}
      <div className="hidden lg:flex lg:col-span-7 relative flex-col justify-between p-12 border-r border-white/10 overflow-hidden bg-[#060A0F]">
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 bg-[radial-gradient(ellipse_55%_55%_at_25%_80%,rgba(0,112,243,0.18),transparent_70%)]"
        />

        <div className="relative z-10 flex items-center justify-between">
          <AlvryxLogo variant="horizontal" size={28} />
          <span className="px-3 py-1 rounded-full border border-white/15 bg-white/[0.04] font-mono text-[10px] tracking-[0.14em] uppercase text-[#8FD8E8]">
            ALVRYX ID · SESIÓN TEMPORAL
          </span>
        </div>

        <motion.div
          initial={prefersReduced ? { opacity: 1 } : { opacity: 0, y: 18 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.65, ease: [0.22, 1, 0.36, 1] }}
          className="relative z-10 my-auto max-w-xl space-y-6"
        >
          <div className="w-28 h-28 rounded-2xl overflow-hidden border border-white/15 bg-[#05080D]">
            <picture>
              <source srcSet="/brand/alvryx-3d-emblem.webp" type="image/webp" />
              <img
                src="/brand/alvryx-3d-emblem.png"
                alt="Emblema 3D ALVRYX"
                width={112}
                height={112}
                className="w-full h-full object-cover"
              />
            </picture>
          </div>

          <h1 className="font-display text-4xl xl:text-5xl font-semibold tracking-[-0.045em] leading-[1.02]">
            Acceso unificado al ecosistema{' '}
            <span className="text-[#8FD8E8]">ALVRYX.</span>
          </h1>

          <p className="text-sm text-[#B8C7D4] leading-relaxed">
            Inicia sesión para gestionar tu perfil y explorar el espacio de cuenta. Esta instancia utiliza autenticación propia en memoria del servidor (PBKDF2 + cookie HTTP-Only) y no está conectada aún a Firebase Authentication.
          </p>
        </motion.div>

        <div className="relative z-10 flex items-center justify-between pt-5 border-t border-white/10 font-mono text-[11px] text-[#8FA4B5]">
          <span className="inline-flex items-center gap-2">
            <ShieldCheck size={15} className="text-[#8FD8E8]" aria-hidden="true" />
            <span>PBKDF2 · COOKIE HTTP-ONLY · EN MEMORIA</span>
          </span>
          <span>© {new Date().getFullYear()} ALVRYX</span>
        </div>
      </div>

      {/* Columna derecha: Formulario de acceso accesible */}
      <div className="lg:col-span-5 flex flex-col justify-between px-6 sm:px-12 lg:px-14 py-8 pt-[max(28px,env(safe-area-inset-top))] pb-[max(28px,env(safe-area-inset-bottom))] bg-[#0A1016]">
        <div className="lg:hidden flex items-center justify-between pb-5 border-b border-white/10">
          <AlvryxLogo variant="horizontal" size={26} />
          <span className="font-mono text-[10px] tracking-[0.14em] uppercase text-[#8FD8E8]">SIGN IN</span>
        </div>

        <motion.div
          initial={prefersReduced ? { opacity: 1 } : { opacity: 0, y: 12 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, ease: [0.22, 1, 0.36, 1] }}
          className="my-auto py-8 max-w-sm w-full mx-auto"
        >
          <div className="mb-7 space-y-2">
            <h2 className="font-display text-3xl font-semibold tracking-[-0.035em] text-white">
              Iniciar sesión
            </h2>
            <p className="text-xs text-[#9BB0C1] leading-relaxed">
              Las cuentas registradas en este entorno viven en la memoria del proceso; no reutilices contraseñas de otros servicios.
            </p>
          </div>

          {error && (
            <div
              role="alert"
              className="mb-6 p-3.5 rounded-xl border border-red-500/35 bg-red-500/10 text-xs text-red-300 flex items-start gap-2.5"
            >
              <AlertCircle size={16} className="shrink-0 mt-0.5" aria-hidden="true" />
              <span>{error}</span>
            </div>
          )}

          <form onSubmit={handleSubmit} noValidate className="space-y-5">
            <div>
              <label
                htmlFor="login-email"
                className="block font-mono text-[11px] uppercase tracking-[0.12em] text-[#C6D4DF] mb-2"
              >
                Correo electrónico
              </label>
              <input
                id="login-email"
                name="email"
                type="email"
                autoComplete="username"
                required
                aria-invalid={emailInvalid || undefined}
                aria-describedby={emailInvalid ? 'login-email-error' : undefined}
                value={email}
                onBlur={() => setTouched((t) => ({ ...t, email: true }))}
                onChange={(e) => setEmail(e.target.value)}
                placeholder="nombre@alvryx.dev"
                className={`w-full min-h-[48px] px-4 rounded-xl border bg-[#0F1720] text-[16px] sm:text-sm text-white placeholder:text-[#6D8296] focus:outline-none focus:ring-2 transition-all ${
                  emailInvalid
                    ? 'border-red-400/70 focus:ring-red-400/30'
                    : 'border-white/15 focus:border-[#0070F3] focus:ring-[#0070F3]/25'
                }`}
              />
              {emailInvalid && (
                <p id="login-email-error" className="mt-1.5 text-xs text-red-300">
                  Introduce una dirección de correo válida.
                </p>
              )}
            </div>

            <div>
              <div className="flex items-center justify-between mb-2">
                <label
                  htmlFor="login-pass"
                  className="block font-mono text-[11px] uppercase tracking-[0.12em] text-[#C6D4DF]"
                >
                  Contraseña
                </label>
                <Link
                  href="/forgot-password"
                  className="text-xs text-[#8FD8E8] hover:text-white transition-colors"
                >
                  ¿Olvidaste tu clave?
                </Link>
              </div>
              <div className="relative">
                <input
                  id="login-pass"
                  name="password"
                  type={showPassword ? 'text' : 'password'}
                  autoComplete="current-password"
                  required
                  aria-invalid={passwordInvalid || undefined}
                  aria-describedby={passwordInvalid ? 'login-pass-error' : undefined}
                  value={password}
                  onBlur={() => setTouched((t) => ({ ...t, password: true }))}
                  onChange={(e) => setPassword(e.target.value)}
                  placeholder="Mínimo 8 caracteres"
                  className={`w-full min-h-[48px] pl-4 pr-24 rounded-xl border bg-[#0F1720] text-[16px] sm:text-sm text-white placeholder:text-[#6D8296] focus:outline-none focus:ring-2 transition-all ${
                    passwordInvalid
                      ? 'border-red-400/70 focus:ring-red-400/30'
                      : 'border-white/15 focus:border-[#0070F3] focus:ring-[#0070F3]/25'
                  }`}
                />
                <button
                  type="button"
                  onClick={() => setShowPassword((prev) => !prev)}
                  aria-label={showPassword ? 'Ocultar contraseña' : 'Mostrar contraseña'}
                  aria-pressed={showPassword}
                  className="absolute right-2 top-1/2 -translate-y-1/2 inline-flex items-center gap-1 min-h-[36px] px-2.5 rounded-lg border border-white/10 bg-[#0A1016] font-mono text-[10px] uppercase text-[#C6D4DF] hover:text-white cursor-pointer"
                >
                  {showPassword ? <EyeOff size={13} aria-hidden="true" /> : <Eye size={13} aria-hidden="true" />}
                  <span>{showPassword ? 'Ocultar' : 'Ver'}</span>
                </button>
              </div>
              {passwordInvalid && (
                <p id="login-pass-error" className="mt-1.5 text-xs text-red-300">
                  La contraseña debe tener al menos 8 caracteres.
                </p>
              )}
            </div>

            <div className="flex items-center gap-2.5">
              <input
                id="remember"
                type="checkbox"
                checked={rememberMe}
                onChange={(e) => setRememberMe(e.target.checked)}
                className="w-4 h-4 rounded border-white/20 bg-[#0F1720] accent-[#0070F3]"
              />
              <label htmlFor="remember" className="text-xs text-[#B8C7D4] select-none cursor-pointer">
                Recordar sesión en este navegador
              </label>
            </div>

            <button
              type="submit"
              disabled={loading}
              className="w-full min-h-[48px] px-5 rounded-full bg-[#0070F3] text-white font-semibold text-sm hover:bg-[#1A82FF] transition-colors disabled:opacity-50 flex items-center justify-center gap-2 cursor-pointer"
            >
              {loading ? (
                <>
                  <RefreshCw size={15} className="animate-spin" aria-hidden="true" />
                  <span>Verificando credenciales…</span>
                </>
              ) : (
                <>
                  <span>Ingresar a ALVRYX</span>
                  <ArrowRight size={15} aria-hidden="true" />
                </>
              )}
            </button>
          </form>

          <div className="mt-7 pt-6 border-t border-white/10 flex flex-col gap-3 text-center text-xs text-[#9BB0C1]">
            <p>
              ¿No tienes cuenta temporal?{' '}
              <Link href="/register" className="text-[#8FD8E8] hover:text-white font-medium underline underline-offset-4">
                Crear cuenta
              </Link>
            </p>
            <Link href="/account" className="text-[#9BB0C1] hover:text-white transition-colors">
              Probar vista previa de perfil y avatar sin cuenta →
            </Link>
          </div>
        </motion.div>

        <div className="pt-4 text-center text-xs text-[#8FA4B5]">
          <Link href="/" className="hover:text-white transition-colors">
            ← Volver a ALVRYX
          </Link>
        </div>
      </div>
    </main>
  );
}
