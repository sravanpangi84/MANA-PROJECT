import React, { useState } from 'react';
import { Bike, Camera, MoonStar, Sparkles } from 'lucide-react';
import paderuRideBg from '../assets/paderu-ride-bg.jpg';
import starryRideBg from '../assets/starry-ride-bg.jpg';

/**
 * Animated MANA RIDE showcase with Starry Mountain Night Ride and Forest POV modes.
 */
export function PaderuHeroIllustration() {
  const [bikeMode, setBikeMode] = useState('starry'); // 'starry' | 'pov'
  const isStarry = bikeMode === 'starry';

  return (
    <div className="relative w-full max-w-xl mx-auto">
      {/* Soft sky-amber ambient aura */}
      <div className="absolute -inset-4 bg-gradient-to-tr from-[#F97316]/25 via-[#38BDF8]/30 to-[#0284C7]/20 rounded-[2.5rem] blur-2xl pointer-events-none animate-pulse-soft" />

      <div className="relative rounded-[2rem] overflow-hidden bg-gradient-to-b from-[#0F172A] via-[#1E293B] to-[#0B1324] border-2 border-[#38BDF8]/40 shadow-2xl p-4 sm:p-5">
        {/* Top Interactive Control Bar: Night vs POV */}
        <div className="flex flex-wrap items-center justify-between gap-2 mb-3">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-white/10 border border-[#F59E0B]/50 text-xs font-bold text-[#FDE68A]">
            <span className="relative flex h-2.5 w-2.5">
              <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-[#F59E0B] opacity-80" />
              <span className="relative inline-flex rounded-full h-2.5 w-2.5 bg-[#F59E0B]" />
            </span>
            <span>{isStarry ? 'STARRY MOUNTAIN RIDE' : 'LIVE POV RIDE • PADERU'}</span>
          </div>

          {/* Night / POV Toggle */}
          <div className="inline-flex items-center bg-[#020617] p-1 rounded-xl border border-[#38BDF8]/30 gap-1">
            <button
              type="button"
              onClick={() => setBikeMode('starry')}
              className={`px-2.5 py-1 rounded-lg text-[11px] font-bold inline-flex items-center gap-1 transition cursor-pointer ${
                isStarry
                  ? 'bg-[#0284C7] text-white shadow-sm'
                  : 'text-sky-100 hover:bg-white/10'
              }`}
            >
              <MoonStar className="w-3.5 h-3.5" />
              Night
            </button>
            <button
              type="button"
              onClick={() => setBikeMode('pov')}
              className={`px-2.5 py-1 rounded-lg text-[11px] font-bold inline-flex items-center gap-1 transition cursor-pointer ${
                !isStarry
                  ? 'bg-[#EA580C] text-white shadow-sm'
                  : 'text-sky-100 hover:bg-white/10'
              }`}
            >
              <Camera className="w-3.5 h-3.5" />
              POV
            </button>
          </div>
        </div>

        {/* Animated Ride Photo Frame */}
        <div className="relative rounded-2xl overflow-hidden border border-white/20 h-[270px] sm:h-[325px] bg-[#020617]">
          <img
            src={isStarry ? starryRideBg : paderuRideBg}
            alt={
              isStarry
                ? 'Starry mountain night motorcycle ride'
                : 'Live Paderu forest road motorcycle ride POV'
            }
            className={`w-full h-full object-cover ${
              isStarry ? 'object-[center_62%]' : 'object-center'
            } animate-ride-cruise`}
          />
          <div className="absolute inset-0 bg-gradient-to-t from-[#050B18]/85 via-transparent to-[#020617]/30" />

          {/* Twinkling Stars in Night Mode */}
          {isStarry && (
            <>
              <span className="absolute top-6 left-[22%] w-1.5 h-1.5 rounded-full bg-white animate-twinkle" />
              <span className="absolute top-12 left-[52%] w-2 h-2 rounded-full bg-sky-200 animate-twinkle" style={{ animationDelay: '0.5s' }} />
              <span className="absolute top-8 right-[24%] w-1.5 h-1.5 rounded-full bg-amber-200 animate-twinkle" style={{ animationDelay: '1.1s' }} />
              <span className="absolute top-16 right-[14%] w-1.5 h-1.5 rounded-full bg-white animate-twinkle" style={{ animationDelay: '0.8s' }} />
            </>
          )}

          {/* Animated Motion Speed Lines on Road Edges */}
          <div className="absolute bottom-14 left-4 w-16 h-0.5 bg-amber-400/80 rounded-full animate-speed-streak" />
          <div
            className="absolute bottom-20 right-4 w-20 h-0.5 bg-sky-300/80 rounded-full animate-speed-streak"
            style={{ animationDelay: '0.45s' }}
          />

          {/* Top HUD */}
          <div className="absolute top-3 left-3 bg-[#0F172A]/85 backdrop-blur-sm border border-sky-400/40 rounded-xl px-3 py-1.5 flex items-center gap-2 text-xs text-white">
            <span className="w-2 h-2 rounded-full bg-amber-400 animate-blink-signal" />
            <span className="font-bold">
              {isStarry ? 'VANJANGI • NIGHT RIDE' : 'PADERU GHAT CORRIDOR'}
            </span>
          </div>

          {/* Bottom Telemetry Strip */}
          <div className="absolute bottom-3 inset-x-3 bg-[#0F172A]/85 backdrop-blur-md border border-white/15 rounded-xl px-3.5 py-2 flex items-center justify-between text-xs text-white">
            <div>
              <p className="text-[10px] uppercase text-sky-300 font-bold">Active Route</p>
              <p className="font-bold">
                {isStarry
                  ? 'Paderu Town → Vanjangi Peaks'
                  : 'Paderu Town → Vanjangi Forest Road'}
              </p>
            </div>
            <div className="text-right">
              <p className="text-[10px] uppercase text-amber-300 font-bold">Cruising</p>
              <p className="font-extrabold text-amber-400">34 km/h</p>
            </div>
          </div>
        </div>

        {/* Bottom Info Strip */}
        <div className="mt-3.5 grid grid-cols-3 gap-2.5 text-center">
          <div className="bg-white/10 backdrop-blur-sm rounded-xl py-2.5 px-2 border border-[#38BDF8]/25">
            <p className="text-[11px] uppercase tracking-wider text-[#7DD3FC] font-semibold">
              Local Coverage
            </p>
            <p className="text-sm sm:text-base font-bold text-white mt-0.5">
              18+ Villages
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
              {isStarry ? 'Night Ride' : 'Ride POV'}
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}
