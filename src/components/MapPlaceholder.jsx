import React from 'react';
import { Clock, Compass, Info, MapPin, Navigation, ShieldCheck, Users } from 'lucide-react';
import { useApp } from '../context/AppContext';

/**
 * Google Maps Integration Placeholder for Paderu & Admin-Approved Villages.
 * Styled in Ocean Blue, Midnight Slate, and Sunset Amber (no green background).
 */
export function MapPlaceholder({
  pickupVillageId,
  dropVillageId,
  distanceKm,
  durationMin,
  onSelectVillage,
  compact = false,
  statusLabel = 'Route Preview (Google Maps Placeholder)',
}) {
  const { villages, drivers } = useApp();
  const activeVillages = villages.filter((v) => v.active);
  const pickup = villages.find((v) => v.id === pickupVillageId) || activeVillages[0];
  const drop = villages.find((v) => v.id === dropVillageId) || activeVillages[1];

  const availableDriversCount = drivers.filter(
    (d) => d.approvalStatus === 'Approved' && d.isOnline
  ).length;

  const midX = pickup && drop ? (pickup.x + drop.x) / 2 : 50;
  const midY = pickup && drop ? Math.min(pickup.y, drop.y) - 8 : 40;

  return (
    <div className="bg-white rounded-3xl border border-sky-200 shadow-sm overflow-hidden">
      {/* Top Map Header Bar */}
      <div className="bg-[#0F172A] text-white px-4 py-3 flex flex-wrap items-center justify-between gap-2">
        <div className="flex items-center gap-2">
          <Compass className="w-4 h-4 text-[#F59E0B]" />
          <span className="text-xs sm:text-sm font-semibold">{statusLabel}</span>
        </div>
        <div className="flex items-center gap-2 text-[11px] bg-white/10 px-2.5 py-1 rounded-full border border-white/15">
          <ShieldCheck className="w-3.5 h-3.5 text-[#38BDF8]" />
          <span>Restricted: Paderu &amp; Approved Villages</span>
        </div>
      </div>

      {/* Schematic Paderu Valley Map Canvas */}
      <div className={`relative bg-[#EFF6FF] ${compact ? 'h-60' : 'h-72 sm:h-88'} w-full overflow-hidden`}>
        <svg
          viewBox="0 0 100 100"
          preserveAspectRatio="xMidYMid slice"
          className="w-full h-full"
          role="img"
          aria-label="Paderu service area boundary and route map placeholder"
        >
          <defs>
            <pattern id="mapGrid" width="8" height="8" patternUnits="userSpaceOnUse">
              <path
                d="M 8 0 L 0 0 0 8"
                fill="none"
                stroke="#DBEAFE"
                strokeWidth="0.25"
              />
            </pattern>
            <radialGradient id="serviceGlow" cx="50%" cy="50%" r="48%">
              <stop offset="0%" stopColor="#38BDF8" stopOpacity="0.18" />
              <stop offset="80%" stopColor="#0284C7" stopOpacity="0.08" />
              <stop offset="100%" stopColor="#0284C7" stopOpacity="0" />
            </radialGradient>
          </defs>

          <rect width="100" height="100" fill="url(#mapGrid)" />

          {/* Topographic Hill Contours */}
          <path
            d="M 8 78 Q 28 55 48 64 T 90 42"
            fill="none"
            stroke="#BFDBFE"
            strokeWidth="0.6"
          />
          <path
            d="M 5 35 Q 35 18 60 28 T 95 16"
            fill="none"
            stroke="#BFDBFE"
            strokeWidth="0.6"
          />

          {/* Paderu Service Area Boundary */}
          <circle cx="48" cy="50" r="41" fill="url(#serviceGlow)" />
          <ellipse
            cx="48"
            cy="50"
            rx="41"
            ry="38"
            fill="none"
            stroke="#0284C7"
            strokeWidth="0.7"
            strokeDasharray="2.2 1.6"
          />

          <text
            x="48"
            y="92"
            textAnchor="middle"
            fontSize="2.6"
            fontWeight="700"
            fill="#0369A1"
            opacity="0.85"
          >
            PADERU SERVICE AREA BOUNDARY (25 KM)
          </text>

          {/* Ghat Road Lines connecting town hub */}
          {activeVillages.map((v) =>
            v.id !== 'v-paderu-town' ? (
              <line
                key={`road-${v.id}`}
                x1="50"
                y1="52"
                x2={v.x}
                y2={v.y}
                stroke="#CBD5E1"
                strokeWidth="0.55"
              />
            ) : null
          )}

          {/* Active Route Polyline */}
          {pickup && drop && (
            <>
              <path
                d={`M ${pickup.x} ${pickup.y} Q ${midX} ${midY} ${drop.x} ${drop.y}`}
                fill="none"
                stroke="#0F172A"
                strokeWidth="1.6"
                strokeLinecap="round"
              />
              <path
                d={`M ${pickup.x} ${pickup.y} Q ${midX} ${midY} ${drop.x} ${drop.y}`}
                fill="none"
                stroke="#F97316"
                strokeWidth="0.95"
                strokeDasharray="2.5 2"
                className="animate-dash-flow"
                strokeLinecap="round"
              />
            </>
          )}

          {/* Approved Village Nodes */}
          {activeVillages.map((v) => {
            const isPickup = pickup && v.id === pickup.id;
            const isDrop = drop && v.id === drop.id;
            return (
              <g
                key={v.id}
                onClick={() => onSelectVillage && onSelectVillage(v)}
                className={onSelectVillage ? 'cursor-pointer' : ''}
              >
                {isPickup && (
                  <circle cx={v.x} cy={v.y} r="4.2" fill="#F97316" opacity="0.32" />
                )}
                {isDrop && (
                  <circle cx={v.x} cy={v.y} r="4.2" fill="#0284C7" opacity="0.28" />
                )}
                <circle
                  cx={v.x}
                  cy={v.y}
                  r={isPickup || isDrop ? 2.4 : 1.35}
                  fill={isPickup ? '#EA580C' : isDrop ? '#0F172A' : '#FFFFFF'}
                  stroke={isPickup || isDrop ? '#FFFFFF' : '#0284C7'}
                  strokeWidth="0.65"
                />
                <text
                  x={v.x}
                  y={v.y - (isPickup || isDrop ? 3.5 : 2.3)}
                  textAnchor="middle"
                  fontSize={isPickup || isDrop ? '2.8' : '2.1'}
                  fontWeight={isPickup || isDrop ? '700' : '600'}
                  fill={isPickup || isDrop ? '#0F172A' : '#334155'}
                >
                  {v.name.replace(' (Bus Stand)', '').replace(' & Tribal Museum', '')}
                </text>
              </g>
            );
          })}
        </svg>

        {/* Legend Overlay */}
        <div className="absolute top-3 left-3 bg-white/95 backdrop-blur-sm rounded-xl px-3 py-2 border border-sky-200 shadow-sm text-[11px] space-y-1">
          <div className="flex items-center gap-1.5 font-semibold text-[#EA580C]">
            <span className="w-2.5 h-2.5 rounded-full bg-[#EA580C] inline-block" />
            <span>Pickup: {pickup?.name}</span>
          </div>
          <div className="flex items-center gap-1.5 font-semibold text-[#0F172A]">
            <span className="w-2.5 h-2.5 rounded-full bg-[#0F172A] inline-block" />
            <span>Drop: {drop?.name}</span>
          </div>
        </div>

        {/* Google Maps Integration Notice */}
        <div className="absolute bottom-3 right-3 bg-[#0F172A]/90 text-white rounded-xl px-3 py-1.5 text-[11px] flex items-center gap-1.5 shadow">
          <Info className="w-3.5 h-3.5 text-[#38BDF8] shrink-0" />
          <span>Google Maps SDK Placeholder • No simulated live GPS pins</span>
        </div>
      </div>

      {/* Bottom Metrics Strip */}
      <div className="grid grid-cols-3 divide-x divide-sky-100 bg-[#F8FAFC] text-center py-3 px-2">
        <div className="px-2">
          <div className="flex items-center justify-center gap-1 text-xs text-[#475569]">
            <Navigation className="w-3.5 h-3.5 text-[#0284C7]" />
            <span>Distance</span>
          </div>
          <p className="text-sm sm:text-base font-bold text-[#0F172A] mt-0.5">
            {distanceKm ?? '--'} km
          </p>
        </div>
        <div className="px-2">
          <div className="flex items-center justify-center gap-1 text-xs text-[#475569]">
            <Clock className="w-3.5 h-3.5 text-[#0284C7]" />
            <span>Est. Duration</span>
          </div>
          <p className="text-sm sm:text-base font-bold text-[#0F172A] mt-0.5">
            {durationMin ?? '--'} mins
          </p>
        </div>
        <div className="px-2">
          <div className="flex items-center justify-center gap-1 text-xs text-[#475569]">
            <Users className="w-3.5 h-3.5 text-[#0284C7]" />
            <span>Online Riders</span>
          </div>
          <p className="text-sm sm:text-base font-bold text-[#0F172A] mt-0.5">
            {availableDriversCount} Available
          </p>
        </div>
      </div>

      {onSelectVillage && (
        <div className="px-4 py-2 bg-sky-50 border-t border-sky-200 text-[11px] text-[#0F172A] flex items-center gap-1.5">
          <MapPin className="w-3.5 h-3.5 text-[#EA580C] shrink-0" />
          <span>Tip: Click any approved village dot on the map to set your drop destination.</span>
        </div>
      )}
    </div>
  );
}
