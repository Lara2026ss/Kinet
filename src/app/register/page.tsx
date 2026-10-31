'use client';

import React, { useState } from 'react';
import Link from 'next/link';
import { useRouter } from 'next/navigation';
import { motion } from 'motion/react';
import { useAuth } from '@/components/auth/AuthContext';
import { NexoraLogo } from '@/components/brand/NexoraLogo';
import { EcosystemIcon } from '@/components/ui/EcosystemIcons';

export default function RegisterPage() {
  const router = useRouter();
  const { register } = useAuth();

  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [showPassword, setShowPassword] = useState(false);
  const [agreeTerms, setAgreeTerms] = useState(true);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  // Cálculo de fuerza de contraseña
  const getPasswordStrength = (pass: string) => {
    let score = 0;
    if (pass.length >= 8) score += 1;
    if (/[A-Z]/.test(pass)) score += 1;
    if (/[0-9]/.test(pass)) score += 1;
    if (/[^A-Za-z0-9]/.test(pass)) score += 1;
    return score;
  };

  const strength = getPasswordStrength(password);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!agreeTerms) {
      setError('Debes aceptar las directivas de seguridad de Alvryx Systems');
      return;
    }
    setError(null);
    setLoading(true);

    try {
      const res = await register(email, name, password);
      if (!res.ok) {
        setError(res.error || 'Error al crear la cuenta');
        setLoading(false);
      } else {
        router.push('/dashboard');
      }
    } catch {
      setError('Error al conectar con el servidor');
      setLoading(false);
    }
  };

  return (
    <main id="main-content" className="min-h-screen grid grid-cols-1 lg:grid-cols-12 bg-background selection:bg-accent/30 selection:text-text-primary">
      {/* COLUMNA IZQUIERDA: PRESENTACIÓN CORPORATIVA */}
      <div className="hidden lg:flex lg:col-span-7 relative flex-col justify-between p-12 bg-[#060709] border-r border-border overflow-hidden">
        <div
          className="absolute inset-0 pointer-events-none opacity-20"
          style={{
            backgroundImage:
              'radial-gradient(#272F3E 1px, transparent 1px), radial-gradient(#1E2430 1px, transparent 1px)',
            backgroundSize: '32px 32px',
            backgroundPosition: '0 0, 16px 16px',
          }}
        />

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
          <span className="px-2.5 py-1 rounded border border-border text-[11px] font-mono text-emerald-400 bg-surface-base/80">
            REGISTRO ABIERTO
          </span>
        </div>

        <div className="relative z-10 my-auto py-12 max-w-lg">
          <motion.div
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, ease: [0.16, 1, 0.3, 1] }}
          >
            <div className="w-16 h-16 rounded-xl border border-border bg-surface-elevated flex items-center justify-center mb-8 shadow-2xl">
              <EcosystemIcon name="account" size={28} accentColor="#E07A5F" />
            </div>

            <h1 className="font-display text-3xl xl:text-4xl font-bold tracking-tight text-text-primary leading-tight">
              Únete al ecosistema.{' '}
              <span className="text-text-tertiary font-normal">
                Acceso a compilaciones tempranas, claves de API y simuladores de física.
              </span>
            </h1>

            <div className="mt-8 space-y-4 text-xs font-mono text-text-secondary">
              <div className="flex items-center gap-2.5">
                <EcosystemIcon name="check" size={14} color="#10B981" />
                <span>Descargas de paquetes zip firmados con SHA-256</span>
              </div>
              <div className="flex items-center gap-2.5">
                <EcosystemIcon name="check" size={14} color="#10B981" />
                <span>Generación de API Keys para telemetría distribuida</span>
              </div>
              <div className="flex items-center gap-2.5">
                <EcosystemIcon name="check" size={14} color="#10B981" />
                <span>Canal directo de soporte con tickets criptográficamente indexados</span>
              </div>
            </div>
          </motion.div>
        </div>

        <div className="relative z-10 flex items-center justify-between text-xs text-text-tertiary font-mono pt-4 border-t border-border/40">
          <span>ALVRYX DEVELOPER PROTOCOL</span>
          <span>v3.4 PLATFORM</span>
        </div>
      </div>

      {/* COLUMNA DERECHA: FORMULARIO DE REGISTRO */}
      <div className="lg:col-span-5 flex flex-col justify-between p-8 sm:p-12 lg:p-16 bg-surface-base">
        <div className="lg:hidden flex items-center justify-between mb-8 pb-4 border-b border-border">
          <Link href="/" className="flex items-center gap-2">
            <NexoraLogo size={28} showWordmark={false} />
            <span className="font-display font-bold text-sm tracking-wider">NEXORA</span>
          </Link>
          <span className="text-xs font-mono text-accent">NUEVA CUENTA</span>
        </div>

        <div className="my-auto max-w-sm w-full mx-auto">
          <div className="mb-6">
            <h2 className="font-display text-2xl font-bold tracking-tight text-text-primary">
              Crear Cuenta
            </h2>
            <p className="mt-1 text-xs text-text-secondary">
              Completa los datos para registrarte como desarrollador.
            </p>
          </div>

          {error && (
            <motion.div
              initial={{ opacity: 0, y: -8 }}
              animate={{ opacity: 1, y: 0 }}
              className="mb-5 p-3 rounded-lg border border-red-500/30 bg-red-500/10 text-xs text-red-400 flex items-start gap-2"
            >
              <EcosystemIcon name="cross" size={16} color="#F87171" className="mt-0.5" />
              <span>{error}</span>
            </motion.div>
          )}

          <form onSubmit={handleSubmit} className="space-y-4">
            <div>
              <label
                htmlFor="reg-name"
                className="block text-xs font-mono text-text-secondary uppercase tracking-wider mb-1.5"
              >
                Nombre Completo o Alias
              </label>
              <input
                id="reg-name"
                name="name"
                type="text"
                autoComplete="name"
                required
                value={name}
                onChange={(e) => setName(e.target.value)}
                placeholder="Mauricio Alvryx"
                className="w-full px-3.5 py-2.5 rounded-lg border border-border bg-surface-elevated text-sm text-text-primary placeholder:text-text-tertiary focus:outline-none focus:border-accent focus:ring-1 focus:ring-accent transition-all font-sans"
              />
            </div>

            <div>
              <label
                htmlFor="reg-email"
                className="block text-xs font-mono text-text-secondary uppercase tracking-wider mb-1.5"
              >
                Correo Electrónico
              </label>
              <input
                id="reg-email"
                name="email"
                type="email"
                autoComplete="email"
                required
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder="dev@alvryx.dev"
                className="w-full px-3.5 py-2.5 rounded-lg border border-border bg-surface-elevated text-sm text-text-primary placeholder:text-text-tertiary focus:outline-none focus:border-accent focus:ring-1 focus:ring-accent transition-all font-sans"
              />
            </div>

            <div>
              <label
                htmlFor="reg-pass"
                className="block text-xs font-mono text-text-secondary uppercase tracking-wider mb-1.5"
              >
                Contraseña (mínimo 8 caracteres)
              </label>
              <div className="relative">
                <input
                  id="reg-pass"
                  name="password"
                  type={showPassword ? 'text' : 'password'}
                  autoComplete="new-password"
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

              {/* Indicador de robustez */}
              {password.length > 0 && (
                <div className="mt-2 flex items-center gap-1.5">
                  {[1, 2, 3, 4].map((level) => (
                    <div
                      key={level}
                      className={`h-1 flex-1 rounded-full transition-all ${
                        strength >= level
                          ? strength >= 3
                            ? 'bg-emerald-500'
                            : 'bg-amber-500'
                          : 'bg-border'
                      }`}
                    />
                  ))}
                  <span className="text-[10px] font-mono text-text-tertiary ml-1">
                    {strength < 2 ? 'Débil' : strength === 3 ? 'Aceptable' : 'Robusta'}
                  </span>
                </div>
              )}
            </div>

            <div className="flex items-start gap-2 pt-1">
              <input
                id="agree"
                type="checkbox"
                checked={agreeTerms}
                onChange={(e) => setAgreeTerms(e.target.checked)}
                className="w-4 h-4 mt-0.5 rounded border-border bg-surface-elevated text-accent focus:ring-accent focus:ring-offset-background"
              />
              <label htmlFor="agree" className="text-xs text-text-secondary select-none cursor-pointer leading-tight">
                Acepto los términos de servicio para desarrolladores y las políticas de telemetría inmutable de Alvryx.
              </label>
            </div>

            <button
              type="submit"
              disabled={loading}
              className="w-full mt-3 py-3 px-4 rounded-lg bg-text-primary text-background font-sans font-semibold text-sm hover:bg-accent hover:text-white transition-all disabled:opacity-50 disabled:cursor-not-allowed flex items-center justify-center gap-2 shadow-lg"
            >
              {loading ? (
                <>
                  <EcosystemIcon name="refresh" size={16} className="animate-spin" />
                  <span>Creando cuenta de desarrollador...</span>
                </>
              ) : (
                <>
                  <span>Registrar e Ingresar</span>
                  <EcosystemIcon name="arrowRight" size={16} />
                </>
              )}
            </button>
          </form>

          <div className="mt-6 pt-5 border-t border-border text-center">
            <p className="text-xs text-text-secondary">
              ¿Ya dispones de una cuenta?{' '}
              <Link href="/login" className="text-accent hover:underline font-medium">
                Iniciar sesión
              </Link>
            </p>
          </div>
        </div>

        <div className="mt-8 text-center text-xs text-text-tertiary">
          <Link href="/" className="hover:text-text-primary transition-colors">
            ← Regresar al sitio público
          </Link>
        </div>
      </div>
    </main>
  );
}
