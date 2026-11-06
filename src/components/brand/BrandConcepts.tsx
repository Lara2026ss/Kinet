'use client';

import React from 'react';
import Image from 'next/image';
import { AlvryxSymbolSvg } from './AlvryxLogo';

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
 * CONCEPTO 1: LOGOTIPO OFICIAL CANÓNICO ALVRYX
 * A arquitectónica con trazo dinámico curvo aerodinámico y gradientes en azul eléctrico.
 */
export function ConceptAlvryxMaster({
  size = 64,
  className = '',
}: ConceptProps) {
  return (
    <div className={`relative flex items-center justify-center shrink-0 ${className}`}>
      <AlvryxSymbolSvg size={size} />
    </div>
  );
}

/**
 * CONCEPTO 2: ISOTIPO GEOMÉTRICO PURO (SIN SWOOSH)
 * Versión minimalista arquitectónica (referencia inferior izquierda de la lámina técnica).
 */
export function ConceptAlvryxGeometric({
  size = 64,
  className = '',
}: ConceptProps) {
  return (
    <svg
      xmlns="http://www.w3.org/2000/svg"
      viewBox="0 0 100 100"
      width={size}
      height={size}
      fill="none"
      role="img"
      aria-label="ALVRYX Isotipo Geométrico Puro"
      className={`shrink-0 ${className}`}
    >
      <defs>
        <linearGradient id="geomLeft" x1="10%" y1="90%" x2="50%" y2="20%">
          <stop offset="0%" stop-color="#051433" />
          <stop offset="100%" stop-color="#0066FF" />
        </linearGradient>
        <linearGradient id="geomRight" x1="50%" y1="20%" x2="90%" y2="90%">
          <stop offset="0%" stop-color="#0066FF" />
          <stop offset="50%" stop-color="#00A3FF" />
          <stop offset="100%" stop-color="#024CB5" />
        </linearGradient>
      </defs>
      <path d="M 12 84 L 28 84 L 52 24 L 38 24 Z" fill="url(#geomLeft)" />
      <path d="M 38 24 L 52 24 L 88 84 L 72 84 Z" fill="url(#geomRight)" />
    </svg>
  );
}

/**
 * CONCEPTO 3: EMBLEMA CIRCULAR MONOCROMÁTICO (CANÓNICO)
 * Círculo azul marino con la A canónica blanca (referencia inferior derecha de la lámina técnica).
 */
export function ConceptAlvryxEmblem({
  size = 64,
  className = '',
}: ConceptProps) {
  return (
    <div
      className={`relative inline-flex items-center justify-center shrink-0 overflow-hidden rounded-full ${className}`}
      style={{ width: size, height: size }}
    >
      <Image
        src="/brand/alvryx-circle-original.png"
        alt="ALVRYX Emblema Circular"
        width={size}
        height={size}
        className="w-full h-full object-contain select-none"
        priority
        unoptimized
      />
    </div>
  );
}

// Aliases para retrocompatibilidad
export const ConceptMonolitica = ConceptAlvryxMaster;
export const ConceptPrismatica = ConceptAlvryxMaster;
export const ConceptIsometrica = ConceptAlvryxEmblem;
export const ConceptAperture = ConceptAlvryxMaster;
export const ConceptDihedral = ConceptAlvryxMaster;
export const ConceptContinuous = ConceptAlvryxGeometric;
export const ConceptEstenopeica = ConceptAlvryxMaster;

export interface BrandConceptDefinition {
  id: 'master' | 'geometric' | 'emblem';
  variantLabel: string;
  name: string;
  subtitle: string;
  isApproved: boolean;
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
    id: 'master',
    variantLabel: 'Identidad Principal · Logotipo Oficial',
    name: 'Logotipo Oficial ALVRYX (Canónico)',
    subtitle: 'A arquitectónica facetada con trazo dinámico curvo y gradientes azul eléctrico',
    isApproved: true,
    component: ConceptAlvryxMaster,
    geometrySummary:
      'Construcción geométrica de precisión: fuste izquierdo diagonal facetado en claroscuro, pliegue superior en ribbon azul eléctrico y trazo curvo dinámico (swoosh aerodinámico) que atraviesa el vano interior proyectándose hacia el cuadrante superior derecho.',
    conceptualCore:
      'Representa la identidad corporativa oficial de ALVRYX Technologies. Sintetiza la solidez de una firma de ingeniería con la velocidad y aceleración de la computación determinista.',
    opticalStrengths:
      'Impacto visual inmediato y reconocimiento unívoco. Acompañado del wordmark institucional Λlvryx con tipografía geométrica sólida.',
    scores: {
      scalability16px: 9.9,
      uniqueness: 10.0,
      structuralBalance: 9.9,
      brandFit: 10.0,
    },
  },
  {
    id: 'geometric',
    variantLabel: 'Variante 2 · Isotipo Geométrico Puro',
    name: 'Isotipo Angular Arquitectónico',
    subtitle: 'Estructura minimalista de dos fustes paralelos en chevron continuo',
    isApproved: false,
    component: ConceptAlvryxGeometric,
    geometrySummary:
      'Síntesis formal sin el trazo dinámico curvo: dos fustes angulares que convergen en el vértice superior, explorando la geometría elemental de la A en azul marino y azul eléctrico.',
    conceptualCore:
      'Explora el rigor ortogonal de la arquitectura de sistemas sin elementos aerodinámicos secundarios.',
    opticalStrengths:
      'Alta legibilidad estructural en señalética y esquemas técnicos de bajo contraste.',
    scores: {
      scalability16px: 9.4,
      uniqueness: 9.2,
      structuralBalance: 9.5,
      brandFit: 9.3,
    },
  },
  {
    id: 'emblem',
    variantLabel: 'Variante 3 · Emblema Circular',
    name: 'Emblema Circular Monocromático',
    subtitle: 'Isotipo blanco sobre sustrato circular azul marino profundo (#050B17)',
    isApproved: true,
    component: ConceptAlvryxEmblem,
    geometrySummary:
      'Apertura circular perfecta con orla de delimitación. En su interior, la silueta completa del isotipo ALVRYX con su trazo curvo en blanco puro para máximo contraste.',
    conceptualCore:
      'Variante oficial para app-icons, avatares de redes, perfiles de GitHub, favicons de alta densidad y accesos directos de sistema.',
    opticalStrengths:
      'Contraste absoluto en modo oscuro y alta definición en pantallas Retina y terminales móviles.',
    scores: {
      scalability16px: 9.8,
      uniqueness: 9.8,
      structuralBalance: 9.9,
      brandFit: 9.9,
    },
  },
];
