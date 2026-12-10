import React from 'react';
import { useApp } from '../context/AppContext';
import riderLogo from '../assets/mana-ride-logo.jpg';

export function BrandLogo({ variant = 'dark', size = 'md', showTagline = false }) {
  const { t } = useApp();
  const iconSizes = {
    sm: 'w-9 h-9 sm:w-10 sm:h-10',
    md: 'w-10 h-10 sm:w-12 sm:h-12',
    lg: 'w-12 h-12 sm:w-14 sm:h-14',
  };

  const manaGradient =
    variant === 'light'
      ? 'bg-gradient-to-r from-white via-amber-50 to-amber-300 bg-clip-text text-transparent'
      : 'bg-gradient-to-r from-[#0F172A] via-[#1E293B] to-[#334155] bg-clip-text text-transparent';

  const taglineClass =
    variant === 'light'
      ? 'text-amber-300'
      : 'text-[#C2410C]';

  return (
    <div className="inline-flex items-center gap-3 select-none">
      <div
        className={`${iconSizes[size]} rounded-2xl overflow-hidden bg-[#FCE3D2] shadow-md ring-2 ring-amber-500/70 flex items-center justify-center shrink-0`}
      >
        <img
          src={riderLogo}
          alt="MANA RIDE Rider Logo"
          className="w-full h-full object-cover object-center scale-105"
        />
      </div>
      <div className="leading-tight min-w-0">
        <div
          className={`font-['Kanit',var(--font-display)] italic font-black tracking-tight flex items-center gap-1.5 ${
            size === 'lg' ? 'text-xl sm:text-[1.7rem]' : 'text-lg sm:text-[1.38rem]'
          }`}
        >
          <span className={`${manaGradient} drop-shadow-xs`}>MANA</span>
          <span className="inline-flex items-center gap-1 px-2 sm:px-2.5 py-0.5 rounded-lg -skew-x-12 bg-gradient-to-r from-[#EA580C] via-[#F97316] to-[#F59E0B] text-white shadow-md shadow-orange-500/25 ring-1 ring-amber-200/70 text-[0.86em]">
            <span className="tracking-wide">RIDE</span>
            <span className="w-1.5 h-1.5 rounded-full bg-amber-100 animate-pulse" />
          </span>
        </div>
        {showTagline && (
          <div className="space-y-0.5 hidden sm:block">
            <p className={`text-[11px] font-semibold tracking-wide truncate ${taglineClass}`}>
              {t.brandTagline}
            </p>
            <p
              className={`text-[10px] font-bold tracking-wider uppercase truncate ${
                variant === 'light' ? 'text-slate-200' : 'text-[#0F172A]/80'
              }`}
            >
              {t.brandDistrict}
            </p>
          </div>
        )}
      </div>
    </div>
  );
}
