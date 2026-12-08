import React from 'react';

interface IconProps {
  size?: number;
  className?: string;
}

/**
 * Refined 20-22px optical duotone icon set for Kinet.
 * Softer rounded geometry, balanced negative space, and crisp contrast at 20px.
 */

export function WorkoutDuotoneIcon({ size = 20, className = '' }: IconProps) {
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" fill="none" aria-hidden="true" className={`shrink-0 ${className}`}>
      <g className="kinet-svg-dumbbell">
        <rect x="2.2" y="8" width="3.4" height="8" rx="1.7" fill="currentColor" fillOpacity="0.18" stroke="currentColor" strokeWidth="1.65" />
        <rect x="18.4" y="8" width="3.4" height="8" rx="1.7" fill="currentColor" fillOpacity="0.18" stroke="currentColor" strokeWidth="1.65" />
        <rect x="5.8" y="5.6" width="3.2" height="12.8" rx="1.6" fill="currentColor" fillOpacity="0.28" stroke="currentColor" strokeWidth="1.65" />
        <rect x="15" y="5.6" width="3.2" height="12.8" rx="1.6" fill="currentColor" fillOpacity="0.28" stroke="currentColor" strokeWidth="1.65" />
        <path d="M9.2 12H14.8" stroke="currentColor" strokeWidth="2.1" strokeLinecap="round" />
      </g>
    </svg>
  );
}

export function MapPinDuotoneIcon({ size = 20, className = '' }: IconProps) {
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" fill="none" aria-hidden="true" className={`shrink-0 ${className}`}>
      <ellipse cx="12" cy="20.4" rx="5.2" ry="1.5" fill="currentColor" fillOpacity="0.18" />
      <g className="kinet-svg-pin">
        <path
          d="M12 2.8C8.13 2.8 5 5.93 5 9.8C5 14.7 10.65 19.35 11.42 19.95C11.76 20.22 12.24 20.22 12.58 19.95C13.35 19.35 19 14.7 19 9.8C19 5.93 15.87 2.8 12 2.8Z"
          fill="currentColor"
          fillOpacity="0.18"
          stroke="currentColor"
          strokeWidth="1.75"
          strokeLinejoin="round"
        />
        <circle cx="12" cy="9.7" r="2.7" fill="currentColor" />
      </g>
    </svg>
  );
}

export function CalcDuotoneIcon({ size = 20, className = '' }: IconProps) {
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" fill="none" aria-hidden="true" className={`shrink-0 ${className}`}>
      <path
        d="M4.5 16.5C4.5 11.8 7.86 8 12 8C16.14 8 19.5 11.8 19.5 16.5"
        fill="currentColor"
        fillOpacity="0.15"
        stroke="currentColor"
        strokeWidth="1.8"
        strokeLinecap="round"
      />
      <path className="kinet-svg-needle" d="M12 16.5L15.8 11.6" stroke="currentColor" strokeWidth="2" strokeLinecap="round" />
      <circle cx="12" cy="16.5" r="2.1" fill="currentColor" />
      <path d="M6.5 19.5H17.5" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeOpacity="0.5" />
    </svg>
  );
}

export function TimerDuotoneIcon({ size = 18, className = '' }: IconProps) {
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" fill="none" aria-hidden="true" className={`shrink-0 ${className}`}>
      <circle cx="12" cy="13.2" r="7.4" fill="currentColor" fillOpacity="0.16" stroke="currentColor" strokeWidth="1.8" />
      <path d="M9.5 3.2H14.5" stroke="currentColor" strokeWidth="1.9" strokeLinecap="round" />
      <path d="M12 13.2L15.3 9.9" stroke="currentColor" strokeWidth="2" strokeLinecap="round" />
      <circle cx="12" cy="13.2" r="1.4" fill="currentColor" />
    </svg>
  );
}

export function SlidersDuotoneIcon({ size = 18, className = '' }: IconProps) {
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" fill="none" aria-hidden="true" className={`shrink-0 ${className}`}>
      <path d="M4 7.5H20M4 16.5H20" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeOpacity="0.4" />
      <circle className="kinet-svg-knob-a" cx="9" cy="7.5" r="2.8" fill="currentColor" />
      <circle className="kinet-svg-knob-b" cx="15" cy="16.5" r="2.8" fill="currentColor" />
    </svg>
  );
}

export function ExportDuotoneIcon({ size = 18, className = '' }: IconProps) {
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" fill="none" aria-hidden="true" className={`shrink-0 ${className}`}>
      <rect x="4" y="12.5" width="16" height="7.2" rx="2.6" fill="currentColor" fillOpacity="0.16" stroke="currentColor" strokeWidth="1.7" />
      <path d="M12 14.5V4.5M12 4.5L8.2 8.3M12 4.5L15.8 8.3" stroke="currentColor" strokeWidth="1.9" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  );
}

export function LayersDuotoneIcon({ size = 18, className = '' }: IconProps) {
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" fill="none" aria-hidden="true" className={`shrink-0 ${className}`}>
      <path d="M12 3.5L20.5 8.2L12 12.9L3.5 8.2L12 3.5Z" fill="currentColor" fillOpacity="0.22" stroke="currentColor" strokeWidth="1.7" strokeLinejoin="round" />
      <path d="M3.8 12.6L12 17L20.2 12.6" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round" />
      <path d="M3.8 16.6L12 20.8L20.2 16.6" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round" strokeOpacity="0.5" />
    </svg>
  );
}

export function ScaleDuotoneIcon({ size = 18, className = '' }: IconProps) {
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" fill="none" aria-hidden="true" className={`shrink-0 ${className}`}>
      <rect x="3.5" y="5" width="17" height="14" rx="3.6" fill="currentColor" fillOpacity="0.14" stroke="currentColor" strokeWidth="1.7" />
      <path d="M7.8 14.2C8.9 11.7 10.3 10.6 12 10.6C13.7 10.6 15.1 11.7 16.2 14.2" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" />
      <path d="M12 14.2L14 9.8" stroke="currentColor" strokeWidth="1.9" strokeLinecap="round" />
    </svg>
  );
}

export function HistoryDuotoneIcon({ size = 18, className = '' }: IconProps) {
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" fill="none" aria-hidden="true" className={`shrink-0 ${className}`}>
      <rect x="3.5" y="4.5" width="17" height="15.5" rx="3.6" fill="currentColor" fillOpacity="0.14" stroke="currentColor" strokeWidth="1.7" />
      <path d="M3.5 9.5H20.5" stroke="currentColor" strokeWidth="1.7" />
      <rect x="7" y="12.6" width="3.2" height="3.2" rx="1" fill="currentColor" />
      <rect x="12" y="12.6" width="5" height="3.2" rx="1" fill="currentColor" fillOpacity="0.45" />
    </svg>
  );
}

export function StarDuotoneIcon({ size = 17, filled = false, className = '' }: IconProps & { filled?: boolean }) {
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" fill="none" aria-hidden="true" className={`shrink-0 ${className}`}>
      <path
        d="M12 3.2L14.7 8.7L20.8 9.6L16.4 13.9L17.4 20L12 17.1L6.6 20L7.6 13.9L3.2 9.6L9.3 8.7L12 3.2Z"
        fill="currentColor"
        fillOpacity={filled ? 1 : 0.16}
        stroke="currentColor"
        strokeWidth="1.7"
        strokeLinejoin="round"
      />
    </svg>
  );
}

export function CommunityDuotoneIcon({ size = 20, className = '' }: IconProps) {
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" fill="none" aria-hidden="true" className={`shrink-0 ${className}`}>
      <path
        d="M4.5 7.5C4.5 5.84 5.84 4.5 7.5 4.5H16.5C18.16 4.5 19.5 5.84 19.5 7.5V13.8C19.5 15.46 18.16 16.8 16.5 16.8H11L6.5 20V16.8H7.5C5.84 16.8 4.5 15.46 4.5 13.8V7.5Z"
        fill="currentColor"
        fillOpacity="0.16"
        stroke="currentColor"
        strokeWidth="1.7"
        strokeLinejoin="round"
      />
      <circle className="kinet-svg-dot-1" cx="9.2" cy="10.6" r="1.25" fill="currentColor" />
      <circle className="kinet-svg-dot-2" cx="12.5" cy="10.6" r="1.25" fill="currentColor" />
      <circle className="kinet-svg-dot-3" cx="15.8" cy="10.6" r="1.25" fill="currentColor" fillOpacity="0.55" />
    </svg>
  );
}

export function UserDuotoneIcon({ size = 20, className = '' }: IconProps) {
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" fill="none" aria-hidden="true" className={`shrink-0 ${className}`}>
      <circle cx="12" cy="8.2" r="3.6" fill="currentColor" fillOpacity="0.22" stroke="currentColor" strokeWidth="1.7" />
      <path
        d="M5.2 19.5C5.9 16.1 8.6 14.2 12 14.2C15.4 14.2 18.1 16.1 18.8 19.5"
        fill="currentColor"
        fillOpacity="0.14"
        stroke="currentColor"
        strokeWidth="1.7"
        strokeLinecap="round"
      />
    </svg>
  );
}

export function SidebarToggleIcon({ size = 18, className = '' }: IconProps) {
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" fill="none" aria-hidden="true" className={`shrink-0 ${className}`}>
      <rect x="3.5" y="4.5" width="17" height="15" rx="3.2" fill="currentColor" fillOpacity="0.12" stroke="currentColor" strokeWidth="1.7" />
      <path d="M9.5 4.5V19.5" stroke="currentColor" strokeWidth="1.7" />
      <path d="M6.3 9H7.2M6.3 12H7.2" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" />
    </svg>
  );
}

export function PlatesDuotoneIcon({ size = 18, className = '' }: IconProps) {
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" fill="none" aria-hidden="true" className={`shrink-0 ${className}`}>
      <circle cx="12" cy="12" r="8.6" fill="currentColor" fillOpacity="0.16" stroke="currentColor" strokeWidth="1.7" />
      <circle cx="12" cy="12" r="5" stroke="currentColor" strokeWidth="1.4" strokeOpacity="0.45" />
      <circle cx="12" cy="12" r="2.1" fill="currentColor" />
    </svg>
  );
}

export function NoteDuotoneIcon({ size = 17, className = '' }: IconProps) {
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" fill="none" aria-hidden="true" className={`shrink-0 ${className}`}>
      <rect x="4" y="3.8" width="16" height="16.4" rx="3.6" fill="currentColor" fillOpacity="0.14" stroke="currentColor" strokeWidth="1.7" />
      <path d="M8.2 9.2H15.8M8.2 13H13.6" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" />
    </svg>
  );
}

export function StopwatchDuotoneIcon({ size = 17, className = '' }: IconProps) {
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" fill="none" aria-hidden="true" className={`shrink-0 ${className}`}>
      <circle cx="12" cy="13.4" r="7.2" fill="currentColor" fillOpacity="0.15" stroke="currentColor" strokeWidth="1.7" />
      <path d="M9.4 3.4H14.6M12 13.4V9.6" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" />
      <circle cx="12" cy="13.4" r="1.4" fill="currentColor" />
    </svg>
  );
}

export function ProgressDuotoneIcon({ size = 20, className = '' }: IconProps) {
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" fill="none" aria-hidden="true" className={`shrink-0 ${className}`}>
      <rect x="3.5" y="4.5" width="6.5" height="5.5" rx="2" fill="currentColor" fillOpacity="0.18" stroke="currentColor" strokeWidth="1.65" />
      <rect x="14" y="4.5" width="6.5" height="5.5" rx="2" fill="currentColor" fillOpacity="0.18" stroke="currentColor" strokeWidth="1.65" />
      <rect x="8.8" y="14" width="6.5" height="5.5" rx="2" fill="currentColor" fillOpacity="0.28" stroke="currentColor" strokeWidth="1.65" />
      <path d="M6.75 10V12H17.25V10M12 12V14" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  );
}
