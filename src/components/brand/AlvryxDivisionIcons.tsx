import React from 'react';

export type DivisionIconName =
  | 'core'
  | 'host'
  | 'web'
  | 'deepcore'
  | 'x'
  | 'products'
  | 'innovation'
  | 'auth';

interface DivisionIconProps {
  name: DivisionIconName;
  size?: number;
  className?: string;
}

/**
 * Iconografía geométrica original de ALVRYX diseñada en Figma
 * (Retícula óptica 24×24, trazo 1.5px, acentos Azul Alvryx #0070F3 y Ice #8FD8E8).
 */
export function AlvryxDivisionIcon({ name, size = 24, className = '' }: DivisionIconProps) {
  const props = {
    width: size,
    height: size,
    viewBox: '0 0 24 24',
    fill: 'none',
    'aria-hidden': true as const,
    className: `shrink-0 ${className}`,
  };

  switch (name) {
    case 'core':
      return (
        <svg {...props}>
          <path d="M4.5 19.5L10.8 4.5H13.2L19.5 19.5" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" />
          <path d="M5.5 16.8C9.2 13.6 13.8 10.9 20.5 9.8" stroke="#0070F3" strokeWidth="1.8" strokeLinecap="round" />
        </svg>
      );
    case 'host':
      return (
        <svg {...props}>
          <rect x="3.5" y="4.5" width="17" height="5.5" rx="1.5" stroke="currentColor" strokeWidth="1.5" />
          <rect x="3.5" y="14" width="17" height="5.5" rx="1.5" stroke="currentColor" strokeWidth="1.5" />
          <circle cx="7" cy="7.25" r="1.1" fill="#0070F3" />
          <circle cx="7" cy="16.75" r="1.1" fill="#8FD8E8" />
          <path d="M12 10V14" stroke="#8FD8E8" strokeWidth="1.5" strokeLinecap="round" />
        </svg>
      );
    case 'web':
      return (
        <svg {...props}>
          <rect x="3.5" y="4.5" width="17" height="15" rx="2.5" stroke="currentColor" strokeWidth="1.5" />
          <path d="M3.5 9.5H20.5" stroke="currentColor" strokeWidth="1.4" />
          <path d="M10.5 9.5V19.5" stroke="#8FD8E8" strokeWidth="1.4" />
          <circle cx="6.8" cy="7" r="0.9" fill="#0070F3" />
          <circle cx="9.6" cy="7" r="0.9" fill="#8FD8E8" />
        </svg>
      );
    case 'deepcore':
      return (
        <svg {...props}>
          <polygon points="12,3 19.8,7.5 19.8,16.5 12,21 4.2,16.5 4.2,7.5" stroke="currentColor" strokeWidth="1.5" strokeLinejoin="round" />
          <circle cx="12" cy="12" r="2.8" stroke="#0070F3" strokeWidth="1.6" />
          <path d="M12 3V9.2M19.8 16.5L14.4 13.4M4.2 16.5L9.6 13.4" stroke="#8FD8E8" strokeWidth="1.3" strokeLinecap="round" />
        </svg>
      );
    case 'x':
      return (
        <svg {...props}>
          <path d="M5 5L19 19M19 5L5 19" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" />
          <circle cx="12" cy="12" r="3" fill="#FFFFFF" stroke="#0070F3" strokeWidth="1.6" />
        </svg>
      );
    case 'products':
      return (
        <svg {...props}>
          <path d="M12 3.5L20 8V16L12 20.5L4 16V8L12 3.5Z" stroke="currentColor" strokeWidth="1.5" strokeLinejoin="round" />
          <path d="M4 8L12 12.5L20 8M12 12.5V20.5" stroke="#8FD8E8" strokeWidth="1.4" strokeLinejoin="round" />
        </svg>
      );
    case 'innovation':
      return (
        <svg {...props}>
          <circle cx="12" cy="12" r="8" stroke="currentColor" strokeWidth="1.5" />
          <ellipse cx="12" cy="12" rx="8" ry="3.2" transform="rotate(-28 12 12)" stroke="#8FD8E8" strokeWidth="1.3" />
          <circle cx="12" cy="12" r="2.1" fill="#0070F3" />
        </svg>
      );
    case 'auth':
      return (
        <svg {...props}>
          <path d="M12 3.5L19 6.5V12.2C19 16.4 16 19.6 12 21C8 19.6 5 16.4 5 12.2V6.5L12 3.5Z" stroke="currentColor" strokeWidth="1.5" strokeLinejoin="round" />
          <path d="M9.2 12.2L11.2 14.2L15.2 10.2" stroke="#0070F3" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round" />
        </svg>
      );
  }
}
