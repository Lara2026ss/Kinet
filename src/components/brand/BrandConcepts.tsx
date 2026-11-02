'use client';

import React from 'react';
import { motion, useReducedMotion } from 'motion/react';

export interface ConceptProps {
  size?: number;
  color?: string;
  accentColor?: string;
  monochrome?: boolean;
  smallOptical?: boolean;
  className?: string;
  animated?: boolean;
}

/**
 * CONCEPTO 01: ARCHITECTURAL APERTURE (Pórtico Monolítico de Espacio Negativo)
 * 
 * Síntesis geométrica entre las dos torres de NEXORA (N) y la entrada piramidal de Alvryx (A).
 * Construido mediante dos pilares monolíticos biselados en oposición de fase que delimitan un
 * vano transversal en espacio negativo, unido por un pasador de cobre internacional (#C86D51)
 * que suspende la tensión física en el núcleo.
 *
 * Utiliza fill-rule="evenodd" para garantizar huecos vectoriales limpios sin artefactos de render.
 */
export function ConceptAperture({
  size = 64,
  color = '#F4F2ED',
  accentColor = '#C86D51',
  monochrome = false,
  smallOptical = false,
  className = '',
  animated = false,
}: ConceptProps) {
  const prefersReducedMotion = useReducedMotion();
  const isOptical = smallOptical || size <= 22;
  const coreColor = monochrome ? color : accentColor;
  const useAnim = animated && !prefersReducedMotion;

  if (isOptical) {
    // Calibración óptica dedicada para <= 22px:
    // Canales de separación ensanchados a 4.5px, pilares engrosados 1.25x y keystone centrado
    // para evitar empaste de luz en pantallas de baja densidad o favicon de 16x16px.
    return (
      <svg
        xmlns="http://www.w3.org/2000/svg"
        viewBox="0 0 64 64"
        width={size}
        height={size}
        fill="none"
        role="img"
        aria-label="Isotipo NEXORA — Architectural Aperture (Variante Óptica)"
        className={`shrink-0 ${className}`}
      >
        <path
          fill={color}
          fillRule="evenodd"
          clipRule="evenodd"
          d="M 5 59 L 5 14 L 16 5 L 43 5 L 36 18 L 19 18 L 19 49 L 5 59 Z M 59 5 L 59 50 L 48 59 L 21 59 L 28 46 L 45 46 L 45 15 L 59 5 Z"
        />
        <polygon fill={coreColor} points="23,21 37,18 41,43 27,46" />
      </svg>
    );
  }

  return (
    <svg
      xmlns="http://www.w3.org/2000/svg"
      viewBox="0 0 64 64"
      width={size}
      height={size}
      fill="none"
      role="img"
      aria-label="Isotipo NEXORA — Architectural Aperture"
      className={`shrink-0 overflow-visible ${className}`}
    >
      {/* Pilar monolítico izquierdo (Ascendente con chaflán de 45° superior) */}
      <motion.path
        fill={color}
        fillRule="evenodd"
        clipRule="evenodd"
        d="M 7 55 L 7 15.5 L 15.5 7 L 44.5 7 L 39 16.5 L 18.5 16.5 L 18.5 49.5 L 7 55 Z"
        initial={useAnim ? { opacity: 0, y: -16, x: -10 } : false}
        animate={useAnim ? { opacity: 1, y: 0, x: 0 } : undefined}
        transition={{ duration: 0.55, ease: [0.16, 1, 0.3, 1] }}
      />

      {/* Pilar monolítico derecho (Descendente en contrafase con chaflán de 45° inferior) */}
      <motion.path
        fill={color}
        fillRule="evenodd"
        clipRule="evenodd"
        d="M 57 9 L 57 48.5 L 48.5 57 L 19.5 57 L 25 47.5 L 45.5 47.5 L 45.5 14.5 L 57 9 Z"
        initial={useAnim ? { opacity: 0, y: 16, x: 10 } : false}
        animate={useAnim ? { opacity: 1, y: 0, x: 0 } : undefined}
        transition={{ duration: 0.55, delay: 0.08, ease: [0.16, 1, 0.3, 1] }}
      />

      {/* Pasador Keystone de Cobre (Tensión física en el corte central) */}
      <motion.polygon
        fill={coreColor}
        points="24.5,22.5 36.2,19.5 39.5,41.5 27.8,44.5"
        initial={useAnim ? { opacity: 0, scale: 0.4, rotate: -18 } : false}
        animate={useAnim ? { opacity: 1, scale: 1, rotate: 0 } : undefined}
        transition={{ duration: 0.6, delay: 0.22, ease: [0.16, 1, 0.3, 1] }}
      />
    </svg>
  );
}

/**
 * CONCEPTO 02: NEXUS DIHEDRAL (Vértice Diedro de Precisión Mecánica)
 *
 * Basado en la intersección de dos planos angulares que modelan una proyección axonométrica
 * de software de sistemas. La arista diagonal genera la pendiente de N mientras que el
 * espacio negativo del ápice reproduce la cúspide triangular de A.
 */
export function ConceptDihedral({
  size = 64,
  color = '#F4F2ED',
  accentColor = '#C86D51',
  monochrome = false,
  smallOptical = false,
  className = '',
  animated = false,
}: ConceptProps) {
  const prefersReducedMotion = useReducedMotion();
  const isOptical = smallOptical || size <= 22;
  const coreColor = monochrome ? color : accentColor;
  const useAnim = animated && !prefersReducedMotion;

  if (isOptical) {
    return (
      <svg
        xmlns="http://www.w3.org/2000/svg"
        viewBox="0 0 64 64"
        width={size}
        height={size}
        fill="none"
        role="img"
        aria-label="Isotipo NEXORA — Nexus Dihedral (Variante Óptica)"
        className={`shrink-0 ${className}`}
      >
        <path
          fill={color}
          fillRule="evenodd"
          clipRule="evenodd"
          d="M 6 58 L 6 16 L 20 6 L 20 44 L 6 58 Z M 44 6 L 58 6 L 58 48 L 44 58 L 44 6 Z"
        />
        <polygon fill={coreColor} points="20,18 44,6 44,22 20,34" />
        <polygon fill={color} points="20,40 44,28 44,44 20,56" />
      </svg>
    );
  }

  return (
    <svg
      xmlns="http://www.w3.org/2000/svg"
      viewBox="0 0 64 64"
      width={size}
      height={size}
      fill="none"
      role="img"
      aria-label="Isotipo NEXORA — Nexus Dihedral"
      className={`shrink-0 overflow-visible ${className}`}
    >
      {/* Columna vertical izquierda con bisel superior */}
      <motion.path
        fill={color}
        d="M 8 56 L 8 16 L 21 7 L 21 47 L 8 56 Z"
        initial={useAnim ? { opacity: 0, x: -14 } : false}
        animate={useAnim ? { opacity: 1, x: 0 } : undefined}
        transition={{ duration: 0.5, ease: [0.16, 1, 0.3, 1] }}
      />

      {/* Plano transversal superior (Cresta de la A) */}
      <motion.polygon
        fill={coreColor}
        points="21,17 43,6 43,20 21,31"
        initial={useAnim ? { opacity: 0, y: -12 } : false}
        animate={useAnim ? { opacity: 1, y: 0 } : undefined}
        transition={{ duration: 0.5, delay: 0.1, ease: [0.16, 1, 0.3, 1] }}
      />

      {/* Plano transversal inferior (Diagonal de la N) */}
      <motion.polygon
        fill={color}
        points="21,38 43,27 43,41 21,52"
        initial={useAnim ? { opacity: 0, y: 12 } : false}
        animate={useAnim ? { opacity: 1, y: 0 } : undefined}
        transition={{ duration: 0.5, delay: 0.16, ease: [0.16, 1, 0.3, 1] }}
      />

      {/* Columna vertical derecha con bisel inferior */}
      <motion.path
        fill={color}
        d="M 43 7 L 56 7 L 56 47 L 43 56 L 43 7 Z"
        initial={useAnim ? { opacity: 0, x: 14 } : false}
        animate={useAnim ? { opacity: 1, x: 0 } : undefined}
        transition={{ duration: 0.5, delay: 0.08, ease: [0.16, 1, 0.3, 1] }}
      />
    </svg>
  );
}

/**
 * CONCEPTO 03: CONTINUOUS RIBBON (Cinta Vectorial Isométrica Sin Fin)
 *
 * Un trazado continuo cerrado en fill-rule="evenodd" que recorre el perímetro de la N y desciende
 * en un bucle cerrado que dibuja el travesaño de la A. Representa la arquitectura de sistemas continuos
 * y la ingeniería sin dependencias rotas.
 */
export function ConceptContinuous({
  size = 64,
  color = '#F4F2ED',
  accentColor = '#C86D51',
  monochrome = false,
  smallOptical = false,
  className = '',
  animated = false,
}: ConceptProps) {
  const prefersReducedMotion = useReducedMotion();
  const isOptical = smallOptical || size <= 22;
  const coreColor = monochrome ? color : accentColor;
  const useAnim = animated && !prefersReducedMotion;

  if (isOptical) {
    return (
      <svg
        xmlns="http://www.w3.org/2000/svg"
        viewBox="0 0 64 64"
        width={size}
        height={size}
        fill="none"
        role="img"
        aria-label="Isotipo NEXORA — Continuous Ribbon (Variante Óptica)"
        className={`shrink-0 ${className}`}
      >
        <path
          fill={color}
          fillRule="evenodd"
          clipRule="evenodd"
          d="M 7 57 L 7 14 L 20 6 L 44 6 L 57 14 L 57 57 L 44 57 L 44 21 L 20 21 L 20 57 L 7 57 Z M 20 30 L 44 30 L 44 48 L 33 48 L 33 39 L 20 39 L 20 30 Z"
        />
        <rect x="20" y="32" width="24" height="6" fill={coreColor} />
      </svg>
    );
  }

  return (
    <svg
      xmlns="http://www.w3.org/2000/svg"
      viewBox="0 0 64 64"
      width={size}
      height={size}
      fill="none"
      role="img"
      aria-label="Isotipo NEXORA — Continuous Ribbon"
      className={`shrink-0 overflow-visible ${className}`}
    >
      <motion.path
        fill={color}
        fillRule="evenodd"
        clipRule="evenodd"
        d="M 8 56 L 8 16 L 19 7 L 45 7 L 56 16 L 56 56 L 44 56 L 44 20 L 20 20 L 20 56 L 8 56 Z M 20 29 L 44 29 L 44 46 L 33 46 L 33 37 L 20 37 L 20 29 Z"
        initial={useAnim ? { opacity: 0, scale: 0.92 } : false}
        animate={useAnim ? { opacity: 1, scale: 1 } : undefined}
        transition={{ duration: 0.55, ease: [0.16, 1, 0.3, 1] }}
      />
      <motion.rect
        x="20"
        y="30"
        width="24"
        height="6"
        rx="1"
        fill={coreColor}
        initial={useAnim ? { opacity: 0, x: -8 } : false}
        animate={useAnim ? { opacity: 1, x: 0 } : undefined}
        transition={{ duration: 0.45, delay: 0.2, ease: [0.16, 1, 0.3, 1] }}
      />
    </svg>
  );
}

export interface BrandConceptDefinition {
  id: 'aperture' | 'dihedral' | 'continuous';
  name: string;
  subtitle: string;
  component: React.ComponentType<ConceptProps>;
  geometrySummary: string;
  conceptualCore: string;
  opticalStrengths: string;
  scores: {
    scalability16px: number;
    uniqueness: number;
    structuralBalance: number;
    brandFit: number;
  };
}

export const BRAND_CONCEPTS: BrandConceptDefinition[] = [
  {
    id: 'aperture',
    name: 'Concepto 01: Architectural Aperture',
    subtitle: 'Pórtico Monolítico de Espacio Negativo y Pasador Keystone',
    component: ConceptAperture,
    geometrySummary:
      'Retícula 64×64. Dos pilares monolíticos biselados a 45° en oposición de fase axial. Apertura en espacio negativo real con un pasador de cobre romboidal suspendido en el centro de gravedad.',
    conceptualCore:
      'Expresa la confluencia de NEXORA (las dos columnas laterales) y Alvryx (el vano piramidal de acceso). La ausencia de contacto entre los monolitos transmite precisión micrométrica y arquitectura de software modular.',
    opticalStrengths:
      'Excelente legibilidad en tamaños pequeños (≤22px). Al separar los monolitos con un vano de 4.5px, no se empasta en 16×16px ni en pantallas estándar.',
    scores: {
      scalability16px: 9.8,
      uniqueness: 9.6,
      structuralBalance: 9.7,
      brandFit: 9.9,
    },
  },
  {
    id: 'dihedral',
    name: 'Concepto 02: Nexus Dihedral',
    subtitle: 'Vértice Diedro de Precisión Mecánica y Facetas Axonométricas',
    component: ConceptDihedral,
    geometrySummary:
      'Retícula 64×64. Cuatro elementos coplanares con bisel angular de 30° que proyectan una N en bajorrelieve y una A en su ápice superior mediante alternancia tonal.',
    conceptualCore:
      'Inspirado en la ingeniería de materiales y diseño de hardware nativo. Modela las facetas de un prisma de silicio o componente aeroespacial de tolerancia cero.',
    opticalStrengths:
      'Muy potente a partir de 32px; en 16px requiere simplificación de las ranuras intermedias para evitar artefactos de subpíxel.',
    scores: {
      scalability16px: 8.8,
      uniqueness: 9.2,
      structuralBalance: 9.0,
      brandFit: 9.1,
    },
  },
  {
    id: 'continuous',
    name: 'Concepto 03: Continuous Ribbon',
    subtitle: 'Cinta Vectorial Isométrica en Bucle Cerrado Autosuficiente',
    component: ConceptContinuous,
    geometrySummary:
      'Retícula 64×64. Trazado continuo cerrado en fill-rule="evenodd" que recorre el perímetro de la N y genera la barra horizontal de la A con un travesaño acentuado.',
    conceptualCore:
      'Simboliza la continuidad ininterrumpida de ejecución: pipelines deterministas, verificación de integridad SHA-256 y software sin intermediarios.',
    opticalStrengths:
      'Silueta exterior sólida de fácil reconocimiento; en tamaños micro el hueco interno tiende a perder protagonismo frente al grosor del trazo.',
    scores: {
      scalability16px: 8.9,
      uniqueness: 8.7,
      structuralBalance: 9.1,
      brandFit: 8.9,
    },
  },
];
