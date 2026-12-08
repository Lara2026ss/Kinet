'use client';

import React, { useEffect, useRef, useState } from 'react';
import { Upload, Trash2, Check, ZoomIn, RefreshCw, AlertCircle, ShieldAlert } from 'lucide-react';

const ALLOWED_MIME = new Set(['image/png', 'image/jpeg', 'image/webp']);
const MAX_BYTES = 2 * 1024 * 1024; // 2 MB
const STORAGE_KEY = 'alvryx_local_avatar_preview_v1';

async function verifyImageSignature(file: File): Promise<boolean> {
  const buf = await file.slice(0, 12).arrayBuffer();
  const b = new Uint8Array(buf);
  // PNG: 89 50 4E 47
  const isPng = b[0] === 0x89 && b[1] === 0x50 && b[2] === 0x4e && b[3] === 0x47;
  // JPEG: FF D8 FF
  const isJpeg = b[0] === 0xff && b[1] === 0xd8 && b[2] === 0xff;
  // WEBP: RIFF....WEBP
  const isWebp =
    b[0] === 0x52 && b[1] === 0x49 && b[2] === 0x46 && b[3] === 0x46 &&
    b[8] === 0x57 && b[9] === 0x45 && b[10] === 0x42 && b[11] === 0x50;
  return isPng || isJpeg || isWebp;
}

export function ProfileAvatarManager({ displayName }: { displayName: string }) {
  const inputRef = useRef<HTMLInputElement>(null);
  const canvasRef = useRef<HTMLCanvasElement>(null);

  const [savedPreview, setSavedPreview] = useState<string | null>(null);
  const [draftImage, setDraftImage] = useState<HTMLImageElement | null>(null);
  const [zoom, setZoom] = useState(1);
  const [error, setError] = useState<string | null>(null);
  const [statusMessage, setStatusMessage] = useState<string | null>(null);
  const [isDragging, setIsDragging] = useState(false);

  useEffect(() => {
    try {
      const existing = localStorage.getItem(STORAGE_KEY);
      if (existing) setSavedPreview(existing);
    } catch {
      // Ignore storage access error
    }
  }, []);

  // Draw square cropped preview onto canvas whenever draftImage or zoom changes
  useEffect(() => {
    if (!draftImage || !canvasRef.current) return;
    const canvas = canvasRef.current;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    const size = 256;
    canvas.width = size;
    canvas.height = size;
    ctx.clearRect(0, 0, size, size);

    const minSide = Math.min(draftImage.naturalWidth, draftImage.naturalHeight);
    const cropSide = minSide / zoom;
    const sx = (draftImage.naturalWidth - cropSide) / 2;
    const sy = (draftImage.naturalHeight - cropSide) / 2;

    ctx.drawImage(draftImage, sx, sy, cropSide, cropSide, 0, 0, size, size);
  }, [draftImage, zoom]);

  const handleFile = async (file: File | undefined) => {
    setError(null);
    setStatusMessage(null);
    if (!file) return;

    if (!ALLOWED_MIME.has(file.type)) {
      setError('Formato no permitido. Usa únicamente imágenes PNG, JPG o WebP.');
      return;
    }
    if (file.size > MAX_BYTES) {
      setError('El archivo supera el límite de 2 MB. Elige una imagen más ligera.');
      return;
    }

    const validMagic = await verifyImageSignature(file);
    if (!validMagic) {
      setError('El archivo seleccionado no coincide con una firma válida de imagen PNG, JPG o WebP.');
      return;
    }

    const reader = new FileReader();
    reader.onload = () => {
      const img = new Image();
      img.onload = () => {
        setDraftImage(img);
        setZoom(1);
      };
      img.onerror = () => {
        setError('No se pudo decodificar la imagen seleccionada.');
      };
      img.src = String(reader.result);
    };
    reader.readAsDataURL(file);
  };

  const applyCrop = () => {
    if (!canvasRef.current) return;
    const dataUrl = canvasRef.current.toDataURL('image/webp', 0.88);
    try {
      localStorage.setItem(STORAGE_KEY, dataUrl);
      window.dispatchEvent(new Event('alvryx-avatar-updated'));
    } catch {
      // Ignore quota errors
    }
    setSavedPreview(dataUrl);
    setDraftImage(null);
    setStatusMessage('Vista previa local actualizada en este navegador (no sincronizada en servidor externo).');
  };

  const removeAvatar = () => {
    setError(null);
    setDraftImage(null);
    setSavedPreview(null);
    try {
      localStorage.removeItem(STORAGE_KEY);
      window.dispatchEvent(new Event('alvryx-avatar-updated'));
    } catch {
      // Ignore
    }
    if (inputRef.current) inputRef.current.value = '';
    setStatusMessage('Imagen de vista previa eliminada del navegador.');
  };

  const initials = (displayName || 'AL')
    .split(/\s+/)
    .slice(0, 2)
    .map((p) => p[0]?.toUpperCase() || '')
    .join('');

  return (
    <section
      aria-labelledby="avatar-section-title"
      className="p-2 rounded-[28px] border border-white/12 bg-white/[0.025]"
    >
      <div className="p-6 sm:p-8 rounded-[20px] bg-[#0F1720] border border-white/[0.07] space-y-6">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 pb-5 border-b border-white/10">
          <div>
            <span className="font-mono text-[10px] tracking-[0.14em] uppercase text-[#8FD8E8]">
              IMAGEN DE PERFIL · VALIDACIÓN Y RECORTE
            </span>
            <h2 id="avatar-section-title" className="font-display text-2xl font-semibold text-white mt-1">
              Avatar y vista previa local
            </h2>
          </div>
          <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full border border-amber-400/30 bg-amber-400/10 font-mono text-[10px] text-amber-200">
            <ShieldAlert size={13} aria-hidden="true" />
            <span>SOLO VISTA PREVIA LOCAL</span>
          </span>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-12 gap-6 items-center">
          {/* Avatar preview */}
          <div className="md:col-span-4 flex flex-col items-center gap-3">
            <div className="w-32 h-32 rounded-full overflow-hidden border-2 border-white/15 bg-[#080E15] flex items-center justify-center shadow-inner">
              {draftImage ? (
                <canvas
                  ref={canvasRef}
                  aria-label="Vista previa recortada de la imagen seleccionada"
                  className="w-full h-full object-cover"
                />
              ) : savedPreview ? (
                <img
                  src={savedPreview}
                  alt={`Avatar de vista previa para ${displayName}`}
                  width={128}
                  height={128}
                  className="w-full h-full object-cover"
                />
              ) : (
                <span className="font-display text-3xl font-semibold text-[#8FD8E8]" aria-hidden="true">
                  {initials || 'AX'}
                </span>
              )}
            </div>
            <span className="font-mono text-[10px] uppercase tracking-[0.12em] text-[#9BB0C1]">
              {draftImage ? 'Modo recorte (256×256)' : savedPreview ? 'Vista previa activa' : 'Sin imagen cargada'}
            </span>
          </div>

          {/* Controls & Dropzone */}
          <div className="md:col-span-8 space-y-4">
            <input
              ref={inputRef}
              id="profile-avatar-input"
              type="file"
              accept="image/png,image/jpeg,image/webp"
              onChange={(e) => handleFile(e.target.files?.[0])}
              className="sr-only"
            />

            {!draftImage ? (
              <div
                onDragOver={(e) => {
                  e.preventDefault();
                  setIsDragging(true);
                }}
                onDragLeave={() => setIsDragging(false)}
                onDrop={(e) => {
                  e.preventDefault();
                  setIsDragging(false);
                  handleFile(e.dataTransfer.files?.[0]);
                }}
                className={`p-5 rounded-2xl border border-dashed transition-colors ${
                  isDragging
                    ? 'border-[#0070F3] bg-[#0070F3]/10'
                    : 'border-white/20 bg-[#0A1016]'
                }`}
              >
                <p className="text-sm text-[#D6E2EC] font-medium">
                  Selecciona o arrastra una imagen (PNG, JPG o WebP · máx. 2 MB)
                </p>
                <p className="text-xs text-[#9BB0C1] mt-1">
                  Validamos tanto el tipo MIME como la firma binaria del archivo para rechazar archivos arbitrarios.
                </p>
                <div className="mt-4 flex flex-wrap gap-2.5">
                  <button
                    type="button"
                    onClick={() => inputRef.current?.click()}
                    className="inline-flex items-center gap-2 min-h-[44px] px-4 rounded-full bg-[#0070F3] text-white text-xs font-semibold hover:bg-[#1A82FF] transition-colors cursor-pointer"
                  >
                    <Upload size={14} aria-hidden="true" />
                    <span>{savedPreview ? 'Reemplazar imagen' : 'Seleccionar archivo'}</span>
                  </button>
                  {savedPreview && (
                    <button
                      type="button"
                      onClick={removeAvatar}
                      className="inline-flex items-center gap-2 min-h-[44px] px-4 rounded-full border border-white/15 bg-white/5 text-xs font-medium text-[#E5B4B4] hover:bg-red-500/15 hover:border-red-400/40 transition-colors cursor-pointer"
                    >
                      <Trash2 size={14} aria-hidden="true" />
                      <span>Eliminar</span>
                    </button>
                  )}
                </div>
              </div>
            ) : (
              <div className="p-5 rounded-2xl border border-[#0070F3]/40 bg-[#0A1016] space-y-4">
                <div className="flex items-center justify-between gap-4">
                  <label htmlFor="avatar-zoom" className="inline-flex items-center gap-2 text-xs font-mono uppercase text-[#8FD8E8]">
                    <ZoomIn size={14} aria-hidden="true" />
                    <span>Encuadre y zoom ({zoom.toFixed(1)}x)</span>
                  </label>
                  <button
                    type="button"
                    onClick={() => setZoom(1)}
                    className="text-xs text-[#9BB0C1] hover:text-white inline-flex items-center gap-1 cursor-pointer"
                  >
                    <RefreshCw size={12} aria-hidden="true" />
                    Restablecer
                  </button>
                </div>

                <input
                  id="avatar-zoom"
                  type="range"
                  min={1}
                  max={2.5}
                  step={0.1}
                  value={zoom}
                  onChange={(e) => setZoom(parseFloat(e.target.value))}
                  className="w-full accent-[#0070F3]"
                />

                <div className="flex flex-wrap gap-2.5">
                  <button
                    type="button"
                    onClick={applyCrop}
                    className="inline-flex items-center gap-2 min-h-[44px] px-5 rounded-full bg-[#0070F3] text-white text-xs font-semibold hover:bg-[#1A82FF] transition-colors cursor-pointer"
                  >
                    <Check size={14} aria-hidden="true" />
                    <span>Aplicar vista previa</span>
                  </button>
                  <button
                    type="button"
                    onClick={() => setDraftImage(null)}
                    className="inline-flex items-center gap-2 min-h-[44px] px-4 rounded-full border border-white/15 bg-white/5 text-xs text-[#C6D4DF] hover:text-white cursor-pointer"
                  >
                    Cancelar
                  </button>
                </div>
              </div>
            )}

            {error && (
              <div
                role="alert"
                className="p-3.5 rounded-xl border border-red-500/35 bg-red-500/10 text-xs text-red-300 flex items-start gap-2.5"
              >
                <AlertCircle size={15} className="shrink-0 mt-0.5" aria-hidden="true" />
                <span>{error}</span>
              </div>
            )}

            {statusMessage && (
              <div
                role="status"
                aria-live="polite"
                className="p-3.5 rounded-xl border border-emerald-500/30 bg-emerald-500/10 text-xs text-emerald-300"
              >
                {statusMessage}
              </div>
            )}

            <p className="text-xs text-[#8FA4B5] leading-relaxed">
              <strong className="text-[#C6D4DF]">Nota técnica honesta:</strong> este repositorio aún no tiene conectado un servicio externo de almacenamiento de objetos (como Firebase Storage o S3). La imagen recortada se conserva localmente en tu navegador para vista previa y no se almacena en una cuenta remota.
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}
