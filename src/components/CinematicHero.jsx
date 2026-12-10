import React, { useEffect, useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import {
  ArrowLeft,
  ArrowRight,
  Bike,
  MapPin,
  Mountain,
  Navigation,
  Sparkles,
  UserCheck,
} from 'lucide-react';
import { calculateRouteMetrics, useApp } from '../context/AppContext';
import starryRideBg from '../assets/starry-ride-bg.jpg';
import paderuRideBg from '../assets/paderu-ride-bg.jpg';
import riderLogo from '../assets/mana-ride-logo.jpg';

const SLIDES = [
  {
    id: '01',
    code: 'Nº 01',
    tag: 'THE STARRY GHAT',
    titleLine1: 'STARRY NIGHT',
    titleItalic: 'Ride.',
    subtitle: 'A quiet moonlit ride from Paderu Town to Vanjangi peaks.',
    ctaLabel: 'BOOK THIS RIDE',
    routeFromId: 'v-paderu-town',
    routeToId: 'v-vanjangi',
    routeSpec: 'Paderu Bus Stand • Vanjangi Hills • 7.5 km',
    idealFor: 'Early sunrise seekers & evening ghat commuters',
    quote: '"Same moon. Smooth ride home."',
    fareText: '₹68',
    bgImg: starryRideBg,
    isLight: false,
    bgClass: 'bg-gradient-to-br from-[#050B18] via-[#0F172A] to-[#1E3A8A] text-white',
    scrimClass: 'bg-gradient-to-r from-[#050B18]/88 via-[#0F172A]/62 to-[#050B18]/78',
    accentText: 'text-sky-300',
    ribbonColor: '#93C5FD',
    particleColors: ['#93C5FD', '#E0F2FE', '#FBBF24', '#60A5FA'],
  },
  {
    id: '02',
    code: 'Nº 02',
    tag: 'THE FOREST DAWN',
    titleLine1: 'GRATITUDE IN',
    titleItalic: 'Motion.',
    subtitle: 'Sun-dappled silver oak curves to Modapalli & Minumuluru.',
    ctaLabel: 'RIDE FOREST ROUTE',
    routeFromId: 'v-paderu-town',
    routeToId: 'v-modapalli',
    routeSpec: 'Paderu Town • Modapalli Coffee Belt • 5.6 km',
    idealFor: 'Daily village errands, market bags & morning rides',
    quote: '"From Paderu Town to your village, right on time."',
    fareText: '₹52',
    bgImg: paderuRideBg,
    isLight: false,
    bgClass: 'bg-gradient-to-br from-[#1C1917] via-[#292524] to-[#78350F] text-white',
    scrimClass: 'bg-gradient-to-r from-[#0F172A]/85 via-[#1C1917]/58 to-[#78350F]/65',
    accentText: 'text-amber-300',
    ribbonColor: '#FBBF24',
    particleColors: ['#F97316', '#FBBF24', '#FDE68A', '#EA580C'],
  },
  {
    id: '03',
    code: 'Nº 03',
    tag: 'THE VILLAGE CONNECT',
    titleLine1: 'TO ALL YOUR',
    titleItalic: 'Villages.',
    subtitle: 'Clean local connectivity across Sundruputtu, Lochaliputtu & PMRS.',
    ctaLabel: 'EXPLORE VILLAGES',
    routeFromId: 'v-paderu-town',
    routeToId: 'v-pmrs',
    routeSpec: 'Sundruputtu • Patha Paderu • PMRS • Nakkalaputtu',
    idealFor: 'Students, health workers & everyday town trips',
    quote: '"Mana Ooru – Mana Ride – Mana Journey."',
    fareText: '₹35',
    bgImg: starryRideBg,
    isLight: true,
    bgClass: 'bg-gradient-to-br from-[#E0F2FE] via-[#F1F5F9] to-[#DBEAFE] text-[#0F172A]',
    scrimClass: 'bg-gradient-to-r from-[#F8FAFC]/88 via-[#E0F2FE]/80 to-[#F1F5F9]/88',
    accentText: 'text-[#EA580C]',
    ribbonColor: '#0284C7',
    particleColors: ['#0284C7', '#F97316', '#94A3B8', '#38BDF8'],
  },
  {
    id: '04',
    code: 'Nº 04',
    tag: 'THE ROUND TRIP',
    titleLine1: 'ANOTHER RIDE,',
    titleItalic: 'More You.',
    subtitle: 'Save 12% on Round Trips & 30% on Shared Village Rides.',
    ctaLabel: 'BOOK ROUND TRIP',
    routeFromId: 'v-paderu-town',
    routeToId: 'v-hukumpeta',
    routeSpec: 'Paderu Hub • Hukumpeta • Kumarputtu • Bakkalapanuku',
    idealFor: 'Weekly shandies, hospital visits & return journeys',
    quote: '"Book both ways once, travel worry-free."',
    fareText: '₹96',
    bgImg: starryRideBg,
    isLight: false,
    bgClass: 'bg-gradient-to-br from-[#1E1B4B] via-[#312E81] to-[#4C1D95] text-white',
    scrimClass: 'bg-gradient-to-r from-[#1E1B4B]/88 via-[#312E81]/62 to-[#4C1D95]/72',
    accentText: 'text-rose-300',
    ribbonColor: '#F472B6',
    particleColors: ['#F472B6', '#FBBF24', '#C084FC', '#FDA4AF'],
  },
];

// Deterministic swirling burst particles triggered on slide change
const BURST_PARTICLES = Array.from({ length: 24 }).map((_, i) => {
  const angle = (i / 24) * Math.PI * 2;
  const distStart = 30 + (i % 4) * 35;
  const distEnd = 190 + (i % 5) * 55;
  return {
    id: i,
    sx: `${Math.round(Math.cos(angle + 1.8) * distStart - 80)}px`,
    sy: `${Math.round(Math.sin(angle + 1.8) * distStart + 50)}px`,
    ex: `${Math.round(Math.cos(angle) * distEnd)}px`,
    ey: `${Math.round(Math.sin(angle) * distEnd)}px`,
    rot: `${160 + (i % 6) * 45}deg`,
    size: 10 + (i % 4) * 6,
    delay: `${(i % 6) * 45}ms`,
    isLeaf: i % 2 === 0,
  };
});

export function CinematicHero() {
  const {
    villages,
    fareConfig,
    bookingDraft,
    updateBookingDraft,
    t,
  } = useApp();
  const navigate = useNavigate();

  const [slideIndex, setSlideIndex] = useState(0);
  const [burstKey, setBurstKey] = useState(1);
  const slide = SLIDES[slideIndex];

  useEffect(() => {
    const timer = setInterval(() => {
      setSlideIndex((prev) => (prev + 1) % SLIDES.length);
      setBurstKey((k) => k + 1);
    }, 6500);
    return () => clearInterval(timer);
  }, []);

  const goToSlide = (idx) => {
    setSlideIndex((idx + SLIDES.length) % SLIDES.length);
    setBurstKey((k) => k + 1);
  };

  const activeVillages = villages.filter((v) => v.active);

  const heroMetrics = calculateRouteMetrics(
    bookingDraft.pickupVillageId,
    bookingDraft.dropVillageId,
    villages,
    fareConfig,
    {
      rideType: bookingDraft.rideType,
      tripMode: bookingDraft.tripMode,
      isShared: bookingDraft.isShared,
    }
  );

  const handleBookFeaturedSlide = () => {
    const fromV = villages.find((v) => v.id === slide.routeFromId);
    const toV = villages.find((v) => v.id === slide.routeToId);
    updateBookingDraft({
      pickupVillageId: slide.routeFromId,
      pickupLocation: fromV?.landmarks?.[0] || fromV?.name || 'Paderu Bus Stand',
      dropVillageId: slide.routeToId,
      dropLocation: toV?.landmarks?.[0] || toV?.name || 'Vanjangi Hills',
    });
    navigate('/book');
  };

  return (
    <section className={`relative overflow-hidden transition-colors duration-700 ${slide.bgClass}`}>
      {/* Full-bleed Atmospheric Slide Backdrop */}
      <div className="absolute inset-0 pointer-events-none overflow-hidden">
        <img
          key={`bg-${slide.id}`}
          src={slide.bgImg}
          alt=""
          aria-hidden="true"
          className={`w-full h-full object-cover object-center animate-ride-cruise transition-opacity duration-700 ${
            slide.isLight ? 'opacity-20' : 'opacity-65'
          }`}
        />
        <div className={`absolute inset-0 ${slide.scrimClass}`} />

        {/* Ambient Floating Petals / Sparks */}
        {[
          { top: '14%', left: '16%', delay: '0s', size: 10 },
          { top: '26%', left: '72%', delay: '1.2s', size: 12 },
          { top: '62%', left: '24%', delay: '0.6s', size: 9 },
          { top: '42%', left: '84%', delay: '1.8s', size: 11 },
          { top: '76%', left: '62%', delay: '0.9s', size: 8 },
        ].map((p, idx) => (
          <span
            key={idx}
            className="absolute rounded-full animate-ambient-drift"
            style={{
              top: p.top,
              left: p.left,
              width: p.size,
              height: p.size * 0.65,
              backgroundColor: slide.particleColors[idx % slide.particleColors.length],
              animationDelay: p.delay,
              borderRadius: '60% 40% 70% 30%',
              filter: 'blur(0.4px)',
            }}
          />
        ))}
      </div>

      {/* Main Editorial Hero Content */}
      <div className="relative w-full max-w-[1600px] mx-auto px-4 sm:px-6 xl:px-10 pt-8 pb-10 lg:pt-12 lg:pb-14">
        {/* Top Tag + Slide Counter */}
        <div className="flex flex-wrap items-center justify-between gap-3 mb-6">
          <div
            className={`inline-flex items-center gap-2.5 px-4 py-1.5 rounded-full backdrop-blur-md text-xs font-bold tracking-wide border ${
              slide.isLight
                ? 'bg-[#0F172A] border-slate-700 text-amber-300'
                : 'bg-white/10 border-white/25 text-amber-300'
            }`}
          >
            <span className="relative flex h-2.5 w-2.5">
              <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-amber-400 opacity-75" />
              <span className="relative inline-flex rounded-full h-2.5 w-2.5 bg-amber-400" />
            </span>
            <Mountain className="w-3.5 h-3.5" />
            <span>{t.brandTagline}</span>
          </div>

          {/* Slide Navigation Dots (01 02 03 04) */}
          <div className="inline-flex items-center gap-1.5 bg-black/25 backdrop-blur-md p-1 rounded-full border border-white/15">
            <button
              type="button"
              onClick={() => goToSlide(slideIndex - 1)}
              aria-label="Previous slide"
              className="p-1.5 rounded-full text-white/85 hover:bg-white/15 cursor-pointer"
            >
              <ArrowLeft className="w-3.5 h-3.5" />
            </button>
            {SLIDES.map((s, idx) => (
              <button
                key={s.id}
                type="button"
                onClick={() => goToSlide(idx)}
                className={`px-2.5 py-1 rounded-full text-[11px] font-bold transition cursor-pointer ${
                  idx === slideIndex
                    ? 'bg-[#EA580C] text-white shadow'
                    : 'text-white/80 hover:bg-white/15'
                }`}
              >
                {s.id}
              </button>
            ))}
            <button
              type="button"
              onClick={() => goToSlide(slideIndex + 1)}
              aria-label="Next slide"
              className="p-1.5 rounded-full text-white/85 hover:bg-white/15 cursor-pointer"
            >
              <ArrowRight className="w-3.5 h-3.5" />
            </button>
          </div>
        </div>

        {/* 3-Column Editorial Layout Inspired by Reference Video */}
        <div
          key={`slide-${slide.id}-${burstKey}`}
          className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center animate-hero-reveal"
        >
          {/* Left Editorial Column */}
          <div className="lg:col-span-4 space-y-5">
            <p className={`text-xs font-bold tracking-[0.2em] uppercase ${slide.accentText}`}>
              {slide.code} — {slide.tag}
            </p>

            <div>
              <h1 className="font-editorial text-5xl sm:text-6xl font-bold leading-[0.95] tracking-tight">
                {slide.titleLine1}
                <span className={`block italic font-semibold mt-1 ${slide.accentText}`}>
                  {slide.titleItalic}
                </span>
              </h1>
              <p
                className={`mt-4 text-sm sm:text-base leading-relaxed max-w-sm ${
                  slide.isLight ? 'text-slate-700' : 'text-slate-200'
                }`}
              >
                {slide.subtitle}
              </p>
            </div>

            <div className="pt-1 flex items-center gap-4">
              <button
                type="button"
                onClick={handleBookFeaturedSlide}
                className={`inline-flex items-center gap-2.5 px-5 py-2.5 rounded-full text-xs font-extrabold tracking-widest uppercase transition cursor-pointer ${
                  slide.isLight
                    ? 'bg-[#0F172A] text-white hover:bg-[#EA580C]'
                    : 'bg-white text-[#0F172A] hover:bg-amber-300'
                }`}
              >
                {slide.ctaLabel}
                <ArrowRight className="w-4 h-4" />
              </button>
              <span className="font-editorial italic text-2xl font-bold">
                {slide.fareText}
              </span>
            </div>
          </div>

          {/* Centerpiece: Floating Ride Visual + Swirling Particles + Sweeping Ribbon */}
          <div className="lg:col-span-4 relative flex items-center justify-center py-4">
            {/* Swirling Transition Burst Particles */}
            <div className="absolute inset-0 flex items-center justify-center pointer-events-none z-20">
              {BURST_PARTICLES.map((p) => (
                <span
                  key={`${burstKey}-${p.id}`}
                  className="absolute animate-petal-swirl"
                  style={{
                    '--sx': p.sx,
                    '--sy': p.sy,
                    '--ex': p.ex,
                    '--ey': p.ey,
                    '--rot': p.rot,
                    width: p.size,
                    height: p.isLeaf ? p.size * 0.55 : p.size,
                    backgroundColor: slide.particleColors[p.id % slide.particleColors.length],
                    borderRadius: p.isLeaf ? '80% 10% 80% 10%' : '9999px',
                    animationDelay: p.delay,
                    boxShadow: '0 4px 12px rgba(0,0,0,0.2)',
                  }}
                />
              ))}
            </div>

            {/* Sweeping Curved Ribbon SVG around Centerpiece */}
            <svg
              viewBox="0 0 360 320"
              fill="none"
              className="absolute inset-0 w-full h-full pointer-events-none z-20"
              aria-hidden="true"
            >
              <path
                d="M15 190 C70 250, 270 265, 340 120 C355 85, 290 45, 225 78"
                stroke={slide.ribbonColor}
                strokeWidth="5"
                strokeLinecap="round"
                className="animate-ribbon-swoosh"
              />
              <path
                d="M25 130 C95 65, 250 75, 330 185"
                stroke={slide.ribbonColor}
                strokeWidth="2"
                strokeOpacity="0.55"
                strokeLinecap="round"
                className="animate-ribbon-swoosh"
              />
            </svg>

            {/* Floating Framed Centerpiece */}
            <div className="relative z-10 w-64 h-64 sm:w-76 sm:h-76 rounded-full p-2 bg-white/15 backdrop-blur-md border border-white/40 shadow-2xl animate-float-slow">
              <div className="w-full h-full rounded-full overflow-hidden border-2 border-white/60 relative">
                <img
                  src={slide.isLight ? riderLogo : slide.bgImg}
                  alt={slide.tag}
                  className={`w-full h-full object-cover ${
                    slide.isLight ? 'object-center scale-105' : 'object-[center_62%] animate-ride-cruise'
                  }`}
                />
                <div className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-[#0F172A]/85 via-[#0F172A]/30 to-transparent p-4 text-center">
                  <span className="text-[10px] uppercase tracking-[0.2em] text-amber-300 font-bold">
                    PADERU • ASR DIST
                  </span>
                </div>
              </div>
            </div>
          </div>

          {/* Right Editorial Metadata Column */}
          <div className="lg:col-span-4 space-y-5">
            <div
              className={`border-t pt-3 ${
                slide.isLight ? 'border-slate-300' : 'border-white/25'
              }`}
            >
              <p className={`text-[10px] font-bold tracking-[0.2em] uppercase ${slide.accentText}`}>
                IN THIS ROUTE
              </p>
              <p className="text-sm font-medium mt-1 opacity-90">{slide.routeSpec}</p>
            </div>

            <div
              className={`border-t pt-3 ${
                slide.isLight ? 'border-slate-300' : 'border-white/25'
              }`}
            >
              <p className={`text-[10px] font-bold tracking-[0.2em] uppercase ${slide.accentText}`}>
                IDEAL FOR
              </p>
              <p className="text-sm font-medium mt-1 opacity-90">{slide.idealFor}</p>
            </div>

            <div
              className={`border-t pt-3 ${
                slide.isLight ? 'border-slate-300' : 'border-white/25'
              }`}
            >
              <p className={`text-[10px] font-bold tracking-[0.2em] uppercase ${slide.accentText}`}>
                MANA RIDE PROMISE
              </p>
              <p className="font-editorial italic text-lg mt-1 opacity-95">{slide.quote}</p>
            </div>

            {/* Quick Login & Rider Actions */}
            <div className="flex flex-wrap gap-2 pt-1">
              <Link
                to="/driver/register"
                className="px-4 py-2 rounded-xl bg-[#0284C7] hover:bg-[#0369A1] text-white font-bold text-xs inline-flex items-center gap-1.5 shadow transition"
              >
                <Bike className="w-3.5 h-3.5 text-amber-300" />
                {t.hero.becomeRider}
              </Link>
              <Link
                to="/customer/login"
                className="px-3.5 py-2 rounded-xl bg-[#0F172A]/85 hover:bg-[#0F172A] border border-white/20 text-white font-semibold text-xs inline-flex items-center gap-1.5 transition"
              >
                <UserCheck className="w-3.5 h-3.5 text-amber-400" />
                {t.hero.customerLogin}
              </Link>
              <Link
                to="/driver/login"
                className="px-3.5 py-2 rounded-xl bg-[#0F172A]/85 hover:bg-[#0F172A] border border-white/20 text-white font-semibold text-xs inline-flex items-center gap-1.5 transition"
              >
                <Bike className="w-3.5 h-3.5 text-sky-400" />
                {t.hero.driverLogin}
              </Link>
            </div>
          </div>
        </div>

        {/* Bottom Mirror-Glass Quick Booking Bar */}
        <div className="mt-8 mirror-card text-[#0F172A] rounded-3xl p-4 sm:p-5">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-3 items-center">
            <div className="lg:col-span-3 flex items-center justify-between lg:block">
              <span className="inline-flex items-center gap-2 text-xs font-extrabold text-[#0F172A]">
                <span className="relative flex h-2 w-2">
                  <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-[#F97316] opacity-75" />
                  <span className="relative inline-flex rounded-full h-2 w-2 bg-[#EA580C]" />
                </span>
                <Sparkles className="w-3.5 h-3.5 text-[#EA580C]" />
                {t.hero.quickEstimate}
              </span>
              <p className="text-xs font-bold text-[#0369A1] mt-0.5">
                {heroMetrics.distanceKm} km • ~{heroMetrics.durationMin} mins
              </p>
            </div>

            <div className="lg:col-span-5 grid grid-cols-1 sm:grid-cols-2 gap-2.5">
              <div className="relative">
                <MapPin className="w-4 h-4 text-[#EA580C] absolute left-3 top-3" />
                <select
                  aria-label="Pickup village"
                  value={bookingDraft.pickupVillageId}
                  onChange={(e) => {
                    const v = activeVillages.find((item) => item.id === e.target.value);
                    updateBookingDraft({
                      pickupVillageId: e.target.value,
                      pickupLocation: v?.landmarks?.[0] || v?.name || '',
                    });
                  }}
                  className="w-full pl-9 pr-3 py-2.5 rounded-xl border border-sky-200 bg-white/80 text-xs font-semibold text-[#0F172A] focus:outline-none focus:ring-2 focus:ring-[#0284C7]"
                >
                  {activeVillages.map((v) => (
                    <option key={v.id} value={v.id}>
                      {t.hero.fromPrefix} {v.name}
                    </option>
                  ))}
                </select>
              </div>

              <div className="relative">
                <Navigation className="w-4 h-4 text-[#0284C7] absolute left-3 top-3" />
                <select
                  aria-label="Drop village"
                  value={bookingDraft.dropVillageId}
                  onChange={(e) => {
                    const v = activeVillages.find((item) => item.id === e.target.value);
                    updateBookingDraft({
                      dropVillageId: e.target.value,
                      dropLocation: v?.landmarks?.[0] || v?.name || '',
                    });
                  }}
                  className="w-full pl-9 pr-3 py-2.5 rounded-xl border border-sky-200 bg-white/80 text-xs font-semibold text-[#0F172A] focus:outline-none focus:ring-2 focus:ring-[#0284C7]"
                >
                  {activeVillages.map((v) => (
                    <option key={v.id} value={v.id}>
                      {t.hero.toPrefix} {v.name}
                    </option>
                  ))}
                </select>
              </div>
            </div>

            <div className="lg:col-span-4 flex flex-wrap items-center justify-between lg:justify-end gap-2.5">
              <div className="flex items-center gap-2 text-xs">
                <span className="px-2.5 py-1.5 rounded-lg bg-white/80 border border-sky-200 font-bold text-[#0F172A]">
                  {t.hero.bikeLabel}: ₹{heroMetrics.bikeFare}
                </span>
                <span className="px-2.5 py-1.5 rounded-lg bg-white/80 border border-sky-200 font-bold text-[#0F172A]">
                  {t.hero.localCarrierLabel}: ₹{heroMetrics.localFare}
                </span>
              </div>
              <Link
                to="/book"
                className="px-5 py-2.5 rounded-xl bg-[#EA580C] hover:bg-[#C2410C] text-white font-extrabold text-xs inline-flex items-center gap-1.5 shadow-md transition"
              >
                {t.hero.bookYourRide}
                <ArrowRight className="w-4 h-4 text-amber-200" />
              </Link>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
