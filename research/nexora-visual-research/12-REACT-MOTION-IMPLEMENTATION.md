# 12 — ARQUITECTURA DE COMPONENTES REACT 19 & MOTION

## 1. CUSTOM HOOK DE INTERACCIÓN MAGNÉTICA (`useMagnetic`)

Este hook desacopla el cálculo trigonométrico de atracción física y lo conecta a valores de Motion para garantizar renderizado a 120 FPS sin tocar el ciclo de estado de React:

```tsx
"use client";

import { useRef, useCallback } from "react";
import { useMotionValue, useSpring } from "motion/react";

interface UseMagneticOptions {
  radius?: number;
  pullFactor?: number;
  stiffness?: number;
  damping?: number;
}

export function useMagnetic({
  radius = 80,
  pullFactor = 0.35,
  stiffness = 300,
  damping = 25,
}: UseMagneticOptions = {}) {
  const ref = useRef<HTMLButtonElement | HTMLDivElement | null>(null);

  const rawX = useMotionValue(0);
  const rawY = useMotionValue(0);

  const x = useSpring(rawX, { stiffness, damping, mass: 0.8 });
  const y = useSpring(rawY, { stiffness, damping, mass: 0.8 });

  const handlePointerMove = useCallback((e: React.PointerEvent) => {
    if (!ref.current) return;
    const rect = ref.current.getBoundingClientRect();
    const centerX = rect.left + rect.width / 2;
    const centerY = rect.top + rect.height / 2;

    const dx = e.clientX - centerX;
    const dy = e.clientY - centerY;
    const distance = Math.hypot(dx, dy);

    if (distance < radius) {
      const force = 1 - distance / radius;
      rawX.set(dx * pullFactor * force);
      rawY.set(dy * pullFactor * force);
    } else {
      rawX.set(0);
      rawY.set(0);
    }
  }, [radius, pullFactor, rawX, rawY]);

  const handlePointerLeave = useCallback(() => {
    rawX.set(0);
    rawY.set(0);
  }, [rawX, rawY]);

  return { ref, x, y, handlePointerMove, handlePointerLeave };
}
```

---

## 2. ARQUITECTURA DEL ABANICO 3D INTERACTIVO (`FanningStack.tsx`)

Inspirado en el fanning stack de 20 repositorios estudiado en las referencias de X:

```tsx
"use client";

import { useState } from "react";
import { motion, AnimatePresence } from "motion/react";

interface CardItem {
  id: string;
  title: string;
  category: string;
  tag: string;
  description: string;
}

export function FanningStack({ items }: { items: CardItem[] }) {
  const [activeIndex, setActiveIndex] = useState(0);

  return (
    <div className="relative w-full h-[480px] flex items-center justify-center perspective-[1200px]">
      <AnimatePresence mode="popLayout">
        {items.map((item, index) => {
          const offset = index - activeIndex;
          const isCenter = offset === 0;

          // Cálculo angular y espacial de abanico
          const rotateZ = offset * 6.5;
          const translateX = offset * 45;
          const translateY = Math.abs(offset) * 12;
          const scale = 1 - Math.abs(offset) * 0.06;
          const zIndex = items.length - Math.abs(offset);
          const opacity = Math.abs(offset) > 3 ? 0 : 1 - Math.abs(offset) * 0.2;

          return (
            <motion.div
              key={item.id}
              onClick={() => setActiveIndex(index)}
              className="absolute w-[290px] h-[380px] rounded-2xl p-6 bg-surface-card border border-surface-border shadow-2xl cursor-pointer select-none"
              style={{
                zIndex,
                transformStyle: "preserve-3d",
              }}
              animate={{
                rotateZ,
                x: translateX,
                y: translateY,
                scale,
                opacity,
              }}
              transition={{
                type: "spring",
                stiffness: 280,
                damping: 26,
              }}
              whileHover={isCenter ? { scale: 1.03, y: translateY - 8 } : {}}
            >
              <div className="flex items-center justify-between mb-4">
                <span className="text-[10px] font-mono tracking-wider px-2 py-0.5 rounded bg-brand-primary/10 text-brand-primary border border-brand-primary/20">
                  {item.tag}
                </span>
                <span className="text-xs font-mono text-text-tertiary">
                  0{index + 1} / 0{items.length}
                </span>
              </div>
              <h3 className="text-xl font-bold text-text-primary mb-2">
                {item.title}
              </h3>
              <p className="text-xs text-text-secondary leading-relaxed mb-6">
                {item.description}
              </p>
              <div className="mt-auto pt-4 border-t border-surface-border/50 flex items-center justify-between">
                <span className="text-[11px] font-mono text-brand-primary">
                  {item.category}
                </span>
                <span className="text-xs text-text-secondary">↗</span>
              </div>
            </motion.div>
          );
        })}
      </AnimatePresence>
    </div>
  );
}
```

---

## 3. AISLAMIENTO DE HIDRATACIÓN SSR EN NEXT.JS 16 & REACT 19

Para prevenir advertencias de hidratación (`hydration mismatch`) debidas a lecturas tempranas del objeto `window` o dimensiones de pantalla:

- **Estrategia**: Montaje reactivo con guardia de inicialización en componentes que dependen de coordenadas de cursor:

```tsx
"use client";

import { useEffect, useState } from "react";

export function useIsMounted() {
  const [mounted, setMounted] = useState(false);
  useEffect(() => setMounted(true), []);
  return mounted;
}
```
