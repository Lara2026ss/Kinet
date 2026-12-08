'use client';

import React, { useEffect, useRef, useState } from 'react';
import { AnimatePresence, motion, useReducedMotion } from 'motion/react';
import {
  Check,
  ExternalLink,
  ImagePlus,
  Loader2,
  Sparkles,
  Trash2,
  X,
  ZoomIn,
} from 'lucide-react';
import type {
  EquipmentMode,
  ExperienceLevel,
  FitnessGoal,
  KinetUserProfile,
} from './routineGenerator';
import type { WeightUnit } from './KinetOptionsMenu';

interface KinetProfileViewProps {
  profile: KinetUserProfile;
  unit: WeightUnit;
  accentHex: string;
  onUpdateProfile: (next: KinetUserProfile) => void;
  onGeneratePlan: (profile: KinetUserProfile) => void;
}

const GOALS: { id: FitnessGoal; label: string; sub: string }[] = [
  { id: 'hypertrophy', label: 'Ganar músculo', sub: '8–12 reps · 90s descanso' },
  { id: 'strength', label: 'Fuerza máxima', sub: '5 reps · 2:30 descanso' },
  { id: 'endurance', label: 'Definición / tono', sub: '15 reps · 60s descanso' },
  { id: 'health', label: 'Salud y constancia', sub: '12 reps · ritmo cómodo' },
];

const LEVELS: { id: ExperienceLevel; label: string }[] = [
  { id: 'beginner', label: 'Principiante' },
  { id: 'intermediate', label: 'Intermedio' },
  { id: 'advanced', label: 'Avanzado' },
];

const EQUIPMENT: { id: EquipmentMode; label: string }[] = [
  { id: 'full_gym', label: 'Gimnasio completo' },
  { id: 'dumbbells', label: 'Solo mancuernas' },
  { id: 'bodyweight', label: 'Peso corporal' },
];

export function KinetProfileView({
  profile,
  unit,
  accentHex,
  onUpdateProfile,
  onGeneratePlan,
}: KinetProfileViewProps) {
  const prefersReduced = useReducedMotion();
  const fileRef = useRef<HTMLInputElement>(null);

  const [generated, setGenerated] = useState(false);
  const [uploadingAvatar, setUploadingAvatar] = useState(false);
  const [uploadError, setUploadError] = useState<string | null>(null);
  const [justUploaded, setJustUploaded] = useState(false);
  const [previewOpen, setPreviewOpen] = useState(false);

  const [googleStatus, setGoogleStatus] = useState<{
    configured: boolean;
    redirectUri: string;
  } | null>(null);
  const [showGoogleGuide, setShowGoogleGuide] = useState(false);

  useEffect(() => {
    let mounted = true;
    fetch('/api/auth/google/status')
      .then((r) => r.json())
      .then((data) => {
        if (mounted && data?.ok) {
          setGoogleStatus({
            configured: Boolean(data.configured),
            redirectUri: String(data.redirectUri || ''),
          });
        }
      })
      .catch(() => {
        // Ignore
      });
    return () => {
      mounted = false;
    };
  }, []);

  const persistProfilePatch = async (patch: Partial<KinetUserProfile>) => {
    try {
      await fetch('/api/kinet/session', {
        method: 'PATCH',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(patch),
      });
    } catch {
      // Ignore offline errors; local state already updated
    }
  };

  const handleAvatarFile = async (file: File | undefined) => {
    if (!file) return;
    setUploadError(null);
    if (!file.type.startsWith('image/')) {
      setUploadError('Selecciona una imagen PNG, JPG, WEBP o GIF.');
      return;
    }
    if (file.size > 4 * 1024 * 1024) {
      setUploadError('La imagen debe pesar menos de 4 MB.');
      return;
    }

    setUploadingAvatar(true);
    try {
      const form = new FormData();
      form.append('file', file);
      const res = await fetch('/api/kinet/upload', {
        method: 'POST',
        body: form,
      });
      const data = await res.json();
      if (!res.ok || !data.ok || !data.url) {
        setUploadError(data.error || 'No se pudo subir la imagen.');
        return;
      }

      const nextProfile: KinetUserProfile = {
        ...profile,
        avatarUrl: data.url,
      };
      onUpdateProfile(nextProfile);
      await persistProfilePatch({ avatarUrl: data.url });
      setJustUploaded(true);
      window.setTimeout(() => setJustUploaded(false), 1800);
    } catch {
      setUploadError('Error de red al subir tu foto.');
    } finally {
      setUploadingAvatar(false);
    }
  };

  const handleRemoveAvatar = async () => {
    onUpdateProfile({ ...profile, avatarUrl: null });
    await persistProfilePatch({ avatarUrl: null });
  };

  const handleDisconnectGoogle = async () => {
    try {
      const res = await fetch('/api/auth/google/disconnect', { method: 'POST' });
      const data = await res.json();
      if (data.ok && data.profile) {
        onUpdateProfile({
          ...profile,
          provider: 'local',
          email: undefined,
        });
      }
    } catch {
      // Ignore
    }
  };

  const triggerGenerate = async () => {
    onGeneratePlan(profile);
    await persistProfilePatch({
      name: profile.name,
      handle: profile.handle,
      goal: profile.goal,
      level: profile.level,
      daysPerWeek: profile.daysPerWeek,
      equipment: profile.equipment,
      bodyWeight: profile.bodyWeight,
    });
    setGenerated(true);
    window.setTimeout(() => setGenerated(false), 2200);
  };

  const initials = (profile.name || 'AK')
    .split(/\s+/)
    .slice(0, 2)
    .map((p) => p[0]?.toUpperCase() || '')
    .join('');

  return (
    <div className="space-y-5">
      {/* User Identity + Real Photo Upload with Scale-to-Preview Animation */}
      <section className="p-5 rounded-[20px] border border-[#EAECEF] bg-[#FAFAFB] space-y-5">
        <div className="flex flex-col sm:flex-row sm:items-center gap-4">
          <div className="relative group shrink-0">
            <button
              type="button"
              onClick={() => {
                if (profile.avatarUrl) setPreviewOpen(true);
                else fileRef.current?.click();
              }}
              aria-label={profile.avatarUrl ? 'Ampliar foto de perfil' : 'Subir foto de perfil'}
              className="relative w-[72px] h-[72px] rounded-2xl overflow-hidden border border-[#EAECEF] bg-white flex items-center justify-center shadow-[0_2px_10px_rgba(15,23,42,0.04)] cursor-pointer focus:outline-none"
            >
              <AnimatePresence mode="wait">
                {uploadingAvatar ? (
                  <motion.div
                    key="avatar-loading"
                    initial={{ opacity: 0, scale: 0.8 }}
                    animate={{ opacity: 1, scale: 1 }}
                    exit={{ opacity: 0, scale: 0.8 }}
                    className="flex flex-col items-center justify-center gap-1"
                  >
                    <Loader2 size={20} className="animate-spin" style={{ color: accentHex }} />
                    <span className="font-mono text-[9px] text-[#71717A]">Subiendo</span>
                  </motion.div>
                ) : profile.avatarUrl ? (
                  <motion.img
                    key={profile.avatarUrl}
                    src={profile.avatarUrl}
                    alt={profile.name}
                    initial={
                      prefersReduced
                        ? false
                        : { opacity: 0, scale: 0.72, filter: 'blur(6px)' }
                    }
                    animate={{ opacity: 1, scale: justUploaded ? [0.85, 1.06, 1] : 1, filter: 'blur(0px)' }}
                    transition={{ type: 'spring', stiffness: 360, damping: 24 }}
                    className="w-full h-full object-cover"
                  />
                ) : (
                  <motion.span
                    key="avatar-initials"
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    className="font-display text-xl font-semibold text-[#18181B]"
                  >
                    {initials || 'K'}
                  </motion.span>
                )}
              </AnimatePresence>

              {profile.avatarUrl && !uploadingAvatar && (
                <span className="absolute inset-0 bg-black/35 opacity-0 group-hover:opacity-100 transition-opacity flex items-center justify-center text-white">
                  <ZoomIn size={16} />
                </span>
              )}
            </button>
          </div>

          <div className="flex-1 min-w-0 space-y-2">
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
              <input
                type="text"
                aria-label="Tu nombre"
                placeholder="Tu nombre"
                value={profile.name}
                onChange={(e) => onUpdateProfile({ ...profile, name: e.target.value })}
                onBlur={() => persistProfilePatch({ name: profile.name })}
                className="w-full min-h-[38px] px-3 rounded-xl border border-[#EAECEF] bg-white text-sm font-medium text-[#18181B] focus:border-[#18181B] focus:outline-none"
              />
              <input
                type="text"
                aria-label="Tu usuario"
                placeholder="@usuario"
                value={profile.handle}
                onChange={(e) => onUpdateProfile({ ...profile, handle: e.target.value })}
                onBlur={() => persistProfilePatch({ handle: profile.handle })}
                className="w-full min-h-[38px] px-3 rounded-xl border border-[#EAECEF] bg-white text-sm font-mono text-[#52525B] focus:border-[#18181B] focus:outline-none"
              />
            </div>

            <div className="flex flex-wrap items-center gap-2">
              <input
                ref={fileRef}
                type="file"
                accept="image/png,image/jpeg,image/webp,image/gif"
                className="sr-only"
                onChange={(e) => {
                  handleAvatarFile(e.target.files?.[0]);
                  e.target.value = '';
                }}
              />
              <button
                type="button"
                onClick={() => fileRef.current?.click()}
                disabled={uploadingAvatar}
                className="inline-flex items-center gap-1.5 min-h-[32px] px-3 rounded-full border border-[#EAECEF] bg-white text-xs font-medium text-[#18181B] hover:border-[#D4D4D8] transition-colors cursor-pointer disabled:opacity-60"
              >
                <ImagePlus size={13} />
                <span>{profile.avatarUrl ? 'Cambiar foto real' : 'Subir foto real'}</span>
              </button>
              {profile.avatarUrl && (
                <>
                  <button
                    type="button"
                    onClick={() => setPreviewOpen(true)}
                    className="inline-flex items-center gap-1 min-h-[32px] px-2.5 rounded-full text-xs text-[#52525B] hover:text-[#18181B] transition-colors cursor-pointer"
                  >
                    <ZoomIn size={12} />
                    <span>Vista previa</span>
                  </button>
                  <button
                    type="button"
                    onClick={handleRemoveAvatar}
                    className="inline-flex items-center gap-1 min-h-[32px] px-2.5 rounded-full text-xs text-[#71717A] hover:text-red-600 transition-colors cursor-pointer"
                  >
                    <Trash2 size={12} />
                    <span>Quitar</span>
                  </button>
                </>
              )}
              {justUploaded && (
                <span className="inline-flex items-center gap-1 text-[11px] font-mono text-[#059669]">
                  <Check size={12} /> Guardada en servidor
                </span>
              )}
            </div>

            {uploadError && (
              <p className="text-[11px] text-red-600">{uploadError}</p>
            )}
          </div>
        </div>

        {/* Real Google Account Connection Strip */}
        <div className="p-3.5 rounded-[16px] border border-[#EAECEF] bg-white space-y-2.5">
          <div className="flex flex-wrap items-center justify-between gap-2.5">
            <div className="flex items-center gap-2.5 min-w-0">
              <svg width="18" height="18" viewBox="0 0 24 24" aria-hidden="true" className="shrink-0">
                <path fill="#4285F4" d="M22.56 12.25c0-.78-.07-1.53-.2-2.25H12v4.26h5.92a5.06 5.06 0 0 1-2.2 3.32v2.77h3.57c2.08-1.92 3.28-4.74 3.28-8.1Z" />
                <path fill="#34A853" d="M12 23c2.97 0 5.46-.98 7.28-2.66l-3.57-2.77c-.98.66-2.23 1.06-3.71 1.06-2.86 0-5.29-1.93-6.16-4.53H2.18v2.84C3.99 20.53 7.7 23 12 23Z" />
                <path fill="#FBBC05" d="M5.84 14.09c-.22-.66-.35-1.36-.35-2.09s.13-1.43.35-2.09V7.07H2.18C1.43 8.55 1 10.22 1 12s.43 3.45 1.18 4.93l2.85-2.22.81-.62Z" />
                <path fill="#EA4335" d="M12 5.38c1.62 0 3.06.56 4.21 1.64l3.15-3.15C17.45 2.09 14.97 1 12 1 7.7 1 3.99 3.47 2.18 7.07l3.66 2.84c.87-2.6 3.3-4.53 6.16-4.53Z" />
              </svg>
              <div className="min-w-0">
                <p className="text-xs font-semibold text-[#18181B] truncate">
                  {profile.provider === 'google' && profile.email
                    ? `Conectado: ${profile.email}`
                    : 'Cuenta de Google'}
                </p>
                <p className="text-[11px] text-[#71717A] truncate">
                  {profile.provider === 'google'
                    ? 'Sincroniza tu foto real de Google y tus grupos en Kinet.'
                    : 'Conecta tu cuenta real para importar tu foto de perfil y nombre.'}
                </p>
              </div>
            </div>

            {profile.provider === 'google' ? (
              <div className="flex items-center gap-1.5">
                <a
                  href="/api/auth/google"
                  className="px-3 py-1.5 rounded-full border border-[#EAECEF] bg-[#FAFAFB] text-[11.5px] font-medium text-[#18181B] hover:bg-white transition-colors"
                >
                  Cambiar cuenta
                </a>
                <button
                  type="button"
                  onClick={handleDisconnectGoogle}
                  className="px-3 py-1.5 rounded-full border border-[#EAECEF] bg-[#FAFAFB] text-[11.5px] font-medium text-[#52525B] hover:text-[#18181B] cursor-pointer"
                >
                  Desconectar
                </button>
              </div>
            ) : googleStatus?.configured ? (
              <a
                href="/api/auth/google"
                className="inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-full bg-[#18181B] text-white text-[11.5px] font-medium hover:opacity-90 transition-opacity"
              >
                <span>Conectar con Google</span>
                <ExternalLink size={12} />
              </a>
            ) : (
              <button
                type="button"
                onClick={() => setShowGoogleGuide((v) => !v)}
                className="px-3 py-1.5 rounded-full border border-[#EAECEF] bg-[#FAFAFB] text-[11.5px] font-medium text-[#18181B] hover:bg-white cursor-pointer"
              >
                {showGoogleGuide ? 'Ocultar guía' : 'Configurar Google OAuth'}
              </button>
            )}
          </div>

          {showGoogleGuide && !googleStatus?.configured && (
            <div className="p-3 rounded-xl bg-[#FAFAFB] border border-[#EAECEF] text-[11px] text-[#52525B] space-y-1.5">
              <p className="font-medium text-[#18181B]">
                Falta agregar tus credenciales OAuth en <code>.env.local</code>:
              </p>
              <pre className="p-2 rounded-lg bg-white border border-[#EAECEF] font-mono text-[10px] overflow-x-auto text-[#18181B]">
{`GOOGLE_CLIENT_ID=tu_client_id
GOOGLE_CLIENT_SECRET=tu_client_secret
NEXT_PUBLIC_APP_URL=http://localhost:3000`}
              </pre>
              <p className="text-[10.5px] text-[#71717A]">
                Callback autorizado en Google Cloud:{' '}
                <code className="text-[#18181B]">{googleStatus?.redirectUri || 'http://localhost:3000/api/auth/google/callback'}</code>
              </p>
            </div>
          )}
        </div>
      </section>

      {/* Dynamic Training Parameters */}
      <section className="p-5 rounded-[20px] border border-[#EAECEF] bg-[#FAFAFB] space-y-4">
        <div>
          <h2 className="font-display text-[16px] font-semibold tracking-[-0.02em] text-[#18181B]">
            Tu perfil de entrenamiento
          </h2>
          <p className="text-xs text-[#71717A]">
            Kinet genera tu rutina automáticamente según tu objetivo, días y equipo.
          </p>
        </div>

        {/* Goal */}
        <div className="space-y-1.5">
          <span className="block font-mono text-[10px] uppercase tracking-[0.1em] text-[#71717A]">
            Objetivo principal
          </span>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
            {GOALS.map((g) => {
              const selected = profile.goal === g.id;
              return (
                <button
                  key={g.id}
                  type="button"
                  onClick={() => onUpdateProfile({ ...profile, goal: g.id })}
                  className={`p-3 rounded-2xl border text-left transition-all cursor-pointer ${
                    selected
                      ? 'bg-white border-[#18181B] shadow-sm'
                      : 'bg-white/60 border-[#EAECEF] hover:bg-white'
                  }`}
                >
                  <span className="block text-[13px] font-medium text-[#18181B]">{g.label}</span>
                  <span className="block text-[11px] text-[#71717A]">{g.sub}</span>
                </button>
              );
            })}
          </div>
        </div>

        {/* Level + Days */}
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
          <div className="space-y-1.5">
            <span className="block font-mono text-[10px] uppercase tracking-[0.1em] text-[#71717A]">
              Experiencia
            </span>
            <div className="flex flex-wrap gap-1.5">
              {LEVELS.map((lv) => (
                <button
                  key={lv.id}
                  type="button"
                  onClick={() => onUpdateProfile({ ...profile, level: lv.id })}
                  className={`px-3 py-1.5 rounded-xl border text-xs font-medium transition-colors cursor-pointer ${
                    profile.level === lv.id
                      ? 'bg-[#18181B] border-[#18181B] text-white'
                      : 'bg-white border-[#EAECEF] text-[#52525B] hover:text-[#18181B]'
                  }`}
                >
                  {lv.label}
                </button>
              ))}
            </div>
          </div>

          <div className="space-y-1.5">
            <span className="block font-mono text-[10px] uppercase tracking-[0.1em] text-[#71717A]">
              Días por semana
            </span>
            <div className="flex gap-1.5">
              {([2, 3, 4, 5] as const).map((d) => (
                <button
                  key={d}
                  type="button"
                  onClick={() => onUpdateProfile({ ...profile, daysPerWeek: d })}
                  style={
                    profile.daysPerWeek === d
                      ? { backgroundColor: accentHex, borderColor: accentHex, color: '#FFFFFF' }
                      : undefined
                  }
                  className={`flex-1 py-1.5 rounded-xl border text-xs font-mono font-medium transition-colors cursor-pointer ${
                    profile.daysPerWeek === d
                      ? ''
                      : 'bg-white border-[#EAECEF] text-[#52525B] hover:text-[#18181B]'
                  }`}
                >
                  {d}d
                </button>
              ))}
            </div>
          </div>
        </div>

        {/* Equipment + Body weight */}
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-3 items-end">
          <div className="sm:col-span-2 space-y-1.5">
            <span className="block font-mono text-[10px] uppercase tracking-[0.1em] text-[#71717A]">
              Equipamiento disponible
            </span>
            <div className="flex flex-wrap gap-1.5">
              {EQUIPMENT.map((eq) => (
                <button
                  key={eq.id}
                  type="button"
                  onClick={() => onUpdateProfile({ ...profile, equipment: eq.id })}
                  className={`px-3 py-1.5 rounded-xl border text-xs font-medium transition-colors cursor-pointer ${
                    profile.equipment === eq.id
                      ? 'bg-[#18181B] border-[#18181B] text-white'
                      : 'bg-white border-[#EAECEF] text-[#52525B] hover:text-[#18181B]'
                  }`}
                >
                  {eq.label}
                </button>
              ))}
            </div>
          </div>

          <div className="space-y-1.5">
            <label
              htmlFor="profile-bw"
              className="block font-mono text-[10px] uppercase tracking-[0.1em] text-[#71717A]"
            >
              Peso corporal ({unit})
            </label>
            <input
              id="profile-bw"
              type="text"
              inputMode="decimal"
              value={profile.bodyWeight}
              onChange={(e) =>
                onUpdateProfile({ ...profile, bodyWeight: e.target.value.replace(/[^0-9.]/g, '') })
              }
              className="w-full min-h-[36px] px-3 rounded-xl border border-[#EAECEF] bg-white font-mono text-sm text-[#18181B] focus:border-[#18181B] focus:outline-none"
            />
          </div>
        </div>

        <button
          type="button"
          onClick={triggerGenerate}
          style={{ backgroundColor: generated ? '#18181B' : accentHex }}
          className="kinet-tactile-btn w-full min-h-[44px] rounded-full text-white text-sm font-medium flex items-center justify-center gap-2 cursor-pointer"
        >
          {generated ? <Check size={15} /> : <Sparkles size={15} />}
          <span>{generated ? 'Plan actualizado en Sesión' : 'Generar mi plan personalizado'}</span>
        </button>
      </section>

      {/* Scale-to-Preview Avatar Lightbox Modal */}
      <AnimatePresence>
        {previewOpen && profile.avatarUrl && (
          <motion.div
            role="dialog"
            aria-modal="true"
            aria-label="Vista previa de foto de perfil"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setPreviewOpen(false)}
            className="fixed inset-0 z-50 bg-black/45 backdrop-blur-sm flex items-center justify-center p-5"
          >
            <motion.div
              initial={prefersReduced ? false : { opacity: 0, scale: 0.78 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={prefersReduced ? { opacity: 0 } : { opacity: 0, scale: 0.85 }}
              transition={{ type: 'spring', stiffness: 380, damping: 28 }}
              onClick={(e) => e.stopPropagation()}
              className="relative max-w-[340px] w-full rounded-[26px] bg-white p-3 border border-[#EAECEF] shadow-[0_24px_64px_rgba(15,23,42,0.28)] space-y-3"
            >
              <div className="flex items-center justify-between px-1">
                <div className="min-w-0">
                  <p className="text-xs font-semibold text-[#18181B] truncate">{profile.name}</p>
                  <p className="font-mono text-[10.5px] text-[#71717A] truncate">{profile.handle}</p>
                </div>
                <button
                  type="button"
                  aria-label="Cerrar vista previa"
                  onClick={() => setPreviewOpen(false)}
                  className="w-8 h-8 rounded-full bg-[#F4F4F5] text-[#52525B] hover:text-[#18181B] flex items-center justify-center cursor-pointer"
                >
                  <X size={15} />
                </button>
              </div>
              <div className="aspect-square rounded-[18px] overflow-hidden bg-[#FAFAFB] border border-[#EAECEF]">
                <img
                  src={profile.avatarUrl}
                  alt={profile.name}
                  className="w-full h-full object-cover"
                />
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
