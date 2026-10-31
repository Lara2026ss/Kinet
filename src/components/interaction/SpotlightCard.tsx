'use client';

import React, { useRef } from 'react';

interface SpotlightCardProps extends React.HTMLAttributes<HTMLDivElement> {
  children: React.ReactNode;
  as?: 'div' | 'article' | 'section';
  enableTilt?: boolean;
}

/**
 * Pointer-reactive spotlight surface using direct CSS custom property injection
 * (zero React state updates per pointer event).
 */
export function SpotlightCard({
  children,
  className = '',
  as: Component = 'div',
  enableTilt = false,
  ...props
}: SpotlightCardProps) {
  const ref = useRef<HTMLDivElement>(null);

  const handlePointerMove = (e: React.PointerEvent<HTMLDivElement>) => {
    if (e.pointerType === 'touch' || !ref.current) return;
    const rect = ref.current.getBoundingClientRect();
    const localX = e.clientX - rect.left;
    const localY = e.clientY - rect.top;

    ref.current.style.setProperty('--spotlight-x', `${localX}px`);
    ref.current.style.setProperty('--spotlight-y', `${localY}px`);
    ref.current.style.setProperty('--spotlight-active', '1');

    if (enableTilt) {
      const normX = (localX - rect.width / 2) / (rect.width / 2);
      const normY = (localY - rect.height / 2) / (rect.height / 2);
      const rotX = (-normY * 3.5).toFixed(2);
      const rotY = (normX * 3.5).toFixed(2);
      ref.current.style.transform = `perspective(1100px) rotateX(${rotX}deg) rotateY(${rotY}deg)`;
    }
  };

  const handlePointerLeave = () => {
    if (!ref.current) return;
    ref.current.style.setProperty('--spotlight-active', '0');
    if (enableTilt) {
      ref.current.style.transform = 'perspective(1100px) rotateX(0deg) rotateY(0deg)';
    }
  };

  return (
    <Component
      ref={ref as React.RefObject<HTMLDivElement>}
      onPointerMove={handlePointerMove}
      onPointerLeave={handlePointerLeave}
      className={`spotlight-surface transition-transform duration-200 ease-out ${className}`}
      {...props}
    >
      {children}
    </Component>
  );
}
