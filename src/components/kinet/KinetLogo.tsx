import React from 'react';

interface KinetLogoProps {
  size?: number;
  showWordmark?: boolean;
  accentColor?: string;
  className?: string;
}

/**
 * Kinet — Simplistic yet iconic architectural monogram mark.
 * Pure flat vector geometry: continuous squircle + sharp kinetic split-K blade.
 * Zero 3D AI bevels, razor-sharp from 16px favicon to 128px.
 */
export function KinetLogo({
  size = 30,
  showWordmark = true,
  accentColor = 'var(--kinet-accent, #FF4D1C)',
  className = '',
}: KinetLogoProps) {
  return (
    <span className={`inline-flex items-center gap-2.5 select-none ${className}`}>
      <svg
        width={size}
        height={size}
        viewBox="0 0 36 36"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        aria-hidden="true"
        className="shrink-0"
      >
        <rect width="36" height="36" rx="10" fill={accentColor} />
        {/* Sculpted left vertical blade tapering cleanly into the kinetic slash */}
        <path d="M10 9.5H14.6V20.6L10 25.2V9.5Z" fill="#FFFFFF" />
        {/* Upper kinetic wing launching upward-right */}
        <path d="M16.2 19L24.5 9.5H29.4L19.6 20.6L16.2 19Z" fill="#FFFFFF" />
        {/* Lower drive leg separated by a crisp diagonal negative-space cut */}
        <path d="M15.8 22.8L20.4 18.2L29.6 26.5H23.6L15.8 22.8Z" fill="#FFFFFF" fillOpacity="0.92" />
      </svg>

      {showWordmark && (
        <span className="font-display text-[18px] font-semibold tracking-[-0.04em] text-[#18181B]">
          Kinetic
        </span>
      )}
    </span>
  );
}
