'use client';

import React, { useEffect, useRef, useState } from 'react';
import { AnimatePresence, motion } from 'motion/react';
import {
  Bell,
  Check,
  ChevronRight,
  FileJson,
  FileSpreadsheet,
  FileText,
  Plus,
  Printer,
  Upload,
} from 'lucide-react';
import {
  ExportDuotoneIcon,
  HistoryDuotoneIcon,
  LayersDuotoneIcon,
  ScaleDuotoneIcon,
  SlidersDuotoneIcon,
} from './KinetIcons';

export type WeightUnit = 'kg' | 'lb';
export type TemplateKey = 'ppl' | 'upper_lower' | 'full_body' | 'strength_5x5';

interface KinetOptionsMenuProps {
  unit: WeightUnit;
  onToggleUnit: (unit: WeightUnit) => void;
  restPreset: number;
  onSetRestPreset: (sec: number) => void;
  soundEnabled: boolean;
  onToggleSound: () => void;
  activeTemplate: TemplateKey;
  onApplyTemplate: (template: TemplateKey) => void;
  onAddRoutineDay: () => void;
  onExportCsv: () => void;
  onExportJson: () => void;
  onCopySummary: () => void;
  onPrintPdf: () => void;
  onImportJson: (file: File) => void;
  onOpenInspector: () => void;
  onOpenProfile: () => void;
  onReopenOnboarding: () => void;
  isGoogleConnected?: boolean;
  userEmail?: string;
  accentHex: string;
}

type SubmenuId = 'templates' | 'export' | null;

interface Point {
  x: number;
  y: number;
}

function pointInTriangle(p: Point, a: Point, b: Point, c: Point): boolean {
  const sign = (p1: Point, p2: Point, p3: Point) =>
    (p1.x - p3.x) * (p2.y - p3.y) - (p2.x - p3.x) * (p1.y - p3.y);
  const d1 = sign(p, a, b);
  const d2 = sign(p, b, c);
  const d3 = sign(p, c, a);
  const hasNeg = d1 < 0 || d2 < 0 || d3 < 0;
  const hasPos = d1 > 0 || d2 > 0 || d3 > 0;
  return !(hasNeg && hasPos);
}

const TEMPLATE_OPTIONS: { key: TemplateKey; title: string; meta: string }[] = [
  { key: 'ppl', title: 'Push / Pull / Legs', meta: '3 días · Hipertrofia' },
  { key: 'upper_lower', title: 'Torso / Pierna', meta: '4 días · Equilibrado' },
  { key: 'full_body', title: 'Full Body', meta: '3 días · Eficiente' },
  { key: 'strength_5x5', title: 'Fuerza 5×5', meta: 'Básicos pesados' },
];

export function KinetOptionsMenu({
  unit,
  onToggleUnit,
  restPreset,
  onSetRestPreset,
  soundEnabled,
  onToggleSound,
  activeTemplate,
  onApplyTemplate,
  onAddRoutineDay,
  onExportCsv,
  onExportJson,
  onCopySummary,
  onPrintPdf,
  onImportJson,
  onOpenInspector,
  onOpenProfile,
  onReopenOnboarding,
  isGoogleConnected,
  userEmail,
  accentHex,
}: KinetOptionsMenuProps) {
  const [open, setOpen] = useState(false);
  const [submenu, setSubmenu] = useState<SubmenuId>(null);
  const containerRef = useRef<HTMLDivElement>(null);
  const submenuRef = useRef<HTMLDivElement>(null);
  const importInputRef = useRef<HTMLInputElement>(null);
  const lastPointerRef = useRef<Point | null>(null);

  useEffect(() => {
    if (!open) return;
    const onPointerDown = (e: PointerEvent) => {
      if (containerRef.current && !containerRef.current.contains(e.target as Node)) {
        setOpen(false);
        setSubmenu(null);
      }
    };
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        setOpen(false);
        setSubmenu(null);
      }
    };
    window.addEventListener('pointerdown', onPointerDown);
    window.addEventListener('keydown', onKeyDown);
    return () => {
      window.removeEventListener('pointerdown', onPointerDown);
      window.removeEventListener('keydown', onKeyDown);
    };
  }, [open]);

  const shouldLockSubmenu = (nextPoint: Point): boolean => {
    if (!submenu || !submenuRef.current || !lastPointerRef.current) return false;
    const rect = submenuRef.current.getBoundingClientRect();
    const edgeX = nextPoint.x > rect.right ? rect.right : rect.left;
    const topCorner = { x: edgeX, y: rect.top - 10 };
    const bottomCorner = { x: edgeX, y: rect.bottom + 10 };
    return pointInTriangle(nextPoint, lastPointerRef.current, topCorner, bottomCorner);
  };

  const handleParentHover = (target: SubmenuId, e: React.PointerEvent) => {
    if (e.pointerType !== 'mouse') return;
    const pt = { x: e.clientX, y: e.clientY };
    if (submenu && submenu !== target && shouldLockSubmenu(pt)) {
      return;
    }
    lastPointerRef.current = pt;
    setSubmenu(target);
  };

  return (
    <div ref={containerRef} className="relative">
      <input
        ref={importInputRef}
        type="file"
        accept="application/json,.json"
        className="sr-only"
        onChange={(e) => {
          const file = e.target.files?.[0];
          if (file) onImportJson(file);
          e.target.value = '';
          setOpen(false);
          setSubmenu(null);
        }}
      />

      <button
        type="button"
        onClick={() => {
          setOpen((v) => !v);
          setSubmenu(null);
        }}
        aria-expanded={open}
        aria-haspopup="menu"
        aria-label="Opciones, plantillas y formatos"
        className={`inline-flex items-center gap-1.5 min-h-[36px] px-3 rounded-full border text-xs font-medium transition-colors cursor-pointer ${
          open
            ? 'border-[#18181B] bg-[#18181B] text-white'
            : 'border-[#EAECEF] bg-[#FAFAFB] text-[#52525B] hover:bg-[#F3F4F6] hover:text-[#18181B]'
        }`}
      >
        <SlidersDuotoneIcon size={15} />
        <span className="hidden sm:inline">Opciones</span>
      </button>

      <AnimatePresence>
        {open && (
          <motion.div
            role="menu"
            aria-label="Menú de opciones de Kinet"
            initial={{ opacity: 0, y: 6, scale: 0.98 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 4, scale: 0.98 }}
            transition={{ duration: 0.16, ease: [0.22, 1, 0.36, 1] }}
            onPointerMove={(e) => {
              if (e.pointerType === 'mouse' && !submenu) {
                lastPointerRef.current = { x: e.clientX, y: e.clientY };
              }
            }}
            className="kinet-glass-satin absolute right-0 top-[calc(100%+8px)] z-50 w-[264px] p-2 rounded-[18px]"
          >
            {/* Units Quick Toggle */}
            <div
              onPointerEnter={(e) => handleParentHover(null, e)}
              className="flex items-center justify-between px-2.5 py-2 rounded-xl"
            >
              <span className="inline-flex items-center gap-2 text-[13px] font-medium text-[#18181B]">
                <span style={{ color: accentHex }}>
                  <ScaleDuotoneIcon size={15} />
                </span>
                <span>Unidades</span>
              </span>
              <div className="inline-flex p-0.5 rounded-full bg-[#F4F4F5] border border-[#EAECEF]">
                {(['kg', 'lb'] as WeightUnit[]).map((u) => (
                  <button
                    key={u}
                    type="button"
                    onClick={() => onToggleUnit(u)}
                    className={`px-2.5 py-0.5 rounded-full text-[11px] font-mono uppercase transition-colors cursor-pointer ${
                      unit === u
                        ? 'bg-white text-[#18181B] font-semibold shadow-sm'
                        : 'text-[#71717A] hover:text-[#18181B]'
                    }`}
                  >
                    {u}
                  </button>
                ))}
              </div>
            </div>

            {/* Tick-Marked Precision Rest Duration Slider (@Jamie_Merrill) */}
            <div
              onPointerEnter={(e) => handleParentHover(null, e)}
              className="px-2.5 py-2 rounded-xl space-y-1.5"
            >
              <div className="flex items-center justify-between">
                <span className="text-[12px] font-medium text-[#52525B]">Descanso base</span>
                <span
                  style={{ backgroundColor: `${accentHex}16`, color: accentHex }}
                  className="px-2 py-0.5 rounded-full font-mono text-[10.5px] font-semibold tabular-nums"
                >
                  {Math.floor(restPreset / 60)}:{String(restPreset % 60).padStart(2, '0')}
                </span>
              </div>
              <input
                type="range"
                aria-label="Duración base del descanso en segundos"
                min={30}
                max={240}
                step={15}
                value={restPreset}
                onChange={(e) => onSetRestPreset(Number(e.target.value))}
                style={{ accentColor: accentHex }}
                className="w-full h-1.5 rounded-full bg-[#E4E4E7] cursor-pointer"
              />
              <div className="flex justify-between px-0.5 text-[9px] font-mono text-[#A1A1AA]">
                <span>30s</span>
                <span>1:30</span>
                <span>2:30</span>
                <span>4:00</span>
              </div>
            </div>

            {/* Rest Timer Sound / Vibration Toggle */}
            <button
              type="button"
              role="menuitemcheckbox"
              aria-checked={soundEnabled}
              onPointerEnter={(e) => handleParentHover(null, e)}
              onClick={onToggleSound}
              className="w-full flex items-center justify-between px-2.5 py-2 rounded-xl text-[13px] font-medium text-[#3F3F46] hover:bg-[#F7F8FA] hover:text-[#18181B] transition-colors cursor-pointer"
            >
              <span className="inline-flex items-center gap-2">
                <Bell size={14} style={{ color: soundEnabled ? accentHex : '#9CA3AF' }} />
                <span>Aviso al terminar descanso</span>
              </span>
              <span
                style={{ backgroundColor: soundEnabled ? accentHex : '#E4E4E7' }}
                className="w-7 h-4 rounded-full p-0.5 flex items-center transition-colors"
              >
                <span
                  className={`w-3 h-3 rounded-full bg-white shadow-sm transition-transform ${
                    soundEnabled ? 'translate-x-3' : 'translate-x-0'
                  }`}
                />
              </span>
            </button>

            <div className="my-1 h-px bg-[#F1F3F5]" />

            {/* Add New Routine Day */}
            <button
              type="button"
              role="menuitem"
              onPointerEnter={(e) => handleParentHover(null, e)}
              onClick={() => {
                onAddRoutineDay();
                setOpen(false);
                setSubmenu(null);
              }}
              className="w-full flex items-center gap-2 px-2.5 py-2 rounded-xl text-[13px] font-medium text-[#3F3F46] hover:bg-[#F7F8FA] hover:text-[#18181B] transition-colors cursor-pointer"
            >
              <Plus size={15} style={{ color: accentHex }} />
              <span>Nuevo día de rutina</span>
            </button>

            {/* Submenu Trigger: Plantillas */}
            <div className="relative">
              <button
                type="button"
                role="menuitem"
                aria-haspopup="menu"
                aria-expanded={submenu === 'templates'}
                onPointerEnter={(e) => handleParentHover('templates', e)}
                onClick={() => setSubmenu((s) => (s === 'templates' ? null : 'templates'))}
                className={`w-full flex items-center justify-between px-2.5 py-2 rounded-xl text-[13px] font-medium transition-colors cursor-pointer ${
                  submenu === 'templates'
                    ? 'bg-[#F4F4F5] text-[#18181B]'
                    : 'text-[#3F3F46] hover:bg-[#F7F8FA] hover:text-[#18181B]'
                }`}
              >
                <span className="inline-flex items-center gap-2">
                  <span style={{ color: accentHex }}>
                    <LayersDuotoneIcon size={15} />
                  </span>
                  <span>Plantillas de rutina</span>
                </span>
                <ChevronRight size={14} className="text-[#9CA3AF]" />
              </button>

              {submenu === 'templates' && (
                <div
                  ref={submenuRef}
                  role="menu"
                  className="mt-1 sm:mt-0 sm:absolute sm:right-[calc(100%+8px)] sm:top-0 w-full sm:w-[224px] p-1.5 rounded-[16px] border border-[#EAECEF] bg-white shadow-[0_14px_38px_rgba(15,23,42,0.10)] space-y-0.5"
                >
                  {TEMPLATE_OPTIONS.map((tpl) => {
                    const selected = activeTemplate === tpl.key;
                    return (
                      <button
                        key={tpl.key}
                        type="button"
                        role="menuitem"
                        onClick={() => {
                          onApplyTemplate(tpl.key);
                          setOpen(false);
                          setSubmenu(null);
                        }}
                        className="w-full flex items-center justify-between gap-2 px-2.5 py-2 rounded-xl text-left hover:bg-[#F4F4F5] transition-colors cursor-pointer"
                      >
                        <div>
                          <span className="block text-[12.5px] font-medium text-[#18181B]">
                            {tpl.title}
                          </span>
                          <span className="block text-[10.5px] text-[#71717A]">{tpl.meta}</span>
                        </div>
                        {selected && <Check size={14} style={{ color: accentHex }} />}
                      </button>
                    );
                  })}
                </div>
              )}
            </div>

            {/* Submenu Trigger: Exportar / Formatos */}
            <div className="relative">
              <button
                type="button"
                role="menuitem"
                aria-haspopup="menu"
                aria-expanded={submenu === 'export'}
                onPointerEnter={(e) => handleParentHover('export', e)}
                onClick={() => setSubmenu((s) => (s === 'export' ? null : 'export'))}
                className={`w-full flex items-center justify-between px-2.5 py-2 rounded-xl text-[13px] font-medium transition-colors cursor-pointer ${
                  submenu === 'export'
                    ? 'bg-[#F4F4F5] text-[#18181B]'
                    : 'text-[#3F3F46] hover:bg-[#F7F8FA] hover:text-[#18181B]'
                }`}
              >
                <span className="inline-flex items-center gap-2">
                  <span style={{ color: accentHex }}>
                    <ExportDuotoneIcon size={15} />
                  </span>
                  <span>Exportar y formatos</span>
                </span>
                <ChevronRight size={14} className="text-[#9CA3AF]" />
              </button>

              {submenu === 'export' && (
                <div
                  ref={submenuRef}
                  role="menu"
                  className="mt-1 sm:mt-0 sm:absolute sm:right-[calc(100%+8px)] sm:top-0 w-full sm:w-[224px] p-1.5 rounded-[16px] border border-[#EAECEF] bg-white shadow-[0_14px_38px_rgba(15,23,42,0.10)] space-y-0.5"
                >
                  <button
                    type="button"
                    role="menuitem"
                    onClick={() => {
                      onExportCsv();
                      setOpen(false);
                      setSubmenu(null);
                    }}
                    className="w-full flex items-center gap-2.5 px-2.5 py-2 rounded-xl text-[12.5px] font-medium text-[#18181B] hover:bg-[#F4F4F5] transition-colors cursor-pointer"
                  >
                    <FileSpreadsheet size={14} className="text-[#71717A]" />
                    <span>Exportar CSV (Excel)</span>
                  </button>
                  <button
                    type="button"
                    role="menuitem"
                    onClick={() => {
                      onExportJson();
                      setOpen(false);
                      setSubmenu(null);
                    }}
                    className="w-full flex items-center gap-2.5 px-2.5 py-2 rounded-xl text-[12.5px] font-medium text-[#18181B] hover:bg-[#F4F4F5] transition-colors cursor-pointer"
                  >
                    <FileJson size={14} className="text-[#71717A]" />
                    <span>Respaldo JSON</span>
                  </button>
                  <button
                    type="button"
                    role="menuitem"
                    onClick={() => {
                      onCopySummary();
                      setOpen(false);
                      setSubmenu(null);
                    }}
                    className="w-full flex items-center gap-2.5 px-2.5 py-2 rounded-xl text-[12.5px] font-medium text-[#18181B] hover:bg-[#F4F4F5] transition-colors cursor-pointer"
                  >
                    <FileText size={14} className="text-[#71717A]" />
                    <span>Copiar texto / WhatsApp</span>
                  </button>
                  <button
                    type="button"
                    role="menuitem"
                    onClick={() => {
                      onPrintPdf();
                      setOpen(false);
                      setSubmenu(null);
                    }}
                    className="w-full flex items-center gap-2.5 px-2.5 py-2 rounded-xl text-[12.5px] font-medium text-[#18181B] hover:bg-[#F4F4F5] transition-colors cursor-pointer"
                  >
                    <Printer size={14} className="text-[#71717A]" />
                    <span>Imprimir / PDF</span>
                  </button>
                  <div className="my-1 h-px bg-[#F1F3F5]" />
                  <button
                    type="button"
                    role="menuitem"
                    onClick={() => importInputRef.current?.click()}
                    className="w-full flex items-center gap-2.5 px-2.5 py-2 rounded-xl text-[12.5px] font-medium text-[#52525B] hover:bg-[#F4F4F5] hover:text-[#18181B] transition-colors cursor-pointer"
                  >
                    <Upload size={14} className="text-[#71717A]" />
                    <span>Importar respaldo JSON</span>
                  </button>
                </div>
              )}
            </div>

            <div className="my-1 h-px bg-[#F1F3F5]" />

            {/* Open History & Style Panel */}
            <button
              type="button"
              role="menuitem"
              onPointerEnter={(e) => handleParentHover(null, e)}
              onClick={() => {
                onOpenInspector();
                setOpen(false);
                setSubmenu(null);
              }}
              className="w-full flex items-center gap-2 px-2.5 py-2 rounded-xl text-[13px] font-medium text-[#3F3F46] hover:bg-[#F7F8FA] hover:text-[#18181B] transition-colors cursor-pointer"
            >
              <span style={{ color: accentHex }}>
                <HistoryDuotoneIcon size={15} />
              </span>
              <span>Registro, fotos y color</span>
            </button>

            <button
              type="button"
              role="menuitem"
              onPointerEnter={(e) => handleParentHover(null, e)}
              onClick={() => {
                onOpenProfile();
                setOpen(false);
                setSubmenu(null);
              }}
              className="w-full flex items-center justify-between gap-2 px-2.5 py-2 rounded-xl text-[12.5px] font-medium text-[#3F3F46] hover:bg-[#F7F8FA] hover:text-[#18181B] transition-colors cursor-pointer"
            >
              <span className="truncate">
                {isGoogleConnected && userEmail ? `Google · ${userEmail}` : 'Perfil, foto y Google'}
              </span>
              {isGoogleConnected && (
                <span className="w-2 h-2 rounded-full bg-[#059669] shrink-0" />
              )}
            </button>

            <button
              type="button"
              role="menuitem"
              onPointerEnter={(e) => handleParentHover(null, e)}
              onClick={() => {
                onReopenOnboarding();
                setOpen(false);
                setSubmenu(null);
              }}
              className="w-full flex items-center gap-2 px-2.5 py-2 rounded-xl text-[12.5px] font-medium text-[#71717A] hover:bg-[#F7F8FA] hover:text-[#18181B] transition-colors cursor-pointer"
            >
              <span>Preguntas de bienvenida</span>
            </button>

            <a
              href="/welcome"
              role="menuitem"
              onPointerEnter={(e) => handleParentHover(null, e)}
              className="w-full flex items-center justify-between px-2.5 py-2 rounded-xl text-[12px] font-medium text-[#71717A] hover:bg-[#F7F8FA] hover:text-[#18181B] transition-colors"
            >
              <span>Ver portada web</span>
              <span className="font-mono text-[10px] text-[#9CA3AF]">/welcome</span>
            </a>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
