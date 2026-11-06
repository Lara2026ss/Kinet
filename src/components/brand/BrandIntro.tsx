'use client';

import { useEffect } from 'react';

interface BrandIntroProps {
  onComplete?: () => void;
}

/**
 * BrandIntro - En cumplimiento con el estándar de alta disponibilidad y diseño sin bloqueo (UIArc / Linear),
 * la plataforma ALVRYX se inicializa de forma inmediata sin superposiciones obstructivas ni pausas de carga artificiales.
 */
export function BrandIntro({ onComplete }: BrandIntroProps) {
  useEffect(() => {
    onComplete?.();
  }, [onComplete]);

  return null;
}
