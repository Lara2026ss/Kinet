'use client';

import React, { useState } from 'react';
import { useRouter } from 'next/navigation';
import Link from 'next/link';
import { ArrowUpRight, LogOut, ShieldCheck, UserCheck } from 'lucide-react';
import { useAuth } from '@/components/auth/AuthContext';
import { Navbar } from '@/components/layout/Navbar';
import { Footer } from '@/components/layout/Footer';
import { ProfileAvatarManager } from '@/components/account/ProfileAvatarManager';

export default function AccountPage() {
  const router = useRouter();
  const { user, loading, logout } = useAuth();
  const [localDisplayName, setLocalDisplayName] = useState('');

  async function signOut() {
    await logout();
    router.push('/login');
  }

  const effectiveName = localDisplayName.trim() || user?.name || 'Invitado ALVRYX';

  return (
    <div className="site-shell bg-[#0A0F14] text-[#F4F7F9]">
      <Navbar />

      <main id="main-content" className="pt-28 sm:pt-36 pb-24 px-6 sm:px-10 lg:px-20">
        <div className="max-w-[1120px] mx-auto space-y-10">
          <nav aria-label="Breadcrumb" className="flex items-center gap-2 font-mono text-[11px] text-[#8FD8E8]">
            <Link href="/" className="hover:text-white">Home</Link>
            <span aria-hidden="true">/</span>
            <span className="text-[#9BB0C1]">Account &amp; Profile</span>
          </nav>

          <header className="flex flex-col md:flex-row md:items-end justify-between gap-6 pb-8 border-b border-white/10">
            <div className="space-y-3">
              <div className="font-mono text-[11px] tracking-[0.15em] uppercase text-[#8FD8E8]">
                ALVRYX · IDENTIDAD Y PERFIL
              </div>
              <h1 className="font-display text-[clamp(2.4rem,5.8vw,4.4rem)] font-semibold tracking-[-0.055em] leading-[0.96]">
                {loading ? 'Verificando sesión…' : user ? 'Perfil activo' : 'Cuenta y vista previa'}
              </h1>
            </div>

            <div className="flex flex-wrap gap-3">
              {user ? (
                <>
                  <Link
                    href="/dashboard"
                    className="inline-flex items-center gap-2 min-h-[44px] px-4 rounded-full border border-white/15 bg-white/[0.05] text-xs font-medium text-white hover:bg-white/10 transition-colors"
                  >
                    <span>Ir al espacio</span>
                    <ArrowUpRight size={14} aria-hidden="true" />
                  </Link>
                  <button
                    type="button"
                    onClick={signOut}
                    className="inline-flex items-center gap-2 min-h-[44px] px-4 rounded-full border border-red-400/30 bg-red-500/10 text-xs font-medium text-red-200 hover:bg-red-500/20 transition-colors cursor-pointer"
                  >
                    <LogOut size={14} aria-hidden="true" />
                    <span>Cerrar sesión</span>
                  </button>
                </>
              ) : (
                <>
                  <Link
                    href="/login"
                    className="inline-flex items-center gap-2 min-h-[44px] px-5 rounded-full bg-[#0070F3] text-white text-xs font-semibold hover:bg-[#1A82FF] transition-colors"
                  >
                    <span>Iniciar sesión</span>
                    <ArrowUpRight size={14} aria-hidden="true" />
                  </Link>
                  <Link
                    href="/register"
                    className="inline-flex items-center gap-2 min-h-[44px] px-5 rounded-full border border-white/15 bg-white/[0.05] text-xs font-medium text-white hover:bg-white/10 transition-colors"
                  >
                    <span>Crear cuenta temporal</span>
                  </Link>
                </>
              )}
            </div>
          </header>

          {/* Estado real de autenticación */}
          <section className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <div className="p-6 sm:p-8 rounded-[24px] border border-white/10 bg-[#0F1720] space-y-5">
              <div className="flex items-center gap-2.5 font-mono text-[10px] tracking-[0.14em] uppercase text-[#8FD8E8]">
                <UserCheck size={15} aria-hidden="true" />
                <span>ESTADO DE SESIÓN</span>
              </div>
              {user ? (
                <dl className="space-y-3 text-sm">
                  <div className="flex justify-between gap-4 pb-3 border-b border-white/10">
                    <dt className="text-[#9BB0C1]">Nombre visible</dt>
                    <dd className="text-white font-medium">{effectiveName}</dd>
                  </div>
                  <div className="flex justify-between gap-4 pb-3 border-b border-white/10">
                    <dt className="text-[#9BB0C1]">Correo</dt>
                    <dd className="text-white font-mono text-xs">{user.email}</dd>
                  </div>
                  <div className="flex justify-between gap-4 pb-3 border-b border-white/10">
                    <dt className="text-[#9BB0C1]">Rol</dt>
                    <dd className="text-[#8FD8E8] font-mono text-xs uppercase">{user.role}</dd>
                  </div>
                  <div className="flex justify-between gap-4">
                    <dt className="text-[#9BB0C1]">Almacenamiento</dt>
                    <dd className="text-amber-200 text-xs text-right">Memoria del servidor (no persistente)</dd>
                  </div>
                </dl>
              ) : (
                <div className="space-y-3 text-sm text-[#B8C7D4]">
                  <p>
                    Actualmente navegas sin sesión iniciada. Puedes probar el flujo completo de registro/acceso en memoria o probar localmente el gestor de imagen de perfil abajo.
                  </p>
                  <p className="text-xs text-[#8FA4B5]">
                    Para persistencia en producción se requiere conectar un proveedor externo de identidad y almacenamiento (ej. Firebase Authentication + Cloud Storage).
                  </p>
                </div>
              )}
            </div>

            <div className="p-6 sm:p-8 rounded-[24px] border border-white/10 bg-[#0F1720] space-y-5">
              <div className="flex items-center gap-2.5 font-mono text-[10px] tracking-[0.14em] uppercase text-[#8FD8E8]">
                <ShieldCheck size={15} aria-hidden="true" />
                <span>NOMBRE DE VISTA PREVIA LOCAL</span>
              </div>
              <div className="space-y-3">
                <label htmlFor="profile-display-name" className="block text-xs font-mono uppercase text-[#9BB0C1]">
                  Nombre visible (vista previa en sesión)
                </label>
                <input
                  id="profile-display-name"
                  type="text"
                  value={localDisplayName}
                  onChange={(e) => setLocalDisplayName(e.target.value)}
                  placeholder={user?.name || 'Tu nombre visible'}
                  className="w-full min-h-[46px] px-4 rounded-xl border border-white/15 bg-[#0A1016] text-[16px] sm:text-sm text-white placeholder:text-[#6D8296] focus:outline-none focus:border-[#0070F3]"
                />
                <p className="text-xs text-[#8FA4B5] leading-relaxed">
                  Los cambios de nombre y avatar en esta interfaz actúan como vista previa local y no sobrescriben una base de datos externa.
                </p>
              </div>
            </div>
          </section>

          {/* Gestor interactivo de carga, validación y recorte de imagen de perfil */}
          <ProfileAvatarManager displayName={effectiveName} />
        </div>
      </main>

      <Footer />
    </div>
  );
}
