'use client';

import React, { useState } from 'react';
import Link from 'next/link';
import { useRouter } from 'next/navigation';
import { motion } from 'motion/react';
import { useAuth } from '@/components/auth/AuthContext';
import { NexoraLogo } from '@/components/brand/NexoraLogo';
import { EcosystemIcon } from '@/components/ui/EcosystemIcons';

export default function LoginPage() {
  const router = useRouter();
  const { login } = useAuth();

  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [showPassword, setShowPassword] = useState(false);
  const [rememberMe, setRememberMe] = useState(true);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError(null);
    setLoading(true);

    try {
      const res = await login(email, password, rememberMe);
      if (!res.ok) {
        setError(res.error || 'Credenciales incorrectas');
        setLoading(false);
      } else {
        // Redirigir al dashboard
        router.push('/dashboard');
      }
    } catch {
      setError('Error al conectar con la pasarela de autenticación');
      setLoading(false);
    }
  };

  const fillQuickAccess = (userType: 'admin' | 'dev') => {
    if (userType === 'admin') {
      setEmail('admin@alvryx.dev');
      setPassword('NexoraArchitect2026!');
    } else {
      setEmail('developer@nexora.io');
      setPassword('DeveloperAccess2026!');
    }
    setError(null);
  };

  return (
    <main id="main-content" className="min-h-screen grid grid-cols-1 lg:grid-cols-12 bg-background selection:bg-accent/30 selection:text-text-primary">
      {/* COLUMNA IZQUIERDA: MONOLITO DE MARCA & AMBIENTE CINEMÁTICO (7 Columnas en Desktop) */}
      <div className="hidden lg:flex lg:col-span-7 relative flex-col justify-between p-12 bg-[#060709] border-r border-border overflow-hidden">
        {/* Fondo de retícula sutil */}
        <div
          className="absolute inset-0 pointer-events-none opacity-20"
          style={{
            backgroundImage:
              'radial-gradient(#272F3E 1px, transparent 1px), radial-gradient(#1E2430 1px, transparent 1px)',
            backgroundSize: '32px 32px',
            backgroundPosition: '0 0, 16px 16px',
          }}
        />

        {/* Resplandor sutil de cobre en el ángulo inferior */}
        <div className="absolute -bottom-24 -left-24 w-96 h-96 rounded-full bg-accent/5 blur-[120px] pointer-events-none" />

        {/* Cabecera de la columna izquierda */}
        <div className="relative z-10 flex items-center justify-between">
          <Link href="/" className="inline-flex items-center gap-3 group">
            <NexoraLogo size={32} showWordmark={false} />
            <div className="flex flex-col">
              <span className="font-display text-sm font-bold tracking-widest text-text-primary group-hover:text-accent transition-colors">
                NEXORA
              </span>
              <span className="text-[10px] tracking-wider text-text-tertiary uppercase">
                Alvryx Systems
              </span>
            </div>
          </Link>
          <span className="px-2.5 py-1 rounded border border-border text-[11px] font-mono text-accent bg-surface-base/80">
            SECURE GATEWAY v3.4
          </span>
        </div>

        {/* Núcleo visual cinemático */}
        <div className="relative z-10 my-auto py-12 max-w-lg">
          <motion.div
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, ease: [0.16, 1, 0.3, 1] }}
          >
            <div className="w-16 h-16 rounded-xl border border-border bg-surface-elevated flex items-center justify-center mb-8 shadow-2xl">
              <EcosystemIcon name="security" size={28} accentColor="#E07A5F" />
            </div>

            <h1 className="font-display text-3xl xl:text-4xl font-bold tracking-tight text-text-primary leading-tight">
              Ingeniería soberana.{' '}
              <span className="text-text-tertiary font-normal">
                Accede a tu infraestructura, descargas y telemetría de ecosistema.
              </span>
            </h1>

            <p className="mt-4 text-sm text-text-secondary leading-relaxed font-sans">
              Autenticación con claves criptográficas y aislamiento de sesiones. Gestiona tus despliegues de{' '}
              <strong className="text-text-primary font-medium">Alvryx Works</strong>, telemetría FFT de{' '}
              <strong className="text-text-primary font-medium">ZenithPulse</strong> y paquetes de{' '}
              <strong className="text-text-primary font-medium">Cold-Gas Lab 3D</strong>.
            </p>
          </motion.div>

          {/* Accesos rápidos de desarrollo para evaluación */}
          <div className="mt-8 p-4 rounded-lg border border-border/70 bg-surface-base/60 backdrop-blur-sm">
            <div className="text-[11px] font-mono uppercase tracking-wider text-text-tertiary mb-2.5 flex items-center gap-1.5">
              <EcosystemIcon name="terminal" size={13} accentColor="#E07A5F" />
              Credenciales de Verificación Local:
            </div>
            <div className="flex flex-wrap gap-2">
              <button
                type="button"
                onClick={() => fillQuickAccess('admin')}
                className="px-3 py-1.5 text-xs rounded border border-accent/40 bg-accent/10 text-accent font-medium hover:bg-accent/20 transition-colors"
              >
                Cargar Rol Admin (Alvryx Architect)
              </button>
              <button
                type="button"
                onClick={() => fillQuickAccess('dev')}
                className="px-3 py-1.5 text-xs rounded border border-border bg-surface-elevated text-text-secondary hover:text-text-primary hover:border-border-active transition-colors"
              >
                Cargar Rol Developer
              </button>
            </div>
          </div>
        </div>

        {/* Pie de columna izquierda */}
        <div className="relative z-10 flex items-center justify-between text-xs text-text-tertiary font-mono pt-4 border-t border-border/40">
          <span>SHA-512 PBKDF2 // HTTP-Only Lax</span>
          <span>© 2026 Alvryx Systems</span>
        </div>
      </div>

      {/* COLUMNA DERECHA: FORMULARIO DE ACCESO (5 Columnas en Desktop) */}
      <div className="lg:col-span-5 flex flex-col justify-between p-8 sm:p-12 lg:p-16 bg-surface-base">
        {/* Cabecera móvil */}
        <div className="lg:hidden flex items-center justify-between mb-8 pb-4 border-b border-border">
          <Link href="/" className="flex items-center gap-2">
            <NexoraLogo size={28} showWordmark={false} />
            <span className="font-display font-bold text-sm tracking-wider">NEXORA</span>
          </Link>
          <span className="text-xs font-mono text-accent">v3.4 AUTH</span>
        </div>

        {/* Contenedor central del formulario */}
        <div className="my-auto max-w-sm w-full mx-auto">
          <div className="mb-8">
            <h2 className="font-display text-2xl font-bold tracking-tight text-text-primary">
              Iniciar Sesión
            </h2>
            <p className="mt-1 text-xs text-text-secondary">
              Ingresa tus credenciales para acceder a la dimensión interna.
            </p>
          </div>

          {error && (
            <motion.div
              initial={{ opacity: 0, y: -8 }}
              animate={{ opacity: 1, y: 0 }}
              className="mb-6 p-3.5 rounded-lg border border-red-500/30 bg-red-500/10 text-xs text-red-400 flex items-start gap-2.5"
            >
              <EcosystemIcon name="cross" size={16} color="#F87171" className="mt-0.5" />
              <span>{error}</span>
            </motion.div>
          )}

          <form onSubmit={handleSubmit} className="space-y-4">
            <div>
              <label
                htmlFor="login-email"
                className="block text-xs font-mono text-text-secondary uppercase tracking-wider mb-1.5"
              >
                Correo Electrónico
              </label>
              <input
                id="login-email"
                name="email"
                type="email"
                autoComplete="email"
                required
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder="usuario@alvryx.dev"
                className="w-full px-3.5 py-2.5 rounded-lg border border-border bg-surface-elevated text-sm text-text-primary placeholder:text-text-tertiary focus:outline-none focus:border-accent focus:ring-1 focus:ring-accent transition-all font-sans"
              />
            </div>

            <div>
              <div className="flex items-center justify-between mb-1.5">
                <label
                  htmlFor="login-pass"
                  className="block text-xs font-mono text-text-secondary uppercase tracking-wider"
                >
                  Contraseña
                </label>
                <Link
                  href="/forgot-password"
                  className="text-xs text-accent hover:underline focus:outline-none focus:ring-1 focus:ring-accent rounded"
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
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  placeholder="••••••••••••"
                  className="w-full pl-3.5 pr-20 py-2.5 rounded-lg border border-border bg-surface-elevated text-sm text-text-primary placeholder:text-text-tertiary focus:outline-none focus:border-accent focus:ring-1 focus:ring-accent transition-all font-sans"
                />
                <button
                  type="button"
                  onClick={() => setShowPassword((prev) => !prev)}
                  aria-label={showPassword ? 'Ocultar contraseña' : 'Mostrar contraseña'}
                  className="absolute right-2.5 top-1/2 -translate-y-1/2 px-2 py-1 rounded text-[10px] font-mono uppercase text-text-secondary hover:text-text-primary bg-surface-base border border-border"
                >
                  {showPassword ? 'Ocultar' : 'Mostrar'}
                </button>
              </div>
            </div>

            <div className="flex items-center gap-2 pt-1">
              <input
                id="remember"
                type="checkbox"
                checked={rememberMe}
                onChange={(e) => setRememberMe(e.target.checked)}
                className="w-4 h-4 rounded border-border bg-surface-elevated text-accent focus:ring-accent focus:ring-offset-background"
              />
              <label htmlFor="remember" className="text-xs text-text-secondary select-none cursor-pointer">
                Mantener sesión activa por 30 días
              </label>
            </div>

            <button
              type="submit"
              disabled={loading}
              className="w-full mt-2 py-3 px-4 rounded-lg bg-text-primary text-background font-sans font-semibold text-sm hover:bg-accent hover:text-white transition-all disabled:opacity-50 disabled:cursor-not-allowed flex items-center justify-center gap-2 shadow-lg"
            >
              {loading ? (
                <>
                  <EcosystemIcon name="refresh" size={16} className="animate-spin" />
                  <span>Autenticando sesión...</span>
                </>
              ) : (
                <>
                  <span>Ingresar a NEXORA</span>
                  <EcosystemIcon name="arrowRight" size={16} />
                </>
              )}
            </button>
          </form>

          <div className="mt-8 pt-6 border-t border-border text-center">
            <p className="text-xs text-text-secondary">
              ¿No tienes una cuenta de desarrollador?{' '}
              <Link href="/register" className="text-accent hover:underline font-medium">
                Crear cuenta
              </Link>
            </p>
          </div>
        </div>

        {/* Pie de navegación secundario */}
        <div className="mt-8 text-center text-xs text-text-tertiary">
          <Link href="/" className="hover:text-text-primary transition-colors">
            ← Regresar al sitio público
          </Link>
        </div>
      </div>
    </main>
  );
}
