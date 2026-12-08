'use client';

import React, { useRef, useState } from 'react';
import { motion, useReducedMotion } from 'motion/react';
import {
  Calendar,
  ImagePlus,
  PanelRight,
  PictureInPicture2,
  RotateCcw,
  Trash2,
  X,
} from 'lucide-react';

export interface SavedSessionRecord {
  id: string;
  dateIso: string;
  routineLabel: string;
  completedSets: number;
  volume: number;
  exercisesSummary: string[];
}

export interface AccentPreset {
  id: string;
  name: string;
  hex: string;
  soft: string;
}

export const ACCENT_PRESETS: AccentPreset[] = [
  { id: 'vermilion', name: 'Vermilion', hex: '#FF4D1C', soft: '#FFF2EE' },
  { id: 'cobalt', name: 'Cobalt', hex: '#0066FF', soft: '#EEF5FF' },
  { id: 'emerald', name: 'Emerald', hex: '#0D9F6E', soft: '#ECFDF5' },
  { id: 'obsidian', name: 'Obsidian', hex: '#18181B', soft: '#F4F4F5' },
];

interface SessionInspectorProps {
  open: boolean;
  docked: boolean;
  onToggleDocked: () => void;
  onClose: () => void;
  history: SavedSessionRecord[];
  onClearHistory: () => void;
  accentId: string;
  onSelectAccent: (id: string) => void;
  checkInPhoto: string | null;
  checkInMeta: string | null;
  onSavePhoto: (dataUrl: string, meta: string) => void;
  onClearPhoto: () => void;
  onRestoreDefaultRoutine: () => void;
}

const ALLOWED_IMAGE = new Set(['image/png', 'image/jpeg', 'image/webp']);
const MAX_PHOTO_BYTES = 3 * 1024 * 1024;

/**
 * Floating-to-Docked Side Inspector inspired by @ArthurMonnet,
 * incorporating @benchodev's dotted local image dropzone and @prem_uiux's clean accent swatch bar.
 */
export function SessionInspector({
  open,
  docked,
  onToggleDocked,
  onClose,
  history,
  onClearHistory,
  accentId,
  onSelectAccent,
  checkInPhoto,
  checkInMeta,
  onSavePhoto,
  onClearPhoto,
  onRestoreDefaultRoutine,
}: SessionInspectorProps) {
  const prefersReduced = useReducedMotion();
  const fileRef = useRef<HTMLInputElement>(null);
  const [photoError, setPhotoError] = useState<string | null>(null);
  const [uploadProgress, setUploadProgress] = useState<number>(0);

  if (!open) return null;

  const handlePhotoFile = (file: File | undefined) => {
    setPhotoError(null);
    if (!file) return;
    if (!ALLOWED_IMAGE.has(file.type)) {
      setPhotoError('Usa PNG, JPG o WebP.');
      return;
    }
    if (file.size > MAX_PHOTO_BYTES) {
      setPhotoError('Máximo 3 MB.');
      return;
    }

    setUploadProgress(35);
    const reader = new FileReader();
    reader.onload = () => {
      const sizeKb = Math.max(1, Math.round(file.size / 1024));
      setUploadProgress(100);
      onSavePhoto(String(reader.result), `${file.name} · ${sizeKb} KB`);
      window.setTimeout(() => setUploadProgress(0), 650);
    };
    reader.readAsDataURL(file);
  };

  const panelBody = (
    <div className="h-full flex flex-col bg-white text-[#18181B]">
      {/* Panel header */}
      <div className="px-5 py-4 border-b border-[#EAECEF] flex items-center justify-between gap-2">
        <div className="flex items-center gap-2">
          <span
            className="w-2 h-2 rounded-full"
            style={{ backgroundColor: 'var(--kinet-accent, #FF4D1C)' }}
          />
          <span className="font-display text-[15px] font-semibold tracking-[-0.02em]">
            Registro &amp; Estilo
          </span>
        </div>

        <div className="flex items-center gap-1">
          <button
            type="button"
            onClick={onToggleDocked}
            title={docked ? 'Convertir en panel flotante' : 'Acoplar al borde derecho'}
            className="hidden lg:inline-flex items-center justify-center w-8 h-8 rounded-lg text-[#71717A] hover:text-[#18181B] hover:bg-[#F4F4F5] transition-colors cursor-pointer"
          >
            {docked ? <PictureInPicture2 size={15} /> : <PanelRight size={15} />}
          </button>
          <button
            type="button"
            onClick={onClose}
            aria-label="Cerrar panel"
            className="inline-flex items-center justify-center w-8 h-8 rounded-lg text-[#71717A] hover:text-[#18181B] hover:bg-[#F4F4F5] transition-colors cursor-pointer"
          >
            <X size={16} />
          </button>
        </div>
      </div>

      <div className="flex-1 overflow-y-auto p-5 space-y-6">
        {/* Accent Color Swatch Selector (@prem_uiux disciplined signature color) */}
        <section className="space-y-2.5">
          <div className="flex items-center justify-between">
            <h2 className="font-mono text-[10px] uppercase tracking-[0.12em] text-[#71717A]">
              Color firma
            </h2>
            <span className="font-mono text-[10px] text-[#9CA3AF]">
              {ACCENT_PRESETS.find((p) => p.id === accentId)?.hex}
            </span>
          </div>
          <div className="grid grid-cols-4 gap-2">
            {ACCENT_PRESETS.map((preset) => {
              const selected = preset.id === accentId;
              return (
                <button
                  key={preset.id}
                  type="button"
                  onClick={() => onSelectAccent(preset.id)}
                  aria-pressed={selected}
                  className={`p-2 rounded-xl border text-left transition-all cursor-pointer ${
                    selected
                      ? 'border-[#18181B] bg-[#FAFAFB]'
                      : 'border-[#EAECEF] bg-white hover:border-[#D4D4D8]'
                  }`}
                >
                  <span
                    className="block w-full h-5 rounded-md mb-1.5"
                    style={{ backgroundColor: preset.hex }}
                  />
                  <span className="block text-[11px] font-medium text-[#18181B] truncate">
                    {preset.name}
                  </span>
                </button>
              );
            })}
          </div>
        </section>

        {/* Local Progress Photo Check-In (@benchodev dotted dropzone + tick bar) */}
        <section className="space-y-2.5">
          <div className="flex items-center justify-between">
            <h2 className="font-mono text-[10px] uppercase tracking-[0.12em] text-[#71717A]">
              Check-in visual (local)
            </h2>
            {checkInPhoto && (
              <button
                type="button"
                onClick={onClearPhoto}
                className="text-[11px] text-[#71717A] hover:text-[#18181B] cursor-pointer"
              >
                Quitar
              </button>
            )}
          </div>

          <input
            ref={fileRef}
            type="file"
            accept="image/png,image/jpeg,image/webp"
            onChange={(e) => handlePhotoFile(e.target.files?.[0])}
            className="sr-only"
          />

          {!checkInPhoto ? (
            <button
              type="button"
              onClick={() => fileRef.current?.click()}
              style={{
                backgroundImage:
                  'radial-gradient(#D4D4D8 1px, transparent 1px)',
                backgroundSize: '10px 10px',
              }}
              className="w-full p-5 rounded-2xl border border-[#EAECEF] bg-[#FAFAFB] hover:border-[#D4D4D8] transition-colors flex flex-col items-center justify-center gap-2 text-center cursor-pointer"
            >
              <span className="w-9 h-9 rounded-xl bg-white border border-[#EAECEF] flex items-center justify-center text-[#52525B] shadow-[0_1px_4px_rgba(0,0,0,0.04)]">
                <ImagePlus size={16} aria-hidden="true" />
              </span>
              <span className="text-xs font-medium text-[#18181B]">
                Guardar foto de progreso
              </span>
              <span className="text-[11px] text-[#71717A]">
                100% en tu navegador · PNG, JPG o WebP
              </span>
            </button>
          ) : (
            <div className="rounded-2xl border border-[#EAECEF] bg-[#FAFAFB] p-2.5 space-y-2">
              <div className="overflow-hidden rounded-xl aspect-[4/3] bg-white border border-[#EAECEF]">
                <img
                  src={checkInPhoto}
                  alt="Check-in local de progreso"
                  className="w-full h-full object-cover"
                />
              </div>
              {checkInMeta && (
                <div className="font-mono text-[10px] text-[#71717A] truncate px-1">
                  {checkInMeta}
                </div>
              )}
              {uploadProgress > 0 && (
                <div className="flex gap-[2px] px-1 pt-0.5" aria-hidden="true">
                  {Array.from({ length: 20 }).map((_, i) => (
                    <span
                      key={i}
                      className="h-2 flex-1 rounded-full"
                      style={{
                        backgroundColor:
                          (i + 1) * 5 <= uploadProgress
                            ? 'var(--kinet-accent, #FF4D1C)'
                            : '#E5E7EB',
                      }}
                    />
                  ))}
                </div>
              )}
            </div>
          )}

          {photoError && (
            <p className="text-xs text-red-600" role="alert">
              {photoError}
            </p>
          )}
        </section>

        {/* Saved Sessions History */}
        <section className="space-y-2.5">
          <div className="flex items-center justify-between">
            <h2 className="font-mono text-[10px] uppercase tracking-[0.12em] text-[#71717A]">
              Sesiones guardadas ({history.length})
            </h2>
            {history.length > 0 && (
              <button
                type="button"
                onClick={onClearHistory}
                className="inline-flex items-center gap-1 text-[11px] text-[#71717A] hover:text-[#18181B] cursor-pointer"
              >
                <Trash2 size={11} />
                <span>Limpiar</span>
              </button>
            )}
          </div>

          {history.length === 0 ? (
            <div className="p-4 rounded-2xl border border-[#EAECEF] bg-[#FAFAFB] text-xs text-[#71717A] leading-relaxed">
              Cuando completes series y pulses <strong>Guardar sesión</strong>, tu historial aparecerá aquí.
            </div>
          ) : (
            <div className="space-y-2">
              {history.slice(0, 8).map((entry) => {
                const dateLabel = new Date(entry.dateIso).toLocaleDateString('es-ES', {
                  day: 'numeric',
                  month: 'short',
                });
                return (
                  <div
                    key={entry.id}
                    className="p-3.5 rounded-2xl border border-[#EAECEF] bg-[#FAFAFB] space-y-1.5"
                  >
                    <div className="flex items-center justify-between gap-2">
                      <span className="text-[13px] font-medium text-[#18181B]">
                        {entry.routineLabel}
                      </span>
                      <span className="inline-flex items-center gap-1 font-mono text-[10px] text-[#71717A]">
                        <Calendar size={11} />
                        {dateLabel}
                      </span>
                    </div>
                    <div className="font-mono text-[11px] text-[#52525B]">
                      {entry.completedSets} series · {entry.volume.toLocaleString('es-ES')} kg
                    </div>
                  </div>
                );
              })}
            </div>
          )}
        </section>

        {/* Restore Default Routine */}
        <section className="pt-2 border-t border-[#EAECEF]">
          <button
            type="button"
            onClick={onRestoreDefaultRoutine}
            className="w-full min-h-[40px] px-3 rounded-xl border border-[#EAECEF] bg-[#FAFAFB] hover:bg-[#F3F4F6] text-xs font-medium text-[#52525B] hover:text-[#18181B] flex items-center justify-center gap-2 transition-colors cursor-pointer"
          >
            <RotateCcw size={13} aria-hidden="true" />
            <span>Restaurar ejercicios por defecto</span>
          </button>
        </section>
      </div>
    </div>
  );

  // Desktop Docked Right Column vs Floating Card (@ArthurMonnet)
  if (docked) {
    return (
      <motion.aside
        aria-label="Panel acoplado de historial y estilo"
        initial={prefersReduced ? { opacity: 1 } : { opacity: 0, x: 24 }}
        animate={{ opacity: 1, x: 0 }}
        exit={prefersReduced ? { opacity: 0 } : { opacity: 0, x: 24 }}
        transition={{ type: 'spring', stiffness: 360, damping: 32 }}
        className="hidden lg:block w-[340px] shrink-0 border-l border-[#EAECEF] bg-white min-h-[100svh]"
      >
        {panelBody}
      </motion.aside>
    );
  }

  return (
    <div className="fixed inset-0 z-50 pointer-events-none flex justify-end p-3 sm:p-5">
      <div
        onClick={onClose}
        className="pointer-events-auto fixed inset-0 bg-black/15 lg:bg-transparent"
      />
      <motion.aside
        aria-label="Panel flotante de historial y estilo"
        initial={prefersReduced ? { opacity: 1 } : { opacity: 0, x: 24, scale: 0.98 }}
        animate={{ opacity: 1, x: 0, scale: 1 }}
        exit={prefersReduced ? { opacity: 0 } : { opacity: 0, x: 24, scale: 0.98 }}
        transition={{ type: 'spring', stiffness: 380, damping: 32 }}
        className="pointer-events-auto relative z-10 w-full max-w-[340px] h-full max-h-[calc(100dvh-24px)] sm:max-h-[calc(100dvh-40px)] rounded-[22px] border border-[#E4E4E7] bg-white shadow-[0_20px_60px_rgba(15,23,42,0.12),0_2px_8px_rgba(15,23,42,0.04)] overflow-hidden"
      >
        {panelBody}
      </motion.aside>
    </div>
  );
}
