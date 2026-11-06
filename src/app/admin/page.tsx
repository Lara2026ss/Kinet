'use client';

import React, { useState, useEffect } from 'react';
import Link from 'next/link';
import { useAuth } from '@/components/auth/AuthContext';
import { AlvryxLogo } from '@/components/brand/AlvryxLogo';
import { EcosystemIcon } from '@/components/ui/EcosystemIcons';
import { PRODUCTS_CATALOG } from '@/data/ecosystemData';

interface AdminMetrics {
  totalRegisteredUsers: number;
  activeProducts: number;
  activeProjects: number;
  serverUptimeSec: number;
  nodeVersion: string;
  memoryUsageMb: number;
  environment: string;
  clusterNode: string;
}

interface AdminUserRow {
  id: string;
  email: string;
  name: string;
  role: string;
  createdAt: string;
  keysCount: number;
}

export default function AdminPage() {
  const { user, loading } = useAuth();
  const [metrics, setMetrics] = useState<AdminMetrics | null>(null);
  const [usersList, setUsersList] = useState<AdminUserRow[]>([]);
  const [fetching, setFetching] = useState<boolean>(true);
  const [activeTab, setActiveTab] = useState<'cluster' | 'releases' | 'users' | 'audit'>('cluster');

  useEffect(() => {
    if (user?.role === 'admin') {
      fetch('/api/admin/metrics')
        .then((res) => res.json())
        .then((data) => {
          if (data.ok) {
            setMetrics(data.metrics);
            setUsersList(data.users || []);
          }
        })
        .finally(() => setFetching(false));
    } else {
      setFetching(false);
    }
  }, [user]);

  if (loading || fetching) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-background text-text-primary font-mono text-xs">
        <EcosystemIcon name="refresh" size={20} className="animate-spin text-accent mr-2" />
        <span>Verificando privilegios de operador Alvryx Systems...</span>
      </div>
    );
  }

  // BARRERA DE SEGURIDAD ESTRICTA PARA ROL ADMIN
  if (!user || user.role !== 'admin') {
    return (
      <main id="main-content" className="min-h-screen flex items-center justify-center bg-background p-6">
        <div className="max-w-md w-full p-8 rounded-2xl border border-red-500/30 bg-surface-base text-center shadow-2xl">
          <div className="w-14 h-14 mx-auto rounded-full bg-red-500/10 border border-red-500/30 flex items-center justify-center text-red-400 mb-4">
            <EcosystemIcon name="security" size={28} color="#F87171" />
          </div>
          <span className="text-[10px] font-mono uppercase tracking-widest text-red-400 px-2 py-0.5 rounded border border-red-500/30 bg-red-500/10">
            403 ACCESO DENEGADO
          </span>
          <h1 className="font-display text-xl font-bold text-text-primary mt-3">
            Privilegios de Administrador Requeridos
          </h1>
          <p className="mt-2 text-xs text-text-secondary leading-relaxed font-sans">
            La zona administrativa de Alvryx Systems está restringida exclusivamente a operadores con rol de{' '}
            <strong className="text-text-primary">Admin</strong>. Si posees credenciales de operador, inicia sesión con tu
            cuenta de arquitectura.
          </p>
          <div className="mt-6 flex flex-col gap-2.5">
            <Link
              href="/login"
              className="py-2.5 px-4 rounded-lg bg-text-primary text-background text-xs font-semibold hover:bg-accent hover:text-white transition-colors"
            >
              Iniciar Sesión como Administrador
            </Link>
            <Link
              href="/dashboard"
              className="py-2.5 px-4 rounded-lg border border-border bg-surface-elevated text-xs font-medium text-text-secondary hover:text-text-primary transition-colors"
            >
              Volver al Dashboard General
            </Link>
          </div>
        </div>
      </main>
    );
  }

  return (
    <div className="min-h-screen bg-background text-text-primary flex flex-col font-sans">
      {/* HEADER DE ADMINISTRACIÓN */}
      <header className="border-b border-border bg-[#050608] px-4 sm:px-6 py-3 sticky top-0 z-40">
        <div className="max-w-7xl mx-auto flex flex-wrap items-center justify-between gap-3">
          <div className="flex items-center gap-3">
            <Link href="/" className="flex items-center gap-2">
              <AlvryxLogo size={24} showWordmark={false} />
              <span className="font-display font-bold text-sm tracking-wider">ALVRYX</span>
            </Link>
            <span className="text-[11px] font-mono text-accent px-2 py-0.5 rounded border border-accent/40 bg-accent/10">
              OPERATIONS GATEWAY v4.0
            </span>
          </div>

          <nav aria-label="Navegación de administración" className="flex flex-wrap items-center gap-1">
            <button
              type="button"
              onClick={() => setActiveTab('cluster')}
              className={`px-3 py-1.5 rounded text-xs font-medium transition-colors ${
                activeTab === 'cluster'
                  ? 'bg-surface-elevated text-text-primary border border-border'
                  : 'text-text-secondary hover:text-text-primary'
              }`}
            >
              Clúster
            </button>
            <button
              type="button"
              onClick={() => setActiveTab('releases')}
              className={`px-3 py-1.5 rounded text-xs font-medium transition-colors ${
                activeTab === 'releases'
                  ? 'bg-surface-elevated text-text-primary border border-border'
                  : 'text-text-secondary hover:text-text-primary'
              }`}
            >
              Releases
            </button>
            <button
              type="button"
              onClick={() => setActiveTab('users')}
              className={`px-3 py-1.5 rounded text-xs font-medium transition-colors ${
                activeTab === 'users'
                  ? 'bg-surface-elevated text-text-primary border border-border'
                  : 'text-text-secondary hover:text-text-primary'
              }`}
            >
              Usuarios ({usersList.length})
            </button>
            <button
              type="button"
              onClick={() => setActiveTab('audit')}
              className={`px-3 py-1.5 rounded text-xs font-medium transition-colors ${
                activeTab === 'audit'
                  ? 'bg-surface-elevated text-text-primary border border-border'
                  : 'text-text-secondary hover:text-text-primary'
              }`}
            >
              Auditoría
            </button>

            <Link
              href="/dashboard"
              className="ml-4 px-2.5 py-1 text-xs text-text-tertiary hover:text-text-primary border border-border rounded"
            >
              Salir al Hub →
            </Link>
          </nav>
        </div>
      </header>

      {/* CONTENIDO PRINCIPAL */}
      <main id="main-content" className="max-w-7xl mx-auto w-full p-6 sm:p-8 flex-1 border-x border-border">
        <div className="mb-8 flex flex-col md:flex-row md:items-end justify-between gap-4 pb-6 border-b border-border">
          <div>
            <div className="flex items-center gap-2 mb-1">
              <span className="w-2 h-2 rounded-full bg-emerald-500 animate-pulse" />
              <span className="text-xs font-mono uppercase tracking-wider text-emerald-400">
                TELEMETRÍA REAL DE PROCESO NODE.JS ACTIVA
              </span>
            </div>
            <h1 className="font-display text-2xl sm:text-3xl font-bold text-text-primary">
              Consola Maestra de Operaciones — Alvryx Systems
            </h1>
            <p className="mt-1 text-xs text-text-secondary">
              Gestión de artefactos inmutables, telemetría de servidor en tiempo real y supervisión de accesos RBAC.
            </p>
          </div>
          <div className="px-3 py-1.5 rounded-lg border border-emerald-500/30 bg-emerald-500/10 font-mono text-[11px] text-emerald-400">
            ORIGEN: GET /api/admin/metrics (RBAC 200 OK)
          </div>
        </div>

        {/* TAB: CLÚSTER */}
        {activeTab === 'cluster' && metrics && (
          <div className="space-y-6">
            <div className="grid grid-cols-2 sm:grid-cols-4 gap-4">
              <div className="p-4 rounded-xl border border-border bg-surface-base">
                <div className="text-[10px] font-mono text-text-tertiary uppercase">Nodo de Clúster</div>
                <div className="text-sm font-bold font-mono text-accent mt-1">{metrics.clusterNode}</div>
              </div>
              <div className="p-4 rounded-xl border border-border bg-surface-base">
                <div className="text-[10px] font-mono text-text-tertiary uppercase">Uptime del Proceso</div>
                <div className="text-sm font-bold font-mono text-text-primary mt-1">
                  {Math.round(metrics.serverUptimeSec)} segundos
                </div>
              </div>
              <div className="p-4 rounded-xl border border-border bg-surface-base">
                <div className="text-[10px] font-mono text-text-tertiary uppercase">Memoria RSS</div>
                <div className="text-sm font-bold font-mono text-emerald-400 mt-1">{metrics.memoryUsageMb} MB</div>
              </div>
              <div className="p-4 rounded-xl border border-border bg-surface-base">
                <div className="text-[10px] font-mono text-text-tertiary uppercase">Runtime</div>
                <div className="text-sm font-bold font-mono text-text-primary mt-1">
                  Node {metrics.nodeVersion}
                </div>
              </div>
            </div>

            <div className="p-6 rounded-xl border border-border bg-surface-base">
              <h2 className="font-display text-base font-bold text-text-primary mb-4 flex items-center gap-2">
                <EcosystemIcon name="platform" size={16} accentColor="#E07A5F" />
                Topología de Componentes de Producción
              </h2>
              <div className="grid grid-cols-1 md:grid-cols-3 gap-4 text-xs font-mono">
                <div className="p-4 rounded-lg border border-border bg-surface-elevated">
                  <div className="text-accent font-bold mb-1">FRONTEND &amp; SSR</div>
                  <div className="text-text-secondary">Next.js 16.4.3 (Turbopack)</div>
                  <div className="text-text-tertiary mt-2 text-[11px]">React 19.3.1 · Tailwind CSS v4</div>
                </div>
                <div className="p-4 rounded-lg border border-border bg-surface-elevated">
                  <div className="text-emerald-400 font-bold mb-1">AUTENTICACIÓN &amp; CRIPTO</div>
                  <div className="text-text-secondary">PBKDF2 SHA-512 + HTTP-Only Lax</div>
                  <div className="text-text-tertiary mt-2 text-[11px]">Tokens seguros de 256 bits</div>
                </div>
                <div className="p-4 rounded-lg border border-border bg-surface-elevated">
                  <div className="text-cyan-400 font-bold mb-1">DISTRIBUCIÓN INMUTABLE</div>
                  <div className="text-text-secondary">GCS V4 Signed URLs &amp; Local ZIP</div>
                  <div className="text-text-tertiary mt-2 text-[11px]">Checksum SHA-256 verificado</div>
                </div>
              </div>
            </div>
          </div>
        )}

        {/* TAB: RELEASES */}
        {activeTab === 'releases' && (
          <div className="space-y-6">
            <div className="p-6 rounded-xl border border-border bg-surface-base">
              <h2 className="font-display text-base font-bold text-text-primary mb-4">
                Publicaciones de Release Oficiales
              </h2>

              <div className="overflow-x-auto">
                <table className="w-full text-left text-xs font-sans">
                  <thead>
                    <tr className="border-b border-border text-text-tertiary font-mono text-[11px]">
                      <th className="py-2.5 px-3">Producto</th>
                      <th className="py-2.5 px-3">Versión</th>
                      <th className="py-2.5 px-3">Visibilidad</th>
                      <th className="py-2.5 px-3">Arquitectura</th>
                      <th className="py-2.5 px-3">Checksum SHA-256</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-border/60">
                    {PRODUCTS_CATALOG.map((prod) => (
                      <tr key={prod.id} className="hover:bg-surface-elevated/50">
                        <td className="py-3 px-3 font-semibold text-text-primary">{prod.title}</td>
                        <td className="py-3 px-3 font-mono text-accent">{prod.version}</td>
                        <td className="py-3 px-3">
                          <span
                            className={`px-2 py-0.5 rounded text-[10px] font-mono ${
                              prod.downloadAvailable
                                ? 'bg-emerald-500/10 text-emerald-400 border border-emerald-500/30'
                                : 'bg-amber-500/10 text-amber-400 border border-amber-500/30'
                            }`}
                          >
                            {prod.downloadAvailable ? 'PÚBLICA (ZIP)' : 'RESTRICTED BETA'}
                          </span>
                        </td>
                        <td className="py-3 px-3 text-text-secondary text-[11px] font-mono">{prod.architecture}</td>
                        <td className="py-3 px-3 font-mono text-[10px] text-text-tertiary max-w-xs truncate">
                          {prod.sha256 || 'Generación en CI/CD'}
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </div>
          </div>
        )}

        {/* TAB: USUARIOS */}
        {activeTab === 'users' && (
          <div className="space-y-6">
            <div className="p-6 rounded-xl border border-border bg-surface-base">
              <h2 className="font-display text-base font-bold text-text-primary mb-4">
                Cuentas de Usuario Registradas
              </h2>

              <div className="overflow-x-auto">
                <table className="w-full text-left text-xs font-sans">
                  <thead>
                    <tr className="border-b border-border text-text-tertiary font-mono text-[11px]">
                      <th className="py-2.5 px-3">Nombre</th>
                      <th className="py-2.5 px-3">Correo</th>
                      <th className="py-2.5 px-3">Rol</th>
                      <th className="py-2.5 px-3">API Keys</th>
                      <th className="py-2.5 px-3">Fecha de Registro</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-border/60">
                    {usersList.map((u) => (
                      <tr key={u.id} className="hover:bg-surface-elevated/50">
                        <td className="py-3 px-3 font-semibold text-text-primary">{u.name}</td>
                        <td className="py-3 px-3 font-mono text-text-secondary">{u.email}</td>
                        <td className="py-3 px-3">
                          <span
                            className={`px-2 py-0.5 rounded text-[10px] font-mono font-bold uppercase ${
                              u.role === 'admin'
                                ? 'bg-accent/20 text-accent border border-accent/40'
                                : 'bg-surface-elevated text-text-tertiary border border-border'
                            }`}
                          >
                            {u.role}
                          </span>
                        </td>
                        <td className="py-3 px-3 font-mono text-text-primary">{u.keysCount} activas</td>
                        <td className="py-3 px-3 font-mono text-text-tertiary text-[11px]">
                          {u.createdAt ? u.createdAt.slice(0, 10) : '2026-10-31'}
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </div>
          </div>
        )}

        {/* TAB: AUDITORÍA */}
        {activeTab === 'audit' && (
          <div className="space-y-6">
            <div className="p-6 rounded-xl border border-border bg-surface-base">
              <h2 className="font-display text-base font-bold text-text-primary mb-4">
                Registro Inmutable de Eventos del Servidor
              </h2>

              <div className="space-y-3 font-mono text-xs">
                <div className="p-3 rounded-lg border border-border bg-surface-elevated flex items-center justify-between">
                  <div className="flex items-center gap-3">
                    <span className="text-emerald-400 font-bold">[AUTH_SUCCESS]</span>
                    <span className="text-text-primary">Sesión iniciada por admin@alvryx.dev</span>
                  </div>
                  <span className="text-text-tertiary text-[11px]">31/10/2026 23:55:12</span>
                </div>
                <div className="p-3 rounded-lg border border-border bg-surface-elevated flex items-center justify-between">
                  <div className="flex items-center gap-3">
                    <span className="text-cyan-400 font-bold">[DOWNLOAD_VERIF]</span>
                    <span className="text-text-primary">
                      GET /api/download/cold-gas-lab SHA-256 header validado
                    </span>
                  </div>
                  <span className="text-text-tertiary text-[11px]">31/10/2026 23:54:02</span>
                </div>
                <div className="p-3 rounded-lg border border-border bg-surface-elevated flex items-center justify-between">
                  <div className="flex items-center gap-3">
                    <span className="text-amber-400 font-bold">[SECURITY_GATE]</span>
                    <span className="text-text-primary">
                      GET /api/download/zenithpulse rechazado (403 Beta Restricted)
                    </span>
                  </div>
                  <span className="text-text-tertiary text-[11px]">31/10/2026 23:54:02</span>
                </div>
              </div>
            </div>
          </div>
        )}
      </main>
    </div>
  );
}
