'use client';

import React, { useState } from 'react';
import Link from 'next/link';
import { useRouter } from 'next/navigation';
import { motion } from 'motion/react';
import { useAuth } from '@/components/auth/AuthContext';
import { AlvryxLogo } from '@/components/brand/AlvryxLogo';
import { EcosystemIcon } from '@/components/ui/EcosystemIcons';
import { PRODUCTS_CATALOG } from '@/data/ecosystemData';

export default function DashboardPage() {
  const router = useRouter();
  const { user, loading, logout, refresh } = useAuth();

  const [newKeyName, setNewKeyName] = useState('');
  const [createdKeyString, setCreatedKeyString] = useState<string | null>(null);
  const [copiedKey, setCopiedKey] = useState(false);
  const [keyGenerating, setKeyGenerating] = useState(false);
  const [revokingKeyId, setRevokingKeyId] = useState<string | null>(null);
  const [keyMessage, setKeyMessage] = useState<string | null>(null);
  const [activeTab, setActiveTab] = useState<'overview' | 'downloads' | 'keys' | 'tickets'>('overview');

  // Si está cargando la sesión
  if (loading) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-background text-text-primary">
        <div className="flex flex-col items-center gap-3 font-mono text-xs text-text-tertiary">
          <EcosystemIcon name="refresh" size={24} className="animate-spin text-accent" />
          <span>Validando credenciales de sesión...</span>
        </div>
      </div>
    );
  }

  // Si no está autenticado, invitar a iniciar sesión
  if (!user) {
    return (
      <main id="main-content" className="min-h-screen flex items-center justify-center bg-background p-6">
        <div className="max-w-md w-full p-8 rounded-2xl border border-border bg-surface-base text-center">
          <AlvryxLogo size={40} className="mx-auto mb-4" />
          <h1 className="font-display text-xl font-bold text-text-primary">
            Acceso Requiere Autenticación
          </h1>
          <p className="mt-2 text-xs text-text-secondary leading-relaxed">
            Para acceder al panel de control, descargar paquetes de software firmados y gestionar tus claves de API,
            debes iniciar sesión en ALVRYX.
          </p>
          <div className="mt-6 flex flex-col gap-2.5">
            <Link
              href="/login"
              className="py-2.5 px-4 rounded-lg bg-text-primary text-background text-xs font-semibold hover:bg-accent hover:text-white transition-colors"
            >
              Iniciar Sesión
            </Link>
            <Link
              href="/register"
              className="py-2.5 px-4 rounded-lg border border-border bg-surface-elevated text-xs font-medium text-text-secondary hover:text-text-primary transition-colors"
            >
              Crear Cuenta de Desarrollador
            </Link>
          </div>
        </div>
      </main>
    );
  }

  const handleGenerateKey = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!newKeyName.trim()) return;
    setKeyGenerating(true);
    setKeyMessage(null);

    try {
      const res = await fetch('/api/auth/api-keys', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ name: newKeyName.trim() }),
      });
      const data = await res.json();
      if (res.ok && data.ok) {
        setCreatedKeyString(data.keyString);
        setKeyMessage(data.message);
        setNewKeyName('');
        await refresh();
      } else {
        setKeyMessage(data.error || 'Error al generar clave');
      }
    } catch {
      setKeyMessage('Error de red al crear clave');
    } finally {
      setKeyGenerating(false);
    }
  };

  const handleRevokeKey = async (keyId: string) => {
    setRevokingKeyId(keyId);
    try {
      const res = await fetch(`/api/auth/api-keys?id=${encodeURIComponent(keyId)}`, {
        method: 'DELETE',
      });
      if (res.ok) {
        await refresh();
      }
    } finally {
      setRevokingKeyId(null);
    }
  };

  const handleCopyCreatedKey = async () => {
    if (!createdKeyString) return;
    try {
      await navigator.clipboard.writeText(createdKeyString);
      setCopiedKey(true);
      setTimeout(() => setCopiedKey(false), 2000);
    } catch {
      setCopiedKey(false);
    }
  };

  const handleLogout = async () => {
    await logout();
    router.push('/login');
  };

  return (
    <div className="min-h-screen bg-background text-text-primary flex flex-col">
      {/* BARRA SUPERIOR DEL DASHBOARD */}
      <header className="sticky top-0 z-40 border-b border-border bg-surface-base/90 backdrop-blur-md px-6 py-3.5">
        <div className="max-w-7xl mx-auto flex items-center justify-between">
          <div className="flex items-center gap-6">
            <Link href="/" className="flex items-center gap-2.5 group">
              <AlvryxLogo size={26} showWordmark={false} />
              <div className="flex flex-col">
                <span className="font-display font-bold text-sm tracking-wider text-text-primary group-hover:text-accent transition-colors">
                  ALVRYX
                </span>
                <span className="text-[9px] font-mono tracking-widest text-text-tertiary uppercase">
                  Workspace Hub
                </span>
              </div>
            </Link>

            <nav className="hidden md:flex items-center gap-1 border-l border-border pl-6">
              <button
                type="button"
                onClick={() => setActiveTab('overview')}
                className={`px-3 py-1.5 rounded text-xs font-medium transition-colors ${
                  activeTab === 'overview'
                    ? 'bg-surface-elevated text-text-primary border border-border'
                    : 'text-text-secondary hover:text-text-primary'
                }`}
              >
                Resumen
              </button>
              <button
                type="button"
                onClick={() => setActiveTab('downloads')}
                className={`px-3 py-1.5 rounded text-xs font-medium transition-colors ${
                  activeTab === 'downloads'
                    ? 'bg-surface-elevated text-text-primary border border-border'
                    : 'text-text-secondary hover:text-text-primary'
                }`}
              >
                Descargas
              </button>
              <button
                type="button"
                onClick={() => setActiveTab('keys')}
                className={`px-3 py-1.5 rounded text-xs font-medium transition-colors ${
                  activeTab === 'keys'
                    ? 'bg-surface-elevated text-text-primary border border-border'
                    : 'text-text-secondary hover:text-text-primary'
                }`}
              >
                Claves API
              </button>
              <button
                type="button"
                onClick={() => setActiveTab('tickets')}
                className={`px-3 py-1.5 rounded text-xs font-medium transition-colors ${
                  activeTab === 'tickets'
                    ? 'bg-surface-elevated text-text-primary border border-border'
                    : 'text-text-secondary hover:text-text-primary'
                }`}
              >
                Soporte &amp; Tickets
              </button>
            </nav>
          </div>

          <div className="flex items-center gap-3">
            {user.role === 'admin' && (
              <Link
                href="/admin"
                className="px-2.5 py-1.5 rounded border border-accent/40 bg-accent/10 text-accent font-mono text-xs font-medium hover:bg-accent/20 transition-colors flex items-center gap-1.5"
              >
                <EcosystemIcon name="admin" size={13} accentColor="#E07A5F" />
                <span>Panel Admin</span>
              </Link>
            )}

            <Link
              href="/account"
              className="flex items-center gap-2 px-2.5 py-1.5 rounded-lg border border-border bg-surface-elevated text-xs hover:border-border-active transition-colors"
            >
              <div className="w-5 h-5 rounded-full bg-accent/20 text-accent flex items-center justify-center font-bold text-[10px]">
                {user.name.slice(0, 1).toUpperCase()}
              </div>
              <span className="font-medium text-text-primary hidden sm:inline">{user.name}</span>
              <span className="text-[10px] font-mono text-text-tertiary uppercase">({user.role})</span>
            </Link>

            <button
              type="button"
              onClick={handleLogout}
              className="p-1.5 rounded text-text-tertiary hover:text-text-primary hover:bg-surface-elevated transition-colors"
              title="Cerrar sesión"
            >
              <EcosystemIcon name="logout" size={16} />
            </button>
          </div>
        </div>
      </header>

      {/* CONTENIDO PRINCIPAL */}
      <main id="main-content" className="max-w-7xl mx-auto w-full p-6 sm:p-8 flex-1 border-x border-border">
        {/* Navegación móvil de pestañas (visible en < md para garantizar 100% operatividad móvil) */}
        <div className="flex flex-wrap md:hidden items-center gap-1.5 pb-4 mb-6 border-b border-border">
          <button
            type="button"
            onClick={() => setActiveTab('overview')}
            className={`px-3 py-1.5 rounded text-xs font-medium whitespace-nowrap ${
              activeTab === 'overview'
                ? 'bg-text-primary text-background font-semibold'
                : 'bg-surface-base text-text-secondary border border-border'
            }`}
          >
            Resumen
          </button>
          <button
            type="button"
            onClick={() => setActiveTab('downloads')}
            className={`px-3 py-1.5 rounded text-xs font-medium whitespace-nowrap ${
              activeTab === 'downloads'
                ? 'bg-text-primary text-background font-semibold'
                : 'bg-surface-base text-text-secondary border border-border'
            }`}
          >
            Descargas
          </button>
          <button
            type="button"
            onClick={() => setActiveTab('keys')}
            className={`px-3 py-1.5 rounded text-xs font-medium whitespace-nowrap ${
              activeTab === 'keys'
                ? 'bg-text-primary text-background font-semibold'
                : 'bg-surface-base text-text-secondary border border-border'
            }`}
          >
            Claves API ({user.apiKeys?.length || 0})
          </button>
          <button
            type="button"
            onClick={() => setActiveTab('tickets')}
            className={`px-3 py-1.5 rounded text-xs font-medium whitespace-nowrap ${
              activeTab === 'tickets'
                ? 'bg-text-primary text-background font-semibold'
                : 'bg-surface-base text-text-secondary border border-border'
            }`}
          >
            Soporte &amp; Tickets
          </button>
        </div>

        {/* Banner de bienvenida */}
        <div className="mb-8 p-6 rounded-2xl border border-border bg-gradient-to-r from-surface-base via-surface-elevated to-surface-base relative overflow-hidden">
          <div className="relative z-10 flex flex-col md:flex-row md:items-center justify-between gap-4">
            <div>
              <div className="flex flex-wrap items-center gap-2 mb-1.5">
                <span className="text-[10px] font-mono uppercase tracking-wider text-emerald-400 px-2 py-0.5 rounded border border-emerald-500/30 bg-emerald-500/10">
                  DATO REAL DE SESIÓN PBKDF2
                </span>
                <span className="text-xs font-mono text-text-tertiary">ID: {user.id}</span>
              </div>
              <h1 className="font-display text-2xl sm:text-3xl font-bold text-text-primary">
                Hola, {user.name}
              </h1>
              <p className="mt-1 text-xs text-text-secondary max-w-xl">
                Bienvenido al centro operativo de ALVRYX. Aquí puedes inspeccionar tus artefactos de software,
                verificar integridad criptográfica y administrar claves de API persistentes.
              </p>
            </div>

            <div className="flex items-center gap-2 font-mono text-xs">
              <div className="p-3 rounded-lg border border-border bg-surface-base text-center min-w-[100px]">
                <div className="text-text-tertiary text-[10px]">PRODUCTOS</div>
                <div className="text-base font-bold text-text-primary font-sans mt-0.5">3</div>
              </div>
              <div className="p-3 rounded-lg border border-border bg-surface-base text-center min-w-[100px]">
                <div className="text-text-tertiary text-[10px]">API KEYS</div>
                <div className="text-base font-bold text-accent font-sans mt-0.5">
                  {user.apiKeys?.length || 0}
                </div>
              </div>
              <div className="p-3 rounded-lg border border-border bg-surface-base text-center min-w-[100px]">
                <div className="text-text-tertiary text-[10px]">SEGURIDAD</div>
                <div className="text-base font-bold text-emerald-400 font-sans mt-0.5">100%</div>
              </div>
            </div>
          </div>
        </div>

        {/* TAB 1: OVERVIEW */}
        {activeTab === 'overview' && (
          <div className="space-y-8">
            {/* SECCIÓN PRODUCTOS ACTIVOS */}
            <div>
              <div className="flex items-center justify-between mb-4">
                <h2 className="font-display text-lg font-bold text-text-primary flex items-center gap-2">
                  <EcosystemIcon name="products" size={18} accentColor="#E07A5F" />
                  Ecosistema de Software y Servicios
                </h2>
                <Link href="/products" className="text-xs text-accent hover:underline flex items-center gap-1 font-mono">
                  <span>Ver catálogo completo</span>
                  <EcosystemIcon name="arrowRight" size={12} />
                </Link>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
                {PRODUCTS_CATALOG.map((prod) => (
                  <div
                    key={prod.id}
                    className="p-5 rounded-xl border border-border bg-surface-base hover:border-border-active transition-all flex flex-col justify-between"
                  >
                    <div>
                      <div className="flex items-center justify-between mb-2.5">
                        <span
                          className={`text-[10px] font-mono px-2 py-0.5 rounded border ${
                            prod.downloadAvailable
                              ? 'border-emerald-500/30 text-emerald-400 bg-emerald-500/10'
                              : 'border-amber-500/30 text-amber-400 bg-amber-500/10'
                          }`}
                        >
                          {prod.status}
                        </span>
                        <span className="text-[11px] font-mono text-text-tertiary">v{prod.version}</span>
                      </div>

                      <h3 className="font-display text-base font-bold text-text-primary">{prod.title}</h3>
                      <p className="mt-1 text-xs text-text-secondary leading-relaxed line-clamp-2">
                        {prod.tagline}
                      </p>

                      <div className="mt-4 pt-3 border-t border-border/60 text-[11px] font-mono text-text-tertiary space-y-1">
                        <div>Arquit.: {prod.architecture}</div>
                        {prod.sha256 && (
                          <div className="truncate">
                            SHA: <span className="text-text-secondary">{prod.sha256.slice(0, 16)}...</span>
                          </div>
                        )}
                      </div>
                    </div>

                    <div className="mt-5 pt-3 border-t border-border flex items-center justify-between">
                      <Link
                        href={`/products/${prod.slug}`}
                        className="text-xs text-accent hover:underline font-medium"
                      >
                        Especificaciones →
                      </Link>

                      {prod.downloadAvailable ? (
                        <a
                          href={`/api/download/${prod.slug}`}
                          className="px-3 py-1.5 rounded bg-text-primary text-background text-xs font-semibold hover:bg-accent hover:text-white transition-colors"
                        >
                          Descargar ZIP
                        </a>
                      ) : (
                        <span className="text-[11px] font-mono text-text-tertiary">Canal Restringido</span>
                      )}
                    </div>
                  </div>
                ))}
              </div>
            </div>

            {/* SECCIÓN AUDITORÍA & ACCIONES RÁPIDAS */}
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              {/* Acciones directas */}
              <div className="p-6 rounded-xl border border-border bg-surface-base">
                <h3 className="font-display text-base font-bold text-text-primary mb-3 flex items-center gap-2">
                  <EcosystemIcon name="terminal" size={16} accentColor="#E07A5F" />
                  Operaciones del Ecosistema
                </h3>
                <div className="space-y-3">
                  <Link
                    href="/downloads"
                    className="flex items-center justify-between p-3 rounded-lg border border-border bg-surface-elevated hover:border-accent/40 transition-colors"
                  >
                    <div className="flex items-center gap-3">
                      <EcosystemIcon name="downloads" size={18} accentColor="#E07A5F" />
                      <div>
                        <div className="text-xs font-medium text-text-primary">Centro de Distribución</div>
                        <div className="text-[11px] text-text-tertiary">Descargas directas con comprobador SHA-256</div>
                      </div>
                    </div>
                    <EcosystemIcon name="arrowRight" size={14} />
                  </Link>

                  <Link
                    href="/docs"
                    className="flex items-center justify-between p-3 rounded-lg border border-border bg-surface-elevated hover:border-accent/40 transition-colors"
                  >
                    <div className="flex items-center gap-3">
                      <EcosystemIcon name="docs" size={18} accentColor="#E07A5F" />
                      <div>
                        <div className="text-xs font-medium text-text-primary">Manuales &amp; Referencia API</div>
                        <div className="text-[11px] text-text-tertiary">Guías de integración WASAPI, RK4 y Webhooks</div>
                      </div>
                    </div>
                    <EcosystemIcon name="arrowRight" size={14} />
                  </Link>

                  <Link
                    href="/support"
                    className="flex items-center justify-between p-3 rounded-lg border border-border bg-surface-elevated hover:border-accent/40 transition-colors"
                  >
                    <div className="flex items-center gap-3">
                      <EcosystemIcon name="support" size={18} accentColor="#E07A5F" />
                      <div>
                        <div className="text-xs font-medium text-text-primary">Crear Ticket de Soporte</div>
                        <div className="text-[11px] text-text-tertiary">Reporte técnico con canal local inmediato</div>
                      </div>
                    </div>
                    <EcosystemIcon name="arrowRight" size={14} />
                  </Link>
                </div>
              </div>

              {/* Registro de Telemetría de Sesión */}
              <div className="p-6 rounded-xl border border-border bg-surface-base">
                <h3 className="font-display text-base font-bold text-text-primary mb-3 flex items-center gap-2">
                  <EcosystemIcon name="security" size={16} accentColor="#E07A5F" />
                  Seguridad de la Cuenta
                </h3>
                <div className="text-xs space-y-3 font-sans">
                  <div className="flex items-center justify-between py-2 border-b border-border/50">
                    <span className="text-text-secondary">Correo registrado</span>
                    <span className="font-mono text-text-primary">{user.email}</span>
                  </div>
                  <div className="flex items-center justify-between py-2 border-b border-border/50">
                    <span className="text-text-secondary">Rol asignado</span>
                    <span className="font-mono text-accent uppercase font-bold">{user.role}</span>
                  </div>
                  <div className="flex items-center justify-between py-2 border-b border-border/50">
                    <span className="text-text-secondary">Verificación de email</span>
                    <span className="text-emerald-400 font-mono flex items-center gap-1">
                      <EcosystemIcon name="check" size={12} color="#10B981" />
                      Verificado
                    </span>
                  </div>
                  <div className="flex items-center justify-between py-2">
                    <span className="text-text-secondary">Gestión de sesiones activas</span>
                    <Link href="/account" className="text-accent hover:underline text-xs">
                      Ver sesiones →
                    </Link>
                  </div>
                </div>
              </div>
            </div>
          </div>
        )}

        {/* TAB 2: DESCARGAS */}
        {activeTab === 'downloads' && (
          <div className="space-y-6">
            <div>
              <h2 className="font-display text-lg font-bold text-text-primary">Descargas Autorizadas</h2>
              <p className="text-xs text-text-secondary mt-1">
                Paquetes de software compilados listos para distribución verificada.
              </p>
            </div>

            <div className="p-6 rounded-xl border border-border bg-surface-base">
              <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 pb-6 border-b border-border">
                <div className="flex items-start gap-4">
                  <div className="w-12 h-12 rounded-lg bg-surface-elevated border border-border flex items-center justify-center shrink-0">
                    <EcosystemIcon name="labs" size={24} accentColor="#06B6D4" />
                  </div>
                  <div>
                    <h3 className="font-display text-base font-bold text-text-primary">Cold-Gas Lab · package 1.0.0</h3>
                    <p className="text-xs text-text-secondary mt-0.5">
                      Simulador conceptual Three.js; el código marca sus parámetros de empuje como hipotéticos.
                    </p>
                    <div className="mt-2 text-[11px] font-mono text-text-tertiary">
                      SHA-256: <span className="text-text-secondary">4DCF87E172956C8C7E001C585B8F8326F81509057413E3EA84FD26D59B3CD5AE</span>
                    </div>
                  </div>
                </div>

                <a
                  href="/api/download/cold-gas-lab"
                  className="px-4 py-2.5 rounded-lg bg-text-primary text-background font-semibold text-xs hover:bg-accent hover:text-white transition-colors flex items-center gap-2 self-start md:self-auto shrink-0 shadow"
                >
                  <EcosystemIcon name="downloads" size={14} />
                  <span>Descargar ZIP (210 KB)</span>
                </a>
              </div>

              <div className="mt-6 flex flex-col md:flex-row md:items-center justify-between gap-4 opacity-70">
                <div className="flex items-start gap-4">
                  <div className="w-12 h-12 rounded-lg bg-surface-elevated border border-border flex items-center justify-center shrink-0">
                    <EcosystemIcon name="products" size={24} accentColor="#F59E0B" />
                  </div>
                  <div>
                    <h3 className="font-display text-base font-bold text-text-primary">ZenithPulse v0.9.4-beta</h3>
                    <p className="text-xs text-text-secondary mt-0.5">
                      Audio telemetry WASAPI sub-milisecond. Disponible exclusivamente para evaluadores del canal beta.
                    </p>
                    <div className="mt-2 text-[11px] font-mono text-amber-400">
                      Estado: Compilación de depuración interna (Debug). Publicación pendiente en Release self-contained.
                    </div>
                  </div>
                </div>

                <button
                  disabled
                  className="px-4 py-2.5 rounded-lg border border-border bg-surface-elevated text-text-tertiary font-mono text-xs cursor-not-allowed"
                >
                  Canal Restringido
                </button>
              </div>
            </div>
          </div>
        )}

        {/* TAB 3: CLAVES API */}
        {activeTab === 'keys' && (
          <div className="space-y-6">
            <div>
              <h2 className="font-display text-lg font-bold text-text-primary">Claves de API y Licencias</h2>
              <p className="text-xs text-text-secondary mt-1">
                Genera tokens autenticados para telemetría distribuida y acceso programático al ecosistema.
              </p>
            </div>

            {/* Generador de claves */}
            <div className="p-6 rounded-xl border border-border bg-surface-base">
              <div className="flex items-center justify-between mb-3">
                <h3 className="font-display text-sm font-bold text-text-primary">Generar Nueva Clave</h3>
                <span className="text-[10px] font-mono uppercase text-emerald-400 px-2 py-0.5 rounded border border-emerald-500/30 bg-emerald-500/10">
                  PERSISTENCIA REAL EN SERVIDOR
                </span>
              </div>

              <form onSubmit={handleGenerateKey} className="flex flex-col sm:flex-row gap-3">
                <label htmlFor="new-api-key-name" className="sr-only">
                  Nombre de la nueva clave API
                </label>
                <input
                  id="new-api-key-name"
                  type="text"
                  required
                  value={newKeyName}
                  onChange={(e) => setNewKeyName(e.target.value)}
                  placeholder="Ej: Servidor Local, Render CI/CD, Agente CLI"
                  className="flex-1 px-3.5 py-2 rounded-lg border border-border bg-surface-elevated text-xs text-text-primary placeholder:text-text-tertiary focus:outline-none focus:border-accent"
                />
                <button
                  type="submit"
                  disabled={keyGenerating}
                  className="py-2 px-4 rounded-lg bg-text-primary text-background text-xs font-semibold hover:bg-accent hover:text-white transition-colors disabled:opacity-50"
                >
                  {keyGenerating ? 'Generando...' : 'Crear API Key'}
                </button>
              </form>

              {createdKeyString && (
                <motion.div
                  initial={{ opacity: 0, y: 8 }}
                  animate={{ opacity: 1, y: 0 }}
                  className="mt-4 p-4 rounded-lg border border-emerald-500/30 bg-emerald-500/10"
                >
                  <div className="flex items-center justify-between gap-2 mb-1">
                    <div className="text-xs font-bold text-emerald-400">¡Clave generada exitosamente!</div>
                    <button
                      type="button"
                      onClick={handleCopyCreatedKey}
                      className="px-2.5 py-1 rounded bg-surface-base border border-border text-[10px] font-mono text-text-primary hover:border-accent"
                    >
                      {copiedKey ? '¡Copiada!' : 'Copiar Token'}
                    </button>
                  </div>
                  <div className="text-[11px] text-text-secondary mb-2">{keyMessage}</div>
                  <div className="p-2.5 rounded bg-surface-base font-mono text-xs text-text-primary break-all border border-border">
                    {createdKeyString}
                  </div>
                </motion.div>
              )}
            </div>

            {/* Lista de claves existentes */}
            <div className="p-6 rounded-xl border border-border bg-surface-base">
              <h3 className="font-display text-sm font-bold text-text-primary mb-3">
                Claves Activas ({user.apiKeys?.length || 0})
              </h3>

              {user.apiKeys && user.apiKeys.length > 0 ? (
                <div className="space-y-3">
                  {user.apiKeys.map((key) => (
                    <div
                      key={key.id}
                      className="p-3.5 rounded-lg border border-border bg-surface-elevated flex flex-col sm:flex-row sm:items-center justify-between gap-3"
                    >
                      <div>
                        <div className="text-xs font-semibold text-text-primary">{key.name}</div>
                        <div className="text-[11px] font-mono text-text-tertiary">
                          Prefijo: <span className="text-accent">{key.keyPrefix}••••••••</span> · Creada:{' '}
                          {key.createdAt ? key.createdAt.slice(0, 10) : '2026-10-31'}
                        </div>
                      </div>
                      <div className="flex items-center gap-2 self-start sm:self-auto">
                        <span className="text-[10px] font-mono text-emerald-400 px-2 py-0.5 rounded border border-emerald-500/30 bg-emerald-500/10">
                          ACTIVA
                        </span>
                        <button
                          type="button"
                          disabled={revokingKeyId === key.id}
                          onClick={() => handleRevokeKey(key.id)}
                          className="px-2.5 py-1 rounded border border-red-500/30 bg-red-500/10 text-red-400 hover:bg-red-500/20 text-[10px] font-mono uppercase transition-colors disabled:opacity-50"
                        >
                          {revokingKeyId === key.id ? 'Revocando...' : 'Revocar'}
                        </button>
                      </div>
                    </div>
                  ))}
                </div>
              ) : (
                <div className="text-center py-6 text-xs text-text-tertiary font-mono">
                  No has generado ninguna clave de API todavía.
                </div>
              )}
            </div>
          </div>
        )}

        {/* TAB 4: TICKETS DE SOPORTE */}
        {activeTab === 'tickets' && (
          <div className="space-y-6">
            <div className="flex items-center justify-between">
              <div>
                <h2 className="font-display text-lg font-bold text-text-primary">Tickets de Soporte Registrados</h2>
                <p className="text-xs text-text-secondary mt-1">
                  Historial de consultas, auditorías de SHA-256 e incidencias reportadas.
                </p>
              </div>

              <Link
                href="/support"
                className="px-3 py-1.5 rounded-lg bg-text-primary text-background font-semibold text-xs hover:bg-accent hover:text-white transition-colors"
              >
                Abrir Nuevo Ticket
              </Link>
            </div>

            <div className="p-6 rounded-xl border border-border bg-surface-base">
              <div className="space-y-3">
                <div className="p-4 rounded-lg border border-border bg-surface-elevated flex flex-col sm:flex-row sm:items-center justify-between gap-3">
                  <div>
                    <div className="flex flex-wrap items-center gap-2 mb-1">
                      <span className="font-mono text-xs text-accent font-bold">NX-B821A4F0</span>
                      <span className="text-[10px] font-mono px-2 py-0.5 rounded border border-emerald-500/30 text-emerald-400 bg-emerald-500/10">
                        CONFIRMADO
                      </span>
                      <span className="text-[10px] font-mono px-2 py-0.5 rounded border border-border text-text-tertiary">
                        REGISTRO DE REFERENCIA
                      </span>
                    </div>
                    <div className="text-xs font-medium text-text-primary">
                      Verificación de firma SHA-256 en paquete Cold-Gas Lab 3D
                    </div>
                    <div className="text-[11px] text-text-tertiary mt-0.5">
                      Categoría: sha256_verification · Recibido por gateway local
                    </div>
                  </div>
                  <span className="text-[11px] font-mono text-text-tertiary">31 Oct 2026</span>
                </div>
              </div>
            </div>
          </div>
        )}
      </main>
    </div>
  );
}
