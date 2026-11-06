import React from 'react';

export type EcosystemIconName =
  | 'enterprise'
  | 'platform'
  | 'products'
  | 'labs'
  | 'docs'
  | 'downloads'
  | 'account'
  | 'security'
  | 'config'
  | 'support'
  | 'community'
  | 'admin'
  | 'check'
  | 'cross'
  | 'arrowRight'
  | 'key'
  | 'terminal'
  | 'refresh'
  | 'logout'
  | 'external';

interface EcosystemIconProps extends React.SVGProps<SVGSVGElement> {
  name: EcosystemIconName;
  size?: number;
  color?: string;
  accentColor?: string;
}

/**
 * Sistema Canónico de Iconografía Vectorial Unificada ALVRYX v4.0
 * Retícula: 24×24dp · Trazo de ingeniería: 1.5px / 1.75px · Sin deformación óptica
 */
export function EcosystemIcon({
  name,
  size = 20,
  color = 'currentColor',
  accentColor = '#E07A5F',
  className = '',
  ...props
}: EcosystemIconProps) {
  const commonProps = {
    width: size,
    height: size,
    viewBox: '0 0 24 24',
    fill: 'none',
    stroke: color,
    strokeWidth: 1.6,
    strokeLinecap: 'round' as const,
    strokeLinejoin: 'round' as const,
    className: `inline-block shrink-0 align-middle ${className}`,
    ...props,
  };

  switch (name) {
    case 'enterprise':
      return (
        <svg {...commonProps}>
          <rect x="3" y="4" width="18" height="16" rx="2.5" />
          <path d="M 8 10 L 16 10" stroke={accentColor} />
          <path d="M 8 14 L 13 14" />
        </svg>
      );

    case 'platform':
      return (
        <svg {...commonProps}>
          <polygon points="12,3 21,19 3,19" />
          <circle cx="12" cy="14" r="2" fill={accentColor} stroke={accentColor} />
        </svg>
      );

    case 'products':
      return (
        <svg {...commonProps}>
          <rect x="3" y="4" width="18" height="16" rx="2" />
          <path d="M 7 4 L 12 11 L 17 4" stroke={accentColor} />
        </svg>
      );

    case 'labs':
      return (
        <svg {...commonProps}>
          <path d="M 9 3 L 15 3 M 12 3 L 12 10 L 5 21 L 19 21 L 12 10" />
          <line x1="8" y1="17" x2="16" y2="17" stroke={accentColor} />
        </svg>
      );

    case 'docs':
      return (
        <svg {...commonProps}>
          <path d="M 4 4 L 15 4 L 20 9 L 20 20 L 4 20 Z" />
          <polyline points="15 4 15 9 20 9" />
          <line x1="8" y1="13" x2="14" y2="13" stroke={accentColor} />
        </svg>
      );

    case 'downloads':
      return (
        <svg {...commonProps}>
          <path d="M 12 3 L 12 15 M 7 10 L 12 15 L 17 10" />
          <path d="M 4 19 L 20 19" stroke={accentColor} />
        </svg>
      );

    case 'account':
      return (
        <svg {...commonProps}>
          <circle cx="12" cy="8" r="4" />
          <path d="M 5 20 C 5 15, 19 15, 19 20" stroke={accentColor} />
        </svg>
      );

    case 'security':
      return (
        <svg {...commonProps}>
          <path d="M 12 3 L 20 6.5 L 20 13 C 20 18, 12 21.5, 12 21.5 C 12 21.5, 4 18, 4 13 L 4 6.5 Z" />
          <circle cx="12" cy="12" r="2.5" fill={accentColor} stroke={accentColor} />
        </svg>
      );

    case 'config':
      return (
        <svg {...commonProps}>
          <circle cx="12" cy="12" r="3.5" stroke={accentColor} />
          <path d="M 12 2 L 12 5 M 12 19 L 12 22 M 2 12 L 5 12 M 19 12 L 22 12 M 5 5 L 7 7 M 17 17 L 19 19 M 5 19 L 7 17 M 17 7 L 19 5" />
        </svg>
      );

    case 'support':
      return (
        <svg {...commonProps}>
          <circle cx="12" cy="12" r="9" />
          <path d="M 10 9 C 10 7.5, 13.5 7.5, 13.5 10 C 13.5 12, 12 12, 12 14" stroke={accentColor} />
          <circle cx="12" cy="16.5" r="1" fill="currentColor" stroke="none" />
        </svg>
      );

    case 'community':
      return (
        <svg {...commonProps}>
          <circle cx="9" cy="8" r="3" />
          <circle cx="16" cy="10" r="2.5" stroke={accentColor} />
          <path d="M 3 19 C 3 15, 15 15, 15 19" />
          <path d="M 15 16 C 15 14, 21 14, 21 18" stroke={accentColor} />
        </svg>
      );

    case 'admin':
      return (
        <svg {...commonProps}>
          <rect x="3" y="3" width="18" height="18" rx="3" />
          <line x1="3" y1="9" x2="21" y2="9" stroke={accentColor} />
          <line x1="9" y1="9" x2="9" y2="21" />
        </svg>
      );

    case 'check':
      return (
        <svg {...commonProps}>
          <polyline points="20 6 9 17 4 12" stroke={accentColor} />
        </svg>
      );

    case 'cross':
      return (
        <svg {...commonProps}>
          <line x1="18" y1="6" x2="6" y2="18" />
          <line x1="6" y1="6" x2="18" y2="18" />
        </svg>
      );

    case 'arrowRight':
      return (
        <svg {...commonProps}>
          <line x1="5" y1="12" x2="19" y2="12" />
          <polyline points="12 5 19 12 12 19" stroke={accentColor} />
        </svg>
      );

    case 'key':
      return (
        <svg {...commonProps}>
          <circle cx="8" cy="15" r="4" />
          <line x1="11" y1="12" x2="20" y2="3" stroke={accentColor} />
          <line x1="17" y1="6" x2="19" y2="8" stroke={accentColor} />
        </svg>
      );

    case 'terminal':
      return (
        <svg {...commonProps}>
          <polyline points="4 17 10 11 4 5" stroke={accentColor} />
          <line x1="12" y1="19" x2="20" y2="19" />
        </svg>
      );

    case 'refresh':
      return (
        <svg {...commonProps}>
          <path d="M 21.5 2v6h-6M21.34 15.57a10 10 0 1 1-.57-8.38l5.67-5.19" stroke={accentColor} />
        </svg>
      );

    case 'logout':
      return (
        <svg {...commonProps}>
          <path d="M 9 21 H 5 a 2 2 0 0 1 -2 -2 V 5 a 2 2 0 0 1 2 -2 h 4" />
          <polyline points="16 17 21 12 16 7" stroke={accentColor} />
          <line x1="21" y1="12" x2="9" y2="12" stroke={accentColor} />
        </svg>
      );

    case 'external':
      return (
        <svg {...commonProps}>
          <path d="M 18 13 v 6 a 2 2 0 0 1 -2 2 H 5 a 2 2 0 0 1 -2 -2 V 8 a 2 2 0 0 1 2 -2 h 6" />
          <polyline points="15 3 21 3 21 9" stroke={accentColor} />
          <line x1="10" y1="14" x2="21" y2="3" stroke={accentColor} />
        </svg>
      );

    default:
      return null;
  }
}
