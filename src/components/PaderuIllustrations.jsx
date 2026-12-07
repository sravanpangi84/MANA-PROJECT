import React, { useState } from 'react';
import { Bike, PauseCircle, PlayCircle, Sparkles } from 'lucide-react';
import { useApp } from '../context/AppContext';

/**
 * Realistic animated MANA RIDE motorcycle showcase with interactive
 * Drive (cruising through Paderu hills) and Stand (parked on kickstand) modes,
 * styled in Light Blue Sky, Midnight Navy hills, and Sunset Orange/Amber livery.
 */
export function PaderuHeroIllustration() {
  const [bikeMode, setBikeMode] = useState('drive'); // 'drive' | 'stand'
  const { t } = useApp();
  const isDriving = bikeMode === 'drive';

  return (
    <div className="relative w-full max-w-xl mx-auto">
      {/* Soft sky-amber ambient aura */}
      <div className="absolute -inset-4 bg-gradient-to-tr from-[#F97316]/25 via-[#38BDF8]/30 to-[#0284C7]/20 rounded-[2.5rem] blur-2xl pointer-events-none animate-pulse-soft" />

      <div className="relative rounded-[2rem] overflow-hidden bg-gradient-to-b from-[#0F172A] via-[#1E293B] to-[#0B1324] border-2 border-[#38BDF8]/40 shadow-2xl p-4 sm:p-5">
        {/* Top Interactive Presentation Control Bar: Drive vs Stand */}
        <div className="flex flex-wrap items-center justify-between gap-2 mb-3">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-white/10 border border-[#F59E0B]/50 text-xs font-bold text-[#FDE68A]">
            <span className="relative flex h-2.5 w-2.5">
              <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-[#F59E0B] opacity-80" />
              <span className="relative inline-flex rounded-full h-2.5 w-2.5 bg-[#F59E0B]" />
            </span>
            <span>{isDriving ? t.hero.drivingLive : t.hero.parkedStand}</span>
          </div>

          {/* Drive / Stand Toggle */}
          <div className="inline-flex items-center bg-[#020617] p-1 rounded-xl border border-[#38BDF8]/30 gap-1">
            <button
              type="button"
              onClick={() => setBikeMode('drive')}
              className={`px-3 py-1 rounded-lg text-xs font-bold inline-flex items-center gap-1.5 transition cursor-pointer ${
                isDriving
                  ? 'bg-[#F97316] text-white shadow-sm'
                  : 'text-sky-100 hover:bg-white/10'
              }`}
            >
              <PlayCircle className="w-3.5 h-3.5" />
              {t.hero.driveBtn}
            </button>
            <button
              type="button"
              onClick={() => setBikeMode('stand')}
              className={`px-3 py-1 rounded-lg text-xs font-bold inline-flex items-center gap-1.5 transition cursor-pointer ${
                !isDriving
                  ? 'bg-[#38BDF8] text-[#0F172A] shadow-sm'
                  : 'text-sky-100 hover:bg-white/10'
              }`}
            >
              <PauseCircle className="w-3.5 h-3.5" />
              {t.hero.standBtn}
            </button>
          </div>
        </div>

        {/* Light Blue Sky, Indigo-Slate Hills & Sunset Orange Bike Canvas */}
        <svg
          viewBox="0 0 600 410"
          fill="none"
          xmlns="http://www.w3.org/2000/svg"
          className="w-full h-auto rounded-2xl border border-white/15"
          role="img"
          aria-label="Realistic animated MANA RIDE motorcycle in Drive and Stand modes"
        >
          <defs>
            <linearGradient id="lightBlueSky" x1="0" y1="0" x2="0" y2="1">
              <stop offset="0%" stopColor="#93C5FD" />
              <stop offset="55%" stopColor="#E0F2FE" />
              <stop offset="100%" stopColor="#FEF3C7" />
            </linearGradient>
            <linearGradient id="sunHalo" x1="0" y1="0" x2="1" y2="1">
              <stop offset="0%" stopColor="#FEF08A" />
              <stop offset="100%" stopColor="#F97316" />
            </linearGradient>
            <linearGradient id="slateHillBack" x1="0" y1="0" x2="0" y2="1">
              <stop offset="0%" stopColor="#3B82F6" />
              <stop offset="100%" stopColor="#1E3A8A" />
            </linearGradient>
            <linearGradient id="slateHillMid" x1="0" y1="0" x2="0" y2="1">
              <stop offset="0%" stopColor="#1E293B" />
              <stop offset="100%" stopColor="#0F172A" />
            </linearGradient>
            <linearGradient id="asphaltRoad" x1="0" y1="0" x2="0" y2="1">
              <stop offset="0%" stopColor="#1E293B" />
              <stop offset="55%" stopColor="#0F172A" />
              <stop offset="100%" stopColor="#020617" />
            </linearGradient>
            <linearGradient id="bikeTankGrad" x1="0" y1="0" x2="1" y2="1">
              <stop offset="0%" stopColor="#FBBF24" />
              <stop offset="55%" stopColor="#F97316" />
              <stop offset="100%" stopColor="#C2410C" />
            </linearGradient>
            <linearGradient id="headlightCone" x1="0" y1="0.5" x2="1" y2="0.5">
              <stop offset="0%" stopColor="#FEF9C3" stopOpacity="0.88" />
              <stop offset="100%" stopColor="#F59E0B" stopOpacity="0" />
            </linearGradient>
          </defs>

          {/* Light Blue Sky Backdrop */}
          <rect width="600" height="410" rx="18" fill="url(#lightBlueSky)" />

          {/* Sun & Morning Glow */}
          <circle cx="480" cy="82" r="52" fill="url(#sunHalo)" opacity="0.28" className="animate-pulse-soft" />
          <circle cx="480" cy="82" r="28" fill="#FDE047" opacity="0.95" />

          {/* Soft White Clouds */}
          <g className={isDriving ? 'animate-cloud-drift' : ''}>
            <ellipse cx="120" cy="78" rx="56" ry="16" fill="#FFFFFF" opacity="0.88" />
            <ellipse cx="152" cy="72" rx="34" ry="14" fill="#FFFFFF" opacity="0.92" />
            <ellipse cx="325" cy="64" rx="64" ry="15" fill="#FFFFFF" opacity="0.82" />
          </g>

          {/* Distant Blue Mountain Ridge */}
          <path
            d="M0 230 Q100 135 215 190 T430 165 T600 200 L600 305 L0 305 Z"
            fill="url(#slateHillBack)"
          />

          {/* Midground Midnight Slate Ridge */}
          <path
            d="M0 265 Q135 205 265 245 T485 215 T600 250 L600 330 L0 330 Z"
            fill="url(#slateHillMid)"
          />

          {/* Parallax Scrolling Pine Silhouettes & Paderu Road Milestone */}
          <g className={isDriving ? 'animate-parallax-trees' : ''}>
            {[
              { x: 45, y: 248, s: 1.0 },
              { x: 110, y: 256, s: 0.85 },
              { x: 185, y: 244, s: 1.05 },
              { x: 350, y: 246, s: 0.95 },
              { x: 465, y: 238, s: 1.1 },
              { x: 545, y: 250, s: 0.9 },
              { x: 645, y: 248, s: 1.0 },
              { x: 720, y: 254, s: 0.88 },
            ].map((t, i) => (
              <g key={i} transform={`translate(${t.x}, ${t.y}) scale(${t.s})`}>
                <rect x="-2.5" y="16" width="5" height="16" fill="#020617" />
                <polygon points="0,-20 -15,6 15,6" fill="#1E3A8A" />
                <polygon points="0,-6 -18,18 18,18" fill="#0F172A" />
              </g>
            ))}

            {/* Paderu Orange Milestone Post */}
            <g transform="translate(410, 272)">
              <rect x="0" y="0" width="38" height="24" rx="4" fill="#FFFFFF" stroke="#EA580C" strokeWidth="2" />
              <rect x="0" y="0" width="38" height="8" rx="3" fill="#EA580C" />
              <text x="19" y="19" textAnchor="middle" fontSize="6.5" fontWeight="800" fill="#0F172A">
                PADERU
              </text>
            </g>
          </g>

          {/* Asphalt Ghat Road */}
          <rect x="0" y="302" width="600" height="108" fill="url(#asphaltRoad)" />
          <line x1="0" y1="304" x2="600" y2="304" stroke="#38BDF8" strokeWidth="3" />

          {/* Animated Lane Divider */}
          <line
            x1="0"
            y1="354"
            x2="600"
            y2="354"
            stroke="#FBBF24"
            strokeWidth="4"
            strokeDasharray="24 18"
            strokeLinecap="round"
            className={isDriving ? 'animate-road-scroll' : ''}
          />

          {/* Speed Streaks (Drive mode only) */}
          {isDriving && (
            <g transform="translate(105, 250)">
              <line
                x1="0"
                y1="0"
                x2="52"
                y2="0"
                stroke="#F97316"
                strokeWidth="3"
                strokeLinecap="round"
                className="animate-speed-streak"
              />
              <line
                x1="12"
                y1="20"
                x2="64"
                y2="20"
                stroke="#38BDF8"
                strokeWidth="2.5"
                strokeLinecap="round"
                className="animate-speed-streak"
                style={{ animationDelay: '0.35s' }}
              />
              <line
                x1="-8"
                y1="40"
                x2="44"
                y2="40"
                stroke="#FBBF24"
                strokeWidth="2.5"
                strokeLinecap="round"
                className="animate-speed-streak"
                style={{ animationDelay: '0.68s' }}
              />
            </g>
          )}

          {/* REALISTIC MOTORCYCLE & RIDER */}
          <g transform="translate(185, 198)">
            {/* Ground Shadow */}
            <ellipse
              cx={isDriving ? 112 : 108}
              cy="154"
              rx={isDriving ? 102 : 96}
              ry="11"
              fill="#020617"
              opacity="0.6"
            />

            {/* Exhaust Puffs in Drive Mode */}
            {isDriving && (
              <g transform="translate(18, 122)">
                <circle cx="0" cy="0" r="6" fill="#E0F2FE" className="animate-exhaust-puff" />
                <circle
                  cx="-6"
                  cy="2"
                  r="5"
                  fill="#FDE68A"
                  className="animate-exhaust-puff"
                  style={{ animationDelay: '0.5s' }}
                />
              </g>
            )}

            {/* Chassis + Wheels Assembly */}
            <g className={isDriving ? 'animate-rider-bounce' : 'animate-stand-idle'}>
              {/* Side Kickstand: Deployed when in Stand Mode, tucked up when Driving */}
              {isDriving ? (
                <line
                  x1="96"
                  y1="130"
                  x2="72"
                  y2="132"
                  stroke="#94A3B8"
                  strokeWidth="4.5"
                  strokeLinecap="round"
                />
              ) : (
                <g>
                  <line
                    x1="98"
                    y1="126"
                    x2="82"
                    y2="154"
                    stroke="#E2E8F0"
                    strokeWidth="5"
                    strokeLinecap="round"
                  />
                  <ellipse cx="80" cy="155" rx="6" ry="2.2" fill="#F97316" />
                </g>
              )}

              {/* Rear Tire & 5-Spoke Alloy Rim */}
              <g transform="translate(50, 124)">
                <circle cx="0" cy="0" r="30" fill="#0F172A" stroke="#334155" strokeWidth="5.5" />
                <circle cx="0" cy="0" r="22" fill="#1E293B" />
                <g className={isDriving ? 'animate-wheel-spin' : ''}>
                  <circle cx="0" cy="0" r="18" fill="none" stroke="#F59E0B" strokeWidth="2.5" />
                  <line x1="0" y1="-17" x2="0" y2="17" stroke="#CBD5E1" strokeWidth="2.5" />
                  <line x1="-16" y1="-6" x2="16" y2="6" stroke="#CBD5E1" strokeWidth="2.5" />
                  <line x1="-16" y1="6" x2="16" y2="-6" stroke="#CBD5E1" strokeWidth="2.5" />
                </g>
                <circle cx="0" cy="0" r="6" fill="#EA580C" stroke="#FFFFFF" strokeWidth="2" />
              </g>

              {/* Front Tire, Disc Rotor & 5-Spoke Alloy Rim */}
              <g transform="translate(178, 124)">
                <circle cx="0" cy="0" r="30" fill="#0F172A" stroke="#334155" strokeWidth="5.5" />
                <circle cx="0" cy="0" r="22" fill="#1E293B" />
                <g className={isDriving ? 'animate-wheel-spin' : ''}>
                  <circle cx="0" cy="0" r="18" fill="none" stroke="#F59E0B" strokeWidth="2.5" />
                  <line x1="0" y1="-17" x2="0" y2="17" stroke="#CBD5E1" strokeWidth="2.5" />
                  <line x1="-16" y1="-6" x2="16" y2="6" stroke="#CBD5E1" strokeWidth="2.5" />
                  <line x1="-16" y1="6" x2="16" y2="-6" stroke="#CBD5E1" strokeWidth="2.5" />
                </g>
                <circle cx="0" cy="0" r="9" fill="#94A3B8" opacity="0.65" />
                <circle cx="0" cy="0" r="5" fill="#EA580C" stroke="#FFFFFF" strokeWidth="1.5" />
              </g>

              {/* Swingarm, Twin Shock & Chrome Muffler */}
              <path d="M50 124 L94 114 L98 94" stroke="#64748B" strokeWidth="5.5" strokeLinecap="round" />
              <line x1="60" y1="92" x2="54" y2="120" stroke="#F59E0B" strokeWidth="4" strokeLinecap="round" />
              <path d="M24 126 L88 126 L98 114" stroke="#CBD5E1" strokeWidth="7" strokeLinecap="round" />
              <rect x="20" y="121" width="22" height="9" rx="4" fill="#475569" />

              {/* Engine Block */}
              <rect x="78" y="96" width="44" height="27" rx="7" fill="#1E293B" stroke="#475569" strokeWidth="2" />
              <circle cx="96" cy="112" r="7" fill="#334155" stroke="#F59E0B" strokeWidth="1.5" />

              {/* Rear Tail Fairing & Blinking Taillight */}
              <path d="M26 88 L56 80 L76 92 L48 100 Z" fill="#0F172A" />
              <rect x="23" y="88" width="8" height="7" rx="2" fill="#EF4444" className="animate-blink-signal" />

              {/* Sculpted Fuel Tank & Sunset Orange Fairing */}
              <path
                d="M78 90 L98 68 C114 64 134 68 144 82 L128 100 L82 98 Z"
                fill="url(#bikeTankGrad)"
              />
              <path d="M98 76 L132 78 L125 87 L94 85 Z" fill="#FFFBEB" opacity="0.92" />

              {/* Two-Up Seat */}
              <path d="M40 84 Q66 75 94 84 L88 94 L38 92 Z" fill="#0F172A" />

              {/* Front Telescopic Fork, Mudguard & Handlebar */}
              <path d="M138 66 L178 124" stroke="#E2E8F0" strokeWidth="6" strokeLinecap="round" />
              <path d="M156 96 Q178 88 196 102" fill="none" stroke="#EA580C" strokeWidth="5" strokeLinecap="round" />
              <path d="M130 56 L142 70" stroke="#F8FAFC" strokeWidth="5" strokeLinecap="round" />

              {/* Headlight & Pulsing Beam */}
              {isDriving && (
                <polygon
                  points="158,72 288,45 288,104"
                  fill="url(#headlightCone)"
                  className="animate-headlight-pulse"
                />
              )}
              <ellipse cx="154" cy="72" rx="7" ry="9" fill="#FEF08A" stroke="#EA580C" strokeWidth="2" />
              <circle cx="148" cy="62" r="3.5" fill="#FACC15" className="animate-blink-signal" />

              {/* Rider */}
              <path
                d="M74 84 L96 104 L92 124"
                stroke="#0F172A"
                strokeWidth="11.5"
                strokeLinecap="round"
                strokeLinejoin="round"
              />
              <path d="M88 124 H102" stroke="#EA580C" strokeWidth="6" strokeLinecap="round" />

              {/* Rider Navy Jacket + Orange Safety Vest */}
              <path
                d="M62 82 C62 52 82 38 102 44 L108 82 Z"
                fill="#1E293B"
                stroke="#F59E0B"
                strokeWidth="2"
              />
              <path d="M76 50 L96 50 L98 78 L74 78 Z" fill="#F97316" />
              <path d="M92 52 L130 60" stroke="#1E293B" strokeWidth="9" strokeLinecap="round" />

              {/* Helmet with Orange Stripe & Visor */}
              <circle cx="92" cy="27" r="16.5" fill="#FFFFFF" stroke="#EA580C" strokeWidth="2" />
              <path d="M77 21 C84 11 102 11 107 23 L92 25 Z" fill="#EA580C" />
              <path d="M96 23 H109 C109 31 104 36 95 35 Z" fill="#0F172A" />
            </g>
          </g>

          {/* Top Left Status Pill inside Canvas */}
          <g transform="translate(18, 18)">
            <rect
              width="216"
              height="44"
              rx="12"
              fill="#0F172A"
              fillOpacity="0.9"
              stroke="#38BDF8"
              strokeWidth="1.5"
            />
            <circle cx="20" cy="22" r="6" fill="#F59E0B" className="animate-blink-signal" />
            <text x="34" y="19" fill="#FFFFFF" fontSize="10.5" fontWeight="800" fontFamily="Outfit, sans-serif">
              {isDriving ? 'CRUISING • PADERU GHAT' : 'ON STAND • PADERU HUB'}
            </text>
            <text x="34" y="33" fill="#BAE6FD" fontSize="9.5" fontFamily="Plus Jakarta Sans, sans-serif">
              {isDriving ? 'Speed 32 km/h • Verified Rider' : 'Kickstand Engaged • Ready'}
            </text>
          </g>
        </svg>

        {/* Bottom Info Strip */}
        <div className="mt-3.5 grid grid-cols-3 gap-2.5 text-center">
          <div className="bg-white/10 backdrop-blur-sm rounded-xl py-2.5 px-2 border border-[#38BDF8]/25">
            <p className="text-[11px] uppercase tracking-wider text-[#7DD3FC] font-semibold">
              Local Coverage
            </p>
            <p className="text-sm sm:text-base font-bold text-white mt-0.5">
              12+ Villages
            </p>
          </div>
          <div className="bg-white/10 backdrop-blur-sm rounded-xl py-2.5 px-2 border border-[#38BDF8]/25">
            <p className="text-[11px] uppercase tracking-wider text-[#7DD3FC] font-semibold">
              Bike Taxi Starts
            </p>
            <p className="text-sm sm:text-base font-bold text-white mt-0.5">
              ₹15 Base Fare
            </p>
          </div>
          <div className="bg-white/10 backdrop-blur-sm rounded-xl py-2.5 px-2 border border-[#38BDF8]/25">
            <p className="text-[11px] uppercase tracking-wider text-[#7DD3FC] font-semibold flex items-center justify-center gap-1">
              <Bike className="w-3.5 h-3.5" />
              Status
            </p>
            <p className="text-sm sm:text-base font-bold text-[#FBBF24] mt-0.5 flex items-center justify-center gap-1">
              <Sparkles className="w-3.5 h-3.5" />
              {isDriving ? t.hero.driveBtn : t.hero.standBtn}
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}
