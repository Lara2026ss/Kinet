'use client';

import { useEffect, useRef } from 'react';

/** Procedural light field: a small canvas with no pointer-following objects. */
export function AmbientField() {
  const canvasRef = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    const context = canvas?.getContext('2d', { alpha: true });
    if (!canvas || !context) return;

    const reduced = window.matchMedia('(prefers-reduced-motion: reduce)');
    const lowPower = window.matchMedia('(max-width: 700px), (pointer: coarse)');
    const visible = { value: true };
    const pointer = { x: 0.68, y: 0.46, tx: 0.68, ty: 0.46 };
    let width = 0;
    let height = 0;
    let frame = 0;
    let time = 0;
    const resize = () => {
      const bounds = canvas.getBoundingClientRect();
      const scale = Math.min(window.devicePixelRatio || 1, lowPower.matches ? 1 : 1.5);
      width = bounds.width;
      height = bounds.height;
      canvas.width = Math.round(width * scale);
      canvas.height = Math.round(height * scale);
      context.setTransform(scale, 0, 0, scale, 0, 0);
    };
    const move = (event: PointerEvent) => {
      if (event.pointerType === 'touch') return;
      const bounds = canvas.getBoundingClientRect();
      pointer.tx = Math.max(0, Math.min(1, (event.clientX - bounds.left) / bounds.width));
      pointer.ty = Math.max(0, Math.min(1, (event.clientY - bounds.top) / bounds.height));
    };
    const draw = () => {
      if (!visible.value) { frame = 0; return; }
      pointer.x += (pointer.tx - pointer.x) * 0.025;
      pointer.y += (pointer.ty - pointer.y) * 0.025;
      context.clearRect(0, 0, width, height);
      const x = width * (0.69 + (pointer.x - 0.68) * 0.12);
      const y = height * (0.44 + (pointer.y - 0.46) * 0.1);
      const radius = Math.max(width, height) * 0.59;
      const glow = context.createRadialGradient(x, y, 0, x, y, radius);
      glow.addColorStop(0, 'rgba(24, 91, 235, 0.20)');
      glow.addColorStop(0.36, 'rgba(15, 54, 139, 0.11)');
      glow.addColorStop(1, 'rgba(3, 8, 18, 0)');
      context.fillStyle = glow;
      context.fillRect(0, 0, width, height);

      // Sparse orbital curves give the field depth without generic particle rain.
      const count = lowPower.matches ? 4 : 7;
      for (let i = 0; i < count; i += 1) {
        const inset = 0.08 + i * 0.055;
        const phase = time * (reduced.matches ? 0 : 0.00012) + i * 0.24;
        context.beginPath();
        context.ellipse(x, y, width * (0.25 + inset), height * (0.26 + inset), -0.18 + Math.sin(phase) * 0.025, 0.16, Math.PI * 1.78);
        context.strokeStyle = `rgba(105, 157, 255, ${0.08 - i * 0.007})`;
        context.lineWidth = i === 0 ? 1.1 : 0.65;
        context.stroke();
      }
      // Tiny, fixed field marks drift in place; none track or follow the pointer.
      const specks = lowPower.matches ? 24 : 58;
      for (let i = 0; i < specks; i += 1) {
        const sx = ((i * 137.51) % 1000) / 1000 * width;
        const sy = ((i * 271.83) % 1000) / 1000 * height;
        const phase = time * (reduced.matches ? 0 : 0.00025) + i;
        const alpha = 0.12 + (Math.sin(phase) + 1) * 0.11;
        context.fillStyle = `rgba(176, 204, 255, ${alpha})`;
        context.fillRect(sx, sy, i % 9 === 0 ? 2 : 1, i % 9 === 0 ? 2 : 1);
      }
      time += 16;
      frame = requestAnimationFrame(draw);
    };
    const observer = new IntersectionObserver(([entry]) => {
      visible.value = entry.isIntersecting;
      if (visible.value && !frame) frame = requestAnimationFrame(draw);
      if (!visible.value && frame) { cancelAnimationFrame(frame); frame = 0; }
    });
    observer.observe(canvas);
    const resizeObserver = new ResizeObserver(resize);
    resizeObserver.observe(canvas);
    canvas.addEventListener('pointermove', move, { passive: true });
    resize();
    frame = requestAnimationFrame(draw);
    return () => {
      cancelAnimationFrame(frame);
      observer.disconnect();
      resizeObserver.disconnect();
      canvas.removeEventListener('pointermove', move);
    };
  }, []);

  return <canvas ref={canvasRef} aria-hidden="true" className="alvryx-field" />;
}
