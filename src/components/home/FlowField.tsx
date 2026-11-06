'use client';

import { useEffect, useRef } from 'react';

/** Procedural, low contrast vector field. Pointer position bends the field; it never replaces the native cursor. */
export function FlowField() {
  const canvasRef = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    const context = canvas?.getContext('2d', { alpha: false });
    if (!canvas || !context) return;

    const reduced = window.matchMedia('(prefers-reduced-motion: reduce)');
    const pointer = { x: 0.72, y: 0.48, tx: 0.72, ty: 0.48 };
    let width = 0;
    let height = 0;
    let frame = 0;
    let time = 0;
    let visible = true;
    let disposed = false;
    const dpr = Math.min(window.devicePixelRatio || 1, 1.5);

    const resize = () => {
      const bounds = canvas.getBoundingClientRect();
      width = bounds.width;
      height = bounds.height;
      canvas.width = Math.round(width * dpr);
      canvas.height = Math.round(height * dpr);
      context.setTransform(dpr, 0, 0, dpr, 0, 0);
      draw();
    };

    const draw = () => {
      if (disposed || !visible) return;
      context.fillStyle = '#101820';
      context.fillRect(0, 0, width, height);

      const mobile = width < 700;
      const cx = pointer.x * width;
      const cy = pointer.y * height;
      const spacing = mobile ? 31 : 25;
      const rows = Math.ceil(height / spacing) + 3;
      const columns = Math.ceil(width / spacing) + 3;
      const phase = reduced.matches ? 0 : time;

      // Woven paths are deformed through a slow vector field and a local pointer force.
      for (let row = -1; row < rows; row += 1) {
        context.beginPath();
        for (let column = -1; column <= columns; column += 1) {
          const x = column * spacing;
          const y = row * spacing;
          const dx = x - cx;
          const dy = y - cy;
          const distance = Math.hypot(dx, dy);
          const influence = Math.max(0, 1 - distance / (mobile ? 180 : 290));
          const wave = Math.sin(column * 0.14 + row * 0.075 + phase) * 9 + Math.cos(row * 0.12 - phase * 0.68) * 7;
          const bend = influence * influence * (mobile ? 10 : 30);
          const px = x + Math.sin(y * 0.006 + phase * 0.4) * 12 + (dy / (distance || 1)) * bend;
          const py = y + wave + (dx / (distance || 1)) * bend;
          if (column === -1) context.moveTo(px, py);
          else context.lineTo(px, py);
        }
        const alpha = 0.12 + (Math.sin(row * 0.11 + phase) + 1) * 0.055;
        context.strokeStyle = `rgba(126, 169, 186, ${alpha})`;
        context.lineWidth = row % 5 === 0 ? 1 : 0.55;
        context.stroke();
      }

      // A single refracted light volume gives depth without orbit graphics or particle noise.
      const light = context.createRadialGradient(cx, cy, 0, cx, cy, mobile ? 210 : 380);
      light.addColorStop(0, 'rgba(45, 104, 130, 0.2)');
      light.addColorStop(0.48, 'rgba(30, 72, 91, 0.08)');
      light.addColorStop(1, 'rgba(16, 24, 32, 0)');
      context.globalCompositeOperation = 'screen';
      context.fillStyle = light;
      context.fillRect(0, 0, width, height);
      context.globalCompositeOperation = 'source-over';

      if (!reduced.matches) {
        pointer.x += (pointer.tx - pointer.x) * 0.035;
        pointer.y += (pointer.ty - pointer.y) * 0.035;
        time += 0.004;
        frame = requestAnimationFrame(draw);
      }
    };

    const onPointer = (event: PointerEvent) => {
      const bounds = canvas.getBoundingClientRect();
      pointer.tx = (event.clientX - bounds.left) / bounds.width;
      pointer.ty = (event.clientY - bounds.top) / bounds.height;
      if (reduced.matches) draw();
    };
    const observer = new IntersectionObserver(([entry]) => {
      visible = entry.isIntersecting;
      cancelAnimationFrame(frame);
      if (visible) draw();
    }, { threshold: 0.01 });

    observer.observe(canvas);
    canvas.addEventListener('pointermove', onPointer, { passive: true });
    const resizeObserver = new ResizeObserver(resize);
    resizeObserver.observe(canvas);
    resize();

    return () => {
      disposed = true;
      cancelAnimationFrame(frame);
      observer.disconnect();
      resizeObserver.disconnect();
      canvas.removeEventListener('pointermove', onPointer);
    };
  }, []);

  return <canvas ref={canvasRef} className="flow-field" aria-hidden="true" />;
}
