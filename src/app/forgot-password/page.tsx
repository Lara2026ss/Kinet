'use client';

import React, { useState } from 'react';
import Link from 'next/link';
import { motion } from 'motion/react';
import { NexoraLogo } from '@/components/brand/NexoraLogo';
import { EcosystemIcon } from '@/components/ui/EcosystemIcons';

export default function ForgotPasswordPage() {
  const [email, setEmail] = useState('');
  const [loading, setLoading] = useState(false);
  const [submitted, setSubmitted] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError(null);
    setLoading(true);

    try {
      const res = await fetch('/api/auth/forgot-password', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ email }),
      });
      const data = await res.json();
      if (!res.ok || !data.ok) {
        setError(data.error || 'No se pudo procesar la solicitud');
        setLoading(false);
      } else {
        setSubmitted(true);
        setLoading(false);
      }
    } catch {
      setError('Error al conectar con el servidor');
      setLoading(false);
    }
  };

  return (
    <main
      id="main-content"
      className="min-h-screen grid grid-cols-1 lg:grid-cols-12 bg-background selection:bg-accent/30 selection:text-text-primary"
    >
      {/* COLUMNA IZQUIERDA: PROTOCOLO DE RECUPERACIÓN CRIPTOGRÁFICA (7 Columnas) */}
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
          <span className="px-2.5 py-1 rounded border border-border text-[11px] font-mono text-accent bg-surface-base/80">
            KEY RECOVERY PROTOCOL v3.4
          </span>
        </div>

        <div className="relative z-10 my-auto py-12 max-w-lg">
          <motion.div
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.55, ease: [0.16, 1, 0.3, 1] }}
          >
            <div className="w-16 h-16 rounded-xl border border-border bg-surface-elevated flex items-center justify-center mb-8 shadow-2xl">
              <EcosystemIcon name="key" size={28} accentColor="#E07A5F" />
            </div>

            <h1 className="font-display text-3xl xl:text-4xl font-bold tracking-tight text-text-primary leading-tight">
              Restauración soberana de credenciales.{' '}
              <span className="text-text-tertiary font-normal">
                Tokens efímeros firmados con expiración de 15 minutos.
              </span>
            </h1>

            <p className="mt-4 text-sm text-text-secondary leading-relaxed font-sans">
              El subsistema de identidad de <strong className="text-text-primary">NEXORA</strong> verifica tu correo registrado y emite un desafío criptográfico temporal sin exponer hashes almacenados con PBKDF2-SHA512.
            </p>
          </motion.div>
        </div>

        <div className="relative z-10 flex items-center justify-between text-xs text-text-tertiary font-mono pt-4 border-t border-border/40">
          <span>ZERO-KNOWLEDGE CHALLENGE // TTL 900s</span>
          <span>© 2026 Alvryx Systems</span>
        </div>
      </div>

      {/* COLUMNA DERECHA: FORMULARIO DE RECUPERACIÓN (5 Columnas) */}
      <div className="lg:col-span-5 flex flex-col justify-between p-8 sm:p-12 lg:p-16 bg-surface-base">
        <div className="lg:hidden flex items-center justify-between mb-8 pb-4 border-b border-border">
          <Link href="/" className="flex items-center gap-2">
            <NexoraLogo size={28} showWordmark={false} />
            <span className="font-display font-bold text-sm tracking-wider">NEXORA</span>
          </Link>
          <span className="text-xs font-mono text-accent">RESTAURAR ACCESO</span>
        </div>

        <div className="my-auto max-w-sm w-full mx-auto">
          {submitted ? (
            <motion.div
              initial={{ opacity: 0, scale: 0.96 }}
              animate={{ opacity: 1, scale: 1 }}
              className="text-center py-6 p-6 rounded-2xl border border-emerald-500/30 bg-surface-elevated space-y-4"
            >
              <div className="w-12 h-12 mx-auto rounded-full bg-emerald-500/15 border border-emerald-500/30 flex items-center justify-center text-emerald-400">
                <EcosystemIcon name="check" size={24} color="#10B981" />
              </div>
              <h2 className="font-display text-xl font-bold text-text-primary">
                Instrucciones enviadas
              </h2>
              <p className="text-xs text-text-secondary leading-relaxed">
                Si existe una cuenta asociada a <strong className="text-text-primary font-mono">{email}</strong>,
                hemos emitido un token de recuperación criptográfico.
              </p>
              <div className="pt-2">
                <Link
                  href="/login"
                  className="inline-flex items-center justify-center w-full py-2.5 px-4 rounded-lg bg-text-primary text-background font-semibold text-xs hover:bg-accent hover:text-white transition-colors"
                >
                  Volver a Iniciar Sesión
                </Link>
              </div>
            </motion.div>
          ) : (
            <div>
              <div className="mb-6">
                <h2 className="font-display text-2xl font-bold text-text-primary">
                  Recuperación de Contraseña
                </h2>
                <p className="mt-1 text-xs text-text-secondary">
                  Introduce el correo asociado a tu cuenta para restablecer tu clave de acceso.
                </p>
              </div>

              {error && (
                <div className="mb-4 p-3 rounded-lg border border-red-500/30 bg-red-500/10 text-xs text-red-400 flex items-center gap-2">
                  <EcosystemIcon name="cross" size={14} color="#F87171" />
                  <span>{error}</span>
                </div>
              )}

              <form onSubmit={handleSubmit} className="space-y-4">
                <div>
                  <label
                    htmlFor="forgot-email"
                    className="block text-xs font-mono text-text-secondary uppercase tracking-wider mb-1.5"
                  >
                    Correo Electrónico Registrado
                  </label>
                  <input
                    id="forgot-email"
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

                <button
                  type="submit"
                  disabled={loading}
                  className="w-full py-3 px-4 rounded-lg bg-text-primary text-background font-sans font-semibold text-xs hover:bg-accent hover:text-white transition-all disabled:opacity-50 disabled:cursor-not-allowed flex items-center justify-center gap-2 shadow"
                >
                  {loading ? (
                    <>
                      <EcosystemIcon name="refresh" size={14} className="animate-spin" />
                      <span>Enviando enlace seguro...</span>
                    </>
                  ) : (
                    <>
                      <span>Generar Token de Recuperación</span>
                      <EcosystemIcon name="arrowRight" size={14} />
                    </>
                  )}
                </button>
              </form>

              <div className="mt-6 pt-5 border-t border-border text-center">
                <Link href="/login" className="text-xs text-accent hover:underline font-medium">
                  ← Regresar al inicio de sesión
                </Link>
              </div>
            </div>
          )}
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
