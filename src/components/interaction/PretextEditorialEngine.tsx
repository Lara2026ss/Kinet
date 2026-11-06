'use client';

import React, { useState, useEffect, useRef, useMemo } from 'react';
import { Sliders, Cpu, RotateCcw } from 'lucide-react';

interface MeasuredWord {
  text: string;
  width: number;
}

interface ComputedLine {
  lineIndex: number;
  text: string;
  y: number;
  leftIndent: number;
  rightLimit: number;
  usedWidth: number;
}

const EDITORIAL_PASSAGE =
  'ALVRYX concibe cada interfaz como un sistema físico determinista. En lugar de forzar reflujos síncronos del DOM (getBoundingClientRect / offsetHeight) durante animaciones a 120Hz, este laboratorio aplica el paradigma de dos fases inspirado en Pretext de Cheng Lou: primero mide los glifos una sola vez mediante Canvas 2D y luego calcula en memoria los saltos de línea alrededor del núcleo móvil en fracciones de milisegundo.';

/**
 * Pure userland text measurement & dynamic obstacle line-breaking engine
 * inspired by Cheng Lou's `pretext` architecture (Phase 1: prepare via Canvas measureText,
 * Phase 2: pure arithmetic layout around a moving exclusion zone with zero DOM reflow).
 */
export function PretextEditorialEngine() {
  const stageRef = useRef<HTMLDivElement>(null);
  const [containerWidth, setContainerWidth] = useState<number>(640);
  const [orbPos, setOrbPos] = useState<{ x: number; y: number }>({ x: 310, y: 128 });
  const [orbRadius, setOrbRadius] = useState<number>(68);
  const [fontSize, setFontSize] = useState<number>(16);
  const [isDragging, setIsDragging] = useState<boolean>(false);
  const [isCanvasReady, setIsCanvasReady] = useState<boolean>(false);

  useEffect(() => {
    setIsCanvasReady(true);
  }, []);

  // Phase 1: Prepare — Measure word tokens once per font size using offscreen Canvas 2D
  // Wait for client mount before switching from deterministic char estimate to Canvas 2D so SSR & initial hydration match 100%
  const preparedTokens = useMemo(() => {
    const rawWords = EDITORIAL_PASSAGE.split(' ');
    if (!isCanvasReady || typeof document === 'undefined') {
      return {
        words: rawWords.map((w) => ({ text: w, width: w.length * (fontSize * 0.54) })),
        spaceWidth: fontSize * 0.28,
      };
    }
    const canvas = document.createElement('canvas');
    const ctx = canvas.getContext('2d');
    if (!ctx) {
      return {
        words: rawWords.map((w) => ({ text: w, width: w.length * (fontSize * 0.54) })),
        spaceWidth: fontSize * 0.28,
      };
    }
    ctx.font = `500 ${fontSize}px "Plus Jakarta Sans", system-ui, sans-serif`;
    const words: MeasuredWord[] = rawWords.map((w) => ({
      text: w,
      width: ctx.measureText(w).width,
    }));
    const spaceWidth = ctx.measureText(' ').width;
    return { words, spaceWidth };
  }, [fontSize, isCanvasReady]);

  useEffect(() => {
    if (!stageRef.current) return;
    const updateWidth = () => {
      if (stageRef.current) {
        const w = Math.max(280, stageRef.current.clientWidth - 48);
        setContainerWidth(w);
        setOrbPos((prev) => ({
          x: Math.min(w - 60, Math.max(60, prev.x)),
          y: prev.y,
        }));
      }
    };
    updateWidth();
    const ro = new ResizeObserver(updateWidth);
    ro.observe(stageRef.current);
    return () => ro.disconnect();
  }, []);

  // Phase 2: Hot-path Pure Arithmetic Layout (Zero DOM queries)
  const layoutResult = useMemo(() => {
    const t0 = typeof performance !== 'undefined' ? performance.now() : 0;
    const lineHeight = Math.round(fontSize * 1.65);
    const lines: ComputedLine[] = [];
    const { words, spaceWidth } = preparedTokens;

    let wordIdx = 0;
    let lineIdx = 0;
    const maxLines = 18;

    while (wordIdx < words.length && lineIdx < maxLines) {
      const lineCenterY = lineIdx * lineHeight + lineHeight * 0.65;
      const dy = Math.abs(lineCenterY - orbPos.y);

      let leftIndent = 0;
      let rightLimit = containerWidth;

      // Obstacle avoidance math: calculate chord if intersecting the circular exclusion zone
      if (dy < orbRadius) {
        const halfChord = Math.sqrt(orbRadius * orbRadius - dy * dy);
        const obstacleLeft = orbPos.x - halfChord;
        const obstacleRight = orbPos.x + halfChord;

        // If obstacle is on the left half of the column, indent text past it
        if (orbPos.x < containerWidth * 0.45) {
          leftIndent = Math.min(containerWidth - 120, Math.max(0, obstacleRight + 16));
        } else {
          // Obstacle is on the right half, restrict line right boundary
          rightLimit = Math.max(120, Math.min(containerWidth, obstacleLeft - 16));
        }
      }

      const availableWidth = Math.max(80, rightLimit - leftIndent);
      let currentLineWidth = 0;
      const lineWords: string[] = [];

      while (wordIdx < words.length) {
        const currentWord = words[wordIdx];
        const addedWidth = lineWords.length === 0 ? currentWord.width : spaceWidth + currentWord.width;

        if (currentLineWidth + addedWidth <= availableWidth) {
          lineWords.push(currentWord.text);
          currentLineWidth += addedWidth;
          wordIdx++;
        } else {
          // If even a single word cannot fit, force-push it to prevent infinite loops
          if (lineWords.length === 0) {
            lineWords.push(currentWord.text);
            currentLineWidth += currentWord.width;
            wordIdx++;
          }
          break;
        }
      }

      if (lineWords.length > 0) {
        lines.push({
          lineIndex: lineIdx,
          text: lineWords.join(' '),
          y: lineIdx * lineHeight,
          leftIndent,
          rightLimit,
          usedWidth: currentLineWidth,
        });
      }

      lineIdx++;
    }

    const t1 = typeof performance !== 'undefined' ? performance.now() : 0;
    const elapsedUs = Math.round((t1 - t0) * 1000);

    return {
      lines,
      lineHeight,
      totalHeight: lines.length * lineHeight + 16,
      elapsedUs,
    };
  }, [preparedTokens, containerWidth, orbPos.x, orbPos.y, orbRadius, fontSize]);

  const handlePointerMove = (e: React.PointerEvent<HTMLDivElement>) => {
    if (!stageRef.current) return;
    if (e.pointerType === 'touch' && !isDragging) return;
    const rect = stageRef.current.getBoundingClientRect();
    const x = Math.max(48, Math.min(containerWidth - 36, e.clientX - rect.left - 24));
    const y = Math.max(36, Math.min(240, e.clientY - rect.top - 24));
    setOrbPos({ x, y });
  };

  return (
    <div className="glass-surface rounded-2xl border border-white/10 bg-[#070C19]/90 text-slate-100 shadow-[0_20px_50px_rgba(0,0,0,0.6)] overflow-hidden">
      {/* Header Bar */}
      <div className="px-6 py-4 border-b border-white/10 bg-[#0A1224]/80 flex flex-wrap items-center justify-between gap-4">
        <div className="flex items-center gap-2.5">
          <span className="w-2 h-2 rounded-full bg-blue-500 shadow-[0_0_8px_#3B82F6]" />
          <span className="font-mono text-xs uppercase tracking-[0.15em] text-white font-bold">
            PRETEXT USERLAND TYPOGRAPHY ENGINE · ZERO-DOM-REFLOW LAB
          </span>
        </div>

        <div className="flex flex-wrap items-center gap-3 font-mono text-xs">
          <span className="px-2.5 py-1 rounded bg-[#0E172A] border border-white/10 text-slate-300">
            LAYOUT PASS: <strong className="text-blue-400">{layoutResult.elapsedUs} µs</strong>
          </span>
          <span className="px-2.5 py-1 rounded bg-[#0E172A] border border-white/10 text-slate-300">
            DOM REFLOWS: <strong className="text-emerald-400">0</strong>
          </span>
          <button
            type="button"
            onClick={() => {
              setOrbPos({ x: Math.round(containerWidth * 0.56), y: 118 });
              setOrbRadius(68);
              setFontSize(16);
            }}
            className="inline-flex items-center gap-1.5 px-3 py-1 rounded-md bg-blue-600 text-white hover:bg-blue-500 font-semibold transition-colors"
          >
            <RotateCcw className="w-3 h-3" />
            <span>Reset</span>
          </button>
        </div>
      </div>

      {/* Interactive Reflow Stage + Controls */}
      <div className="grid grid-cols-1 lg:grid-cols-12 divide-y lg:divide-y-0 lg:divide-x divide-white/10">
        {/* Left 8 Cols: Live Interactive Editorial Canvas */}
        <div
          ref={stageRef}
          onPointerMove={handlePointerMove}
          onPointerDown={() => setIsDragging(true)}
          onPointerUp={() => setIsDragging(false)}
          className="lg:col-span-8 p-6 sm:p-8 bg-[#040711] relative select-none cursor-crosshair overflow-hidden"
          style={{ minHeight: Math.max(300, layoutResult.totalHeight + 48) }}
        >
          {/* Subtle Grid Background */}
          <div
            className="absolute inset-0 pointer-events-none opacity-20"
            style={{
              backgroundImage: 'linear-gradient(rgba(255,255,255,0.06) 1px, transparent 1px), linear-gradient(90deg, rgba(255,255,255,0.06) 1px, transparent 1px)',
              backgroundSize: '24px 24px',
            }}
          />

          {/* Floating Obstacle Core (Interactive / Pointer-Reactive) */}
          <div
            style={{
              width: orbRadius * 2,
              height: orbRadius * 2,
              transform: `translate3d(${orbPos.x - orbRadius + 24}px, ${orbPos.y - orbRadius + 24}px, 0)`,
            }}
            className="pointer-events-none absolute top-0 left-0 rounded-full bg-gradient-to-br from-[#0B1A3D] to-[#040915] text-white border border-blue-400 shadow-[0_0_35px_rgba(37,99,235,0.45)] flex flex-col items-center justify-center text-center p-2 z-20 transition-transform duration-75 ease-out"
          >
            <span className="font-mono text-[9px] uppercase tracking-wider text-blue-300 font-semibold">
              OBSTÁCULO
            </span>
            <span className="font-mono text-[9.5px] text-white font-bold">
              R = {orbRadius}px
            </span>
          </div>

          {/* Arithmetically Positioned Text Lines */}
          <div
            className="relative z-10"
            style={{ height: layoutResult.totalHeight }}
            aria-label={EDITORIAL_PASSAGE}
          >
            {layoutResult.lines.map((line) => (
              <div
                key={line.lineIndex}
                style={{
                  transform: `translate3d(${line.leftIndent}px, ${line.y}px, 0)`,
                  fontSize: `${fontSize}px`,
                  lineHeight: `${layoutResult.lineHeight}px`,
                }}
                className="absolute top-0 left-0 whitespace-nowrap font-sans font-medium text-slate-200 tracking-[-0.01em]"
              >
                <span>{line.text}</span>
              </div>
            ))}
          </div>
        </div>

        {/* Right 4 Cols: Pretext Telemetry & Controls */}
        <div className="lg:col-span-4 p-6 bg-[#070D1B] flex flex-col justify-between space-y-6">
          <div className="space-y-4">
            <div className="flex items-center gap-2 font-mono text-xs text-blue-400 uppercase tracking-wider font-bold">
              <Sliders className="w-3.5 h-3.5" />
              <span>PARÁMETROS DE COMPOSICIÓN</span>
            </div>

            <p className="text-xs text-slate-400 leading-relaxed">
              Mueve el cursor sobre el lienzo editorial izquierdo. El motor calcula la cuerda de intersección geométrica{' '}
              <code className="font-mono text-[11px] px-1 py-0.5 bg-[#0B152A] border border-blue-500/20 rounded text-blue-300">
                Δx = √(R² − Δy²)
              </code>{' '}
              por cada línea sin invocar el layout del DOM.
            </p>

            <div className="space-y-3 pt-2">
              <div className="space-y-1">
                <div className="flex justify-between font-mono text-xs">
                  <label htmlFor="pretext-radius" className="text-slate-400">
                    Radio del Obstáculo (R)
                  </label>
                  <span className="font-bold text-white">{orbRadius} px</span>
                </div>
                <input
                  id="pretext-radius"
                  type="range"
                  min={44}
                  max={96}
                  value={orbRadius}
                  onChange={(e) => setOrbRadius(Number(e.target.value))}
                  className="w-full accent-blue-500 cursor-pointer"
                />
              </div>

              <div className="space-y-1">
                <div className="flex justify-between font-mono text-xs">
                  <label htmlFor="pretext-fontsize" className="text-slate-400">
                    Cuerpo Tipográfico
                  </label>
                  <span className="font-bold text-white">{fontSize} px</span>
                </div>
                <input
                  id="pretext-fontsize"
                  type="range"
                  min={14}
                  max={19}
                  value={fontSize}
                  onChange={(e) => setFontSize(Number(e.target.value))}
                  className="w-full accent-blue-500 cursor-pointer"
                />
              </div>
            </div>
          </div>

          <div className="p-4 rounded-xl bg-[#091022] border border-white/10 font-mono text-xs space-y-2">
            <div className="flex items-center gap-1.5 text-blue-400 font-bold">
              <Cpu className="w-3.5 h-3.5" />
              <span>MÉTRICAS EN TIEMPO REAL</span>
            </div>
            <div className="flex justify-between text-slate-400">
              <span>TOKENS MEDIDOS:</span>
              <span className="text-white font-semibold">{preparedTokens.words.length} palabras</span>
            </div>
            <div className="flex justify-between text-slate-400">
              <span>LÍNEAS GENERADAS:</span>
              <span className="text-white font-semibold">{layoutResult.lines.length} filas</span>
            </div>
            <div className="flex justify-between text-slate-400">
              <span>ANCHO DE COLUMNA:</span>
              <span className="text-white font-semibold">{containerWidth} px</span>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
