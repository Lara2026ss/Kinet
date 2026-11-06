'use client';

import React, { useState } from 'react';
import Link from 'next/link';
import { useRouter } from 'next/navigation';
import { useAuth } from '@/components/auth/AuthContext';
import { AlvryxLogo } from '@/components/brand/AlvryxLogo';
import { EcosystemIcon } from '@/components/ui/EcosystemIcons';

export default function AccountPage() {
  const router = useRouter();
  const { user, loading, logout } = useAuth();

  const [name, setName] = useState(user?.name || '');
  const [telemetry, setTelemetry] = useState(user?.preferences?.telemetryOptIn || false);
  const [notify, setNotify] = useState(user?.preferences?.notifyOnRelease ?? true);
  const [devMode, setDevMode] = useState(user?.preferences?.developerMode ?? true);
  const [savedMessage, setSavedMessage] = useState<string | null>(null);

  if (loading) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-background text-text-primary font-mono text-xs">
        Cargando perfil de usuario...
      </div>
    );
  }

  if (!user) {
    router.push('/login');
    return null;
  }

  const handleSave = (e: React.FormEvent) => {
    e.preventDefault();
    setSavedMessage('Preferencias actualizadas localmente en la sesión activa.');
    setTimeout(() => setSavedMessage(null), 3000);
  };

  const handleLogout = async () => {
    await logout();
    router.push('/login');
  };

  return (
    <div className="min-h-screen bg-background text-text-primary flex flex-col">
      {/* HEADER */}
      <header className="border-b border-border bg-surface-base px-6 py-3.5">
        <div className="max-w-5xl mx-auto flex items-center justify-between">
          <Link href="/dashboard" className="flex items-center gap-2.5">
            <AlvryxLogo size={24} showWordmark={false} />
            <span className="font-display font-bold text-sm tracking-wider">ALVRYX</span>
            <span className="text-[10px] font-mono text-text-tertiary">/ MI CUENTA</span>
          </Link>

          <div className="flex items-center gap-3">
            <Link
              href="/dashboard"
              className="text-xs text-text-secondary hover:text-text-primary transition-colors"
            >
              ← Volver al Dashboard
            </Link>
            <button
              type="button"
              onClick={handleLogout}
              className="px-2.5 py-1 rounded border border-border text-xs text-text-tertiary hover:text-red-400 hover:border-red-500/40 transition-colors"
            >
              Cerrar sesión
            </button>
          </div>
        </div>
      </header>

      {/* CONTENIDO PRINCIPAL */}
      <main id="main-content" className="max-w-5xl mx-auto w-full p-6 sm:p-10 flex-1 border-x border-border">
        <div className="mb-8">
          <h1 className="font-display text-2xl font-bold text-text-primary">
            Ajustes de Perfil &amp; Seguridad
          </h1>
          <p className="mt-1 text-xs text-text-secondary">
            Administra tu identidad en Alvryx Systems, tus preferencias de telemetría y tus sesiones autorizadas.
          </p>
        </div>

        {savedMessage && (
          <div className="mb-6 p-3 rounded-lg border border-emerald-500/30 bg-emerald-500/10 text-xs text-emerald-400 flex items-center gap-2">
            <EcosystemIcon name="check" size={14} color="#10B981" />
            <span>{savedMessage}</span>
          </div>
        )}

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {/* COLUMNA 1: PERFIL */}
          <div className="md:col-span-2 space-y-6">
            <form onSubmit={handleSave} className="p-6 rounded-xl border border-border bg-surface-base space-y-5">
              <h2 className="font-display text-base font-bold text-text-primary flex items-center gap-2">
                <EcosystemIcon name="account" size={16} accentColor="#E07A5F" />
                Información de Identidad
              </h2>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label htmlFor="account-name-input" className="block text-xs font-mono text-text-secondary uppercase tracking-wider mb-1">
                    Nombre o Alias
                  </label>
                  <input
                    id="account-name-input"
                    name="name"
                    type="text"
                    autoComplete="name"
                    value={name || user.name}
                    onChange={(e) => setName(e.target.value)}
                    className="w-full px-3 py-2 rounded-lg border border-border bg-surface-elevated text-xs text-text-primary focus:outline-none focus:border-accent"
                  />
                </div>

                <div>
                  <label htmlFor="account-email-input" className="block text-xs font-mono text-text-secondary uppercase tracking-wider mb-1">
                    Correo Electrónico
                  </label>
                  <input
                    id="account-email-input"
                    name="email"
                    type="email"
                    disabled
                    value={user.email}
                    className="w-full px-3 py-2 rounded-lg border border-border bg-surface-elevated/50 text-xs text-text-tertiary cursor-not-allowed font-mono"
                  />
                </div>
              </div>

              <div className="pt-4 border-t border-border">
                <h3 className="text-xs font-mono text-text-secondary uppercase tracking-wider mb-3">
                  Preferencias del Ecosistema
                </h3>

                <div className="space-y-3 text-xs">
                  <label htmlFor="pref-telemetry" className="flex items-center gap-2.5 cursor-pointer">
                    <input
                      id="pref-telemetry"
                      type="checkbox"
                      checked={telemetry}
                      onChange={(e) => setTelemetry(e.target.checked)}
                      className="w-4 h-4 rounded border-border bg-surface-elevated text-accent focus:ring-accent"
                    />
                    <span className="text-text-primary">
                      Permitir telemetría de depuración anónima (latencia WASAPI y cuadros WebGL)
                    </span>
                  </label>

                  <label htmlFor="pref-notify" className="flex items-center gap-2.5 cursor-pointer">
                    <input
                      id="pref-notify"
                      type="checkbox"
                      checked={notify}
                      onChange={(e) => setNotify(e.target.checked)}
                      className="w-4 h-4 rounded border-border bg-surface-elevated text-accent focus:ring-accent"
                    />
                    <span className="text-text-primary">
                      Notificarme por correo cuando se publique una nueva release oficial
                    </span>
                  </label>

                  <label htmlFor="pref-devmode" className="flex items-center gap-2.5 cursor-pointer">
                    <input
                      id="pref-devmode"
                      type="checkbox"
                      checked={devMode}
                      onChange={(e) => setDevMode(e.target.checked)}
                      className="w-4 h-4 rounded border-border bg-surface-elevated text-accent focus:ring-accent"
                    />
                    <span className="text-text-primary">
                      Modo desarrollador activo (muestra hashes SHA-256 completos y métricas de frame)
                    </span>
                  </label>
                </div>
              </div>

              <div className="pt-2">
                <button
                  type="submit"
                  className="px-4 py-2 rounded-lg bg-text-primary text-background font-semibold text-xs hover:bg-accent hover:text-white transition-colors"
                >
                  Guardar Preferencias
                </button>
              </div>
            </form>

            {/* SESIONES ACTIVAS */}
            <div className="p-6 rounded-xl border border-border bg-surface-base">
              <h2 className="font-display text-base font-bold text-text-primary mb-3 flex items-center gap-2">
                <EcosystemIcon name="security" size={16} accentColor="#E07A5F" />
                Sesiones Autorizadas
              </h2>
              <div className="space-y-3">
                <div className="p-3.5 rounded-lg border border-emerald-500/30 bg-emerald-500/5 flex items-center justify-between">
                  <div className="text-xs">
                    <div className="font-semibold text-text-primary flex items-center gap-2">
                      <span>Navegador Actual (Chromium / Windows)</span>
                      <span className="text-[10px] font-mono px-1.5 py-0.5 rounded bg-emerald-500/20 text-emerald-400">
                        ESTA SESIÓN
                      </span>
                    </div>
                    <div className="text-[11px] font-mono text-text-tertiary mt-0.5">
                      IP: 127.0.0.1 · Actividad: Ahora mismo
                    </div>
                  </div>
                  <span className="text-xs font-mono text-text-tertiary">Activa</span>
                </div>
              </div>
            </div>
          </div>

          {/* COLUMNA 2: RESUMEN DE ROL & SEGURIDAD */}
          <div className="space-y-6">
            <div className="p-6 rounded-xl border border-border bg-surface-base text-center">
              <div className="w-16 h-16 rounded-full bg-accent/20 text-accent font-display text-2xl font-bold flex items-center justify-center mx-auto mb-3">
                {user.name.slice(0, 1).toUpperCase()}
              </div>
              <h3 className="font-display text-base font-bold text-text-primary">{user.name}</h3>
              <p className="text-xs text-text-secondary font-mono mt-0.5">{user.email}</p>

              <div className="mt-4 pt-4 border-t border-border/70 flex justify-center">
                <span className="px-3 py-1 rounded-full text-xs font-mono font-bold uppercase tracking-wider bg-accent/10 border border-accent/40 text-accent">
                  ROL: {user.role}
                </span>
              </div>
            </div>

            <div className="p-6 rounded-xl border border-border bg-surface-base text-xs space-y-3">
              <h4 className="font-mono text-text-tertiary uppercase tracking-wider text-[11px]">
                Auditoría Inmutable
              </h4>
              <div className="text-text-secondary leading-relaxed">
                Tu identificador universal en Alvryx Systems es{' '}
                <code className="text-text-primary font-mono">{user.id}</code>. Todas las descargas y accesos a claves
                quedan registrados bajo firma SHA-256.
              </div>
            </div>
          </div>
        </div>
      </main>
    </div>
  );
}
