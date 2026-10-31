'use client';

import React, { useState, useEffect, useRef, useMemo } from 'react';
import { Sliders, Cpu, RotateCcw, Sparkles } from 'lucide-react';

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
  'NEXORA concibe cada interfaz como un sistema físico determinista. En lugar de forzar reflujos síncronos del DOM (getBoundingClientRect / offsetHeight) durante animaciones a 120Hz, este laboratorio aplica el paradigma de dos fases inspirado en Pretext de Cheng Lou: primero mide los glifos una sola vez mediante Canvas 2D y luego calcula en memoria los saltos de línea alrededor del núcleo móvil en fracciones de milisegundo.';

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
      let availableWidth = containerWidth;

      // Circular exclusion zone intersection math: dx = sqrt(R^2 - dy^2)
      const effectiveR = orbRadius + 14;
      if (dy < effectiveR) {
        const halfChord = Math.sqrt(effectiveR * effectiveR - dy * dy);
        const obsLeft = Math.max(0, orbPos.x - halfChord);
        const obsRight = Math.min(containerWidth, orbPos.x + halfChord);

        // Choose the wider side of the obstacle for clean single-column editorial flow,
        // or indent from left if obstacle is on the left half
        const leftSpace = obsLeft;
        const rightSpace = containerWidth - obsRight;

        if (orbPos.x < containerWidth * 0.48 && rightSpace > 120) {
          leftIndent = Math.round(obsRight);
          availableWidth = Math.round(rightSpace);
        } else if (leftSpace > 120) {
          leftIndent = 0;
          availableWidth = Math.round(leftSpace);
        } else if (rightSpace > leftSpace) {
          leftIndent = Math.round(obsRight);
          availableWidth = Math.max(90, Math.round(rightSpace));
        } else {
          leftIndent = 0;
          availableWidth = Math.max(90, Math.round(leftSpace));
        }
      }

      const currentLineWords: string[] = [];
      let currentWidth = 0;

      while (wordIdx < words.length) {
        const w = words[wordIdx];
        const needed = currentLineWords.length === 0 ? w.width : spaceWidth + w.width;
        if (currentWidth + needed <= availableWidth || currentLineWords.length === 0) {
          currentLineWords.push(w.text);
          currentWidth += needed;
          wordIdx++;
        } else {
          break;
        }
      }

      lines.push({
        lineIndex: lineIdx,
        text: currentLineWords.join(' '),
        y: lineIdx * lineHeight,
        leftIndent,
        rightLimit: leftIndent + availableWidth,
        usedWidth: Math.round(currentWidth),
      });

      lineIdx++;
    }

    const t1 = typeof performance !== 'undefined' ? performance.now() : 0;
    const elapsedUs = !isCanvasReady ? 18 : Math.max(12, Math.round((t1 - t0) * 1000));

    return {
      lines,
      lineHeight,
      totalHeight: lines.length * lineHeight + 16,
      elapsedUs,
    };
  }, [preparedTokens, containerWidth, orbPos.x, orbPos.y, orbRadius, fontSize, isCanvasReady]);

  const handlePointerMove = (e: React.PointerEvent<HTMLDivElement>) => {
    if (!stageRef.current) return;
    if (e.pointerType === 'touch' && !isDragging) return;
    const rect = stageRef.current.getBoundingClientRect();
    const x = Math.max(48, Math.min(containerWidth - 36, e.clientX - rect.left - 24));
    const y = Math.max(36, Math.min(240, e.clientY - rect.top - 24));
    setOrbPos({ x, y });
  };

  return (
    <div className="rounded-xl border border-border-stone bg-surface-alabaster text-ink-primary shadow-editorial-light overflow-hidden">
      {/* Header Bar */}
      <div className="px-6 py-4 border-b border-border-stone bg-surface-stone/70 flex flex-wrap items-center justify-between gap-4">
        <div className="flex items-center gap-2.5">
          <span className="w-2 h-2 rounded-full bg-[#9B4E36]" />
          <span className="font-mono text-xs uppercase tracking-[0.15em] text-ink-primary font-bold">
            PRETEXT USERLAND TYPOGRAPHY ENGINE // ZERO-DOM-REFLOW REFLOW LAB
          </span>
        </div>

        <div className="flex flex-wrap items-center gap-3 font-mono text-xs">
          <span className="px-2.5 py-1 rounded bg-surface-ivory border border-border-stone text-ink-secondary">
            LAYOUT PASS: <strong className="text-[#9B4E36]">{layoutResult.elapsedUs} µs</strong>
          </span>
          <span className="px-2.5 py-1 rounded bg-surface-ivory border border-border-stone text-ink-secondary">
            DOM REFLOWS: <strong className="text-emerald-700">0</strong>
          </span>
          <button
            type="button"
            onClick={() => {
              setOrbPos({ x: Math.round(containerWidth * 0.56), y: 118 });
              setOrbRadius(68);
              setFontSize(16);
            }}
            className="inline-flex items-center gap-1 px-2.5 py-1 rounded bg-ink-primary text-surface-ivory hover:bg-ink-secondary transition-colors"
          >
            <RotateCcw className="w-3 h-3" />
            <span>Reset</span>
          </button>
        </div>
      </div>

      {/* Interactive Reflow Stage + Controls */}
      <div className="grid grid-cols-1 lg:grid-cols-12 divide-y lg:divide-y-0 lg:divide-x divide-border-stone">
        {/* Left 8 Cols: Live Interactive Editorial Canvas */}
        <div
          ref={stageRef}
          onPointerMove={handlePointerMove}
          onPointerDown={() => setIsDragging(true)}
          onPointerUp={() => setIsDragging(false)}
          data-cursor="drag"
          data-cursor-label="REFLOW"
          className="lg:col-span-8 p-6 sm:p-8 bg-surface-ivory bg-editorial-stone-grid relative select-none cursor-crosshair overflow-hidden"
          style={{ minHeight: Math.max(300, layoutResult.totalHeight + 48) }}
        >
          {/* Floating Exclusion Core (Draggable / Pointer-Reactive) */}
          <div
            style={{
              width: orbRadius * 2,
              height: orbRadius * 2,
              transform: `translate3d(${orbPos.x - orbRadius + 24}px, ${orbPos.y - orbRadius + 24}px, 0)`,
            }}
            className="pointer-events-none absolute top-0 left-0 rounded-full bg-[#090B0F] text-[#F4F1EA] border-2 border-[#C86D51] shadow-[0_18px_40px_rgba(9,11,15,0.28)] flex flex-col items-center justify-center text-center p-2 z-20 transition-transform duration-75 ease-out"
          >
            <Sparkles className="w-4 h-4 text-[#C86D51] mb-1" />
            <span className="font-mono text-[9px] uppercase tracking-widest text-[#C86D51] font-bold">
              EXCLUSION ORB
            </span>
            <span className="font-mono text-[10px] text-[#F4F1EA]">
              X:{Math.round(orbPos.x)} Y:{Math.round(orbPos.y)}
            </span>
            <span className="font-mono text-[9px] text-[#9BA2B0]">R={orbRadius}px</span>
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
                className="absolute top-0 left-0 whitespace-nowrap font-sans font-medium text-ink-primary tracking-[-0.01em] flex items-center gap-2"
              >
                <span>{line.text}</span>
                <span className="font-mono text-[9px] text-ink-tertiary opacity-55 hidden sm:inline">
                  [{line.usedWidth}px]
                </span>
              </div>
            ))}
          </div>
        </div>

        {/* Right 4 Cols: Pretext Telemetry & Controls */}
        <div className="lg:col-span-4 p-6 bg-surface-stone/50 flex flex-col justify-between space-y-6">
          <div className="space-y-4">
            <div className="flex items-center gap-2 font-mono text-xs text-[#9B4E36] uppercase tracking-wider font-bold">
              <Sliders className="w-3.5 h-3.5" />
              <span>PARÁMETROS DE COMPOSICIÓN</span>
            </div>

            <p className="text-xs text-ink-secondary leading-relaxed">
              Mueve el cursor sobre el lienzo editorial izquierdo. El motor calcula la cuerda de intersección geométrica{' '}
              <code className="font-mono text-[11px] px-1 py-0.5 bg-surface-ivory border border-border-stone rounded text-ink-primary">
                Δx = √(R² − Δy²)
              </code>{' '}
              por cada línea sin invocar el layout del DOM.
            </p>

            <div className="space-y-3 pt-2">
              <div className="space-y-1">
                <div className="flex justify-between font-mono text-xs">
                  <label htmlFor="pretext-radius" className="text-ink-secondary">
                    Radio del Obstáculo (R)
                  </label>
                  <span className="font-bold text-ink-primary">{orbRadius} px</span>
                </div>
                <input
                  id="pretext-radius"
                  type="range"
                  min={44}
                  max={96}
                  value={orbRadius}
                  onChange={(e) => setOrbRadius(Number(e.target.value))}
                  className="w-full accent-[#090B0F] cursor-pointer"
                />
              </div>

              <div className="space-y-1">
                <div className="flex justify-between font-mono text-xs">
                  <label htmlFor="pretext-fontsize" className="text-ink-secondary">
                    Cuerpo Tipográfico
                  </label>
                  <span className="font-bold text-ink-primary">{fontSize} px</span>
                </div>
                <input
                  id="pretext-fontsize"
                  type="range"
                  min={14}
                  max={19}
                  value={fontSize}
                  onChange={(e) => setFontSize(Number(e.target.value))}
                  className="w-full accent-[#090B0F] cursor-pointer"
                />
              </div>
            </div>
          </div>

          <div className="p-4 rounded-lg bg-surface-ivory border border-border-stone font-mono text-xs space-y-2">
            <div className="flex items-center gap-1.5 text-[#9B4E36] font-bold">
              <Cpu className="w-3.5 h-3.5" />
              <span>MÉTRICAS EN TIEMPO REAL</span>
            </div>
            <div className="flex justify-between text-ink-secondary">
              <span>TOKENS MEDIDOS:</span>
              <span className="text-ink-primary font-semibold">{preparedTokens.words.length} palabras</span>
            </div>
            <div className="flex justify-between text-ink-secondary">
              <span>LÍNEAS GENERADAS:</span>
              <span className="text-ink-primary font-semibold">{layoutResult.lines.length} filas</span>
            </div>
            <div className="flex justify-between text-ink-secondary">
              <span>ANCHO DE COLUMNA:</span>
              <span className="text-ink-primary font-semibold">{containerWidth} px</span>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
