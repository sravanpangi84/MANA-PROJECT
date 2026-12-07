import React from 'react';
import { Link, useNavigate } from 'react-router-dom';
import {
  ArrowRight,
  Bike,
  CalendarClock,
  CheckCircle2,
  Compass,
  MapPin,
  Mountain,
  Repeat,
  ShieldCheck,
  Sparkles,
  Star,
  Users,
  UserCheck,
  PhoneCall,
  Navigation,
  LayoutDashboard,
  Palette,
} from 'lucide-react';
import { PaderuHeroIllustration } from '../components/PaderuIllustrations';
import { calculateRouteMetrics, useApp } from '../context/AppContext';
import { TESTIMONIALS } from '../data/mockData';

export function HomePage() {
  const {
    villages,
    routes,
    fareConfig,
    bookingDraft,
    updateBookingDraft,
    platformSettings,
    loginCustomer,
    loginDriver,
    loginAdmin,
    currentCustomer,
    currentDriver,
    isAdminAuthenticated,
    uiTheme,
    setUiTheme,
    t,
  } = useApp();
  const isDeepHero = uiTheme === 'deep-navy';
  const navigate = useNavigate();

  const activeVillages = villages.filter((v) => v.active);
  const activeRoutes = routes.filter((r) => r.active);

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

  const handleQuickRouteBook = (route) => {
    updateBookingDraft({
      pickupVillageId: route.fromId,
      pickupLocation: route.from,
      dropVillageId: route.toId,
      dropLocation: route.to,
    });
    navigate('/book');
  };

  return (
    <div className="space-y-16 pb-16">
      {/* HERO SECTION */}
      <section
        className={`relative overflow-hidden transition-colors duration-300 ${
          isDeepHero
            ? 'bg-gradient-to-br from-[#020617] via-[#0F172A] to-[#0369A1] text-white'
            : 'bg-gradient-to-br from-[#BAE6FD] via-[#E0F2FE] to-[#FEF3C7] text-[#0F172A]'
        }`}
      >
        {/* Animated Atmospheric Paderu Background */}
        <div className="absolute inset-0 pointer-events-none overflow-hidden">
          <div className="absolute -top-24 -left-24 w-96 h-96 rounded-full bg-[#F97316]/15 blur-3xl animate-pulse-soft" />
          <div className="absolute -bottom-24 right-10 w-[28rem] h-[28rem] rounded-full bg-[#38BDF8]/25 blur-3xl animate-pulse-soft" />

          {/* Twinkling lights */}
          <span className="absolute top-14 left-[18%] w-2 h-2 rounded-full bg-[#F59E0B] animate-twinkle" />
          <span className="absolute top-28 left-[42%] w-2 h-2 rounded-full bg-[#0284C7] animate-twinkle" style={{ animationDelay: '0.8s' }} />
          <span className="absolute top-20 right-[12%] w-2 h-2 rounded-full bg-[#F97316] animate-twinkle" style={{ animationDelay: '1.3s' }} />
          <span className="absolute bottom-28 left-[10%] w-2 h-2 rounded-full bg-[#38BDF8] animate-twinkle" style={{ animationDelay: '0.5s' }} />

          {/* Layered Mountain Silhouettes & Animated Ghat Road */}
          <svg
            viewBox="0 0 1440 520"
            className={`w-full h-full object-cover ${isDeepHero ? 'opacity-35' : 'opacity-45'}`}
            preserveAspectRatio="none"
          >
            <path
              d="M0,375 Q220,235 470,325 T960,275 T1440,335 L1440,520 L0,520 Z"
              fill={isDeepHero ? '#0284C7' : '#7DD3FC'}
            />
            <path
              d="M0,420 Q320,305 680,385 T1440,330 L1440,520 L0,520 Z"
              fill={isDeepHero ? '#1E293B' : '#0284C7'}
              opacity={isDeepHero ? '0.45' : '0.18'}
            />
            <path
              d="M0,462 Q360,370 740,432 T1440,395"
              fill="none"
              stroke={isDeepHero ? '#FBBF24' : '#EA580C'}
              strokeWidth="3.5"
              strokeDasharray="18 16"
              className="animate-road-scroll"
              opacity="0.65"
            />
          </svg>
        </div>

        <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10 lg:py-16">
          {/* UI Presentation Option Bar */}
          <div className="flex flex-wrap items-center justify-between gap-3 mb-7">
            <div
              className={`inline-flex items-center gap-2.5 px-4 py-1.5 rounded-full backdrop-blur-sm text-xs font-bold tracking-wide shadow-sm border ${
                isDeepHero
                  ? 'bg-white/10 border-amber-300/45 text-amber-300'
                  : 'bg-[#0F172A] border-sky-400/50 text-amber-300'
              }`}
            >
              <span className="relative flex h-2.5 w-2.5">
                <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-amber-400 opacity-75" />
                <span className="relative inline-flex rounded-full h-2.5 w-2.5 bg-amber-400" />
              </span>
              <Mountain className="w-3.5 h-3.5" />
              <span>{t.brandTagline}</span>
            </div>

            <div
              className={`inline-flex items-center gap-1.5 p-1 rounded-2xl border backdrop-blur-sm text-xs font-bold ${
                isDeepHero
                  ? 'bg-white/10 border-white/20 text-white'
                  : 'bg-white/85 border-[#BAE6FD] text-[#0F172A] shadow-sm'
              }`}
            >
              <span className="px-2 inline-flex items-center gap-1 opacity-80">
                <Palette className="w-3.5 h-3.5 text-[#EA580C]" />
                {t.hero.uiPresentation}
              </span>
              {[
                { id: 'light-blue', label: t.hero.bgLightBlue },
                { id: 'soft-sky', label: t.hero.bgSoftSky },
                { id: 'deep-navy', label: t.hero.bgNavy },
              ].map((opt) => (
                <button
                  key={opt.id}
                  type="button"
                  onClick={() => setUiTheme(opt.id)}
                  className={`px-2.5 py-1 rounded-xl transition cursor-pointer ${
                    uiTheme === opt.id
                      ? 'bg-[#EA580C] text-white shadow-sm'
                      : isDeepHero
                      ? 'hover:bg-white/15 text-sky-100'
                      : 'hover:bg-[#E0F2FE] text-[#0F172A]'
                  }`}
                >
                  {opt.label}
                </button>
              ))}
            </div>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-center">
            {/* Hero Text */}
            <div className="lg:col-span-6 space-y-6">
              <div className="space-y-3">
                <h1 className="font-display text-4xl sm:text-5xl lg:text-[3.4rem] font-extrabold leading-[1.08] tracking-tight">
                  {t.hero.titleStart}{' '}
                  <span className={isDeepHero ? 'text-amber-400' : 'text-[#EA580C]'}>
                    {t.hero.titleHighlight}
                  </span>
                </h1>
                <p
                  className={`text-lg sm:text-xl font-semibold ${
                    isDeepHero ? 'text-sky-100' : 'text-[#0369A1]'
                  }`}
                >
                  {t.hero.subtitle}
                </p>
                <p
                  className={`text-base max-w-xl leading-relaxed ${
                    isDeepHero ? 'text-sky-100/85' : 'text-[#334155]'
                  }`}
                >
                  {t.hero.descPrefix}{' '}
                  <strong className={isDeepHero ? 'text-white' : 'text-[#0F172A]'}>
                    MANA RIDE
                  </strong>
                  . {t.hero.descSuffix}
                </p>
              </div>

              {/* Rapido-style Instant Booking Card */}
              <div className="bg-white/95 backdrop-blur-md text-[#0F172A] rounded-3xl p-4 sm:p-5 shadow-2xl ring-2 ring-[#38BDF8]/45 space-y-3">
                <div className="flex items-center justify-between text-xs font-bold text-[#0F172A]">
                  <span className="inline-flex items-center gap-2">
                    <span className="relative flex h-2 w-2">
                      <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-[#F97316] opacity-75" />
                      <span className="relative inline-flex rounded-full h-2 w-2 bg-[#EA580C]" />
                    </span>
                    <Sparkles className="w-3.5 h-3.5 text-[#EA580C]" />
                    {t.hero.quickEstimate}
                  </span>
                  <span className="text-[#0369A1] bg-sky-100 px-2.5 py-0.5 rounded-full">
                    {heroMetrics.distanceKm} km • ~{heroMetrics.durationMin} mins
                  </span>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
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
                      className="w-full pl-9 pr-3 py-2.5 rounded-xl border border-sky-200 bg-[#F0F9FF] text-xs font-semibold text-[#0F172A] focus:outline-none focus:ring-2 focus:ring-[#0284C7]"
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
                      className="w-full pl-9 pr-3 py-2.5 rounded-xl border border-sky-200 bg-[#F0F9FF] text-xs font-semibold text-[#0F172A] focus:outline-none focus:ring-2 focus:ring-[#0284C7]"
                    >
                      {activeVillages.map((v) => (
                        <option key={v.id} value={v.id}>
                          {t.hero.toPrefix} {v.name}
                        </option>
                      ))}
                    </select>
                  </div>
                </div>

                <div className="flex flex-wrap items-center justify-between gap-2 pt-1">
                  <div className="flex items-center gap-3 text-xs">
                    <span className="px-2.5 py-1 rounded-lg bg-[#F0F9FF] border border-sky-200 font-bold text-[#0F172A]">
                      {t.hero.bikeLabel}: ₹{heroMetrics.bikeFare}
                    </span>
                    <span className="px-2.5 py-1 rounded-lg bg-[#F0F9FF] border border-sky-200 font-bold text-[#0F172A]">
                      {t.hero.localCarrierLabel}: ₹{heroMetrics.localFare}
                    </span>
                  </div>
                  <Link
                    to="/book"
                    className="px-5 py-2.5 rounded-xl bg-[#EA580C] hover:bg-[#C2410C] text-white font-extrabold text-xs sm:text-sm inline-flex items-center gap-1.5 shadow-md transition"
                  >
                    {t.hero.bookYourRide}
                    <ArrowRight className="w-4 h-4 text-amber-200" />
                  </Link>
                </div>
              </div>

              {/* Primary & Secondary Action Buttons */}
              <div className="flex flex-wrap items-center gap-3 pt-1 text-sm">
                <Link
                  to="/driver/register"
                  className="px-5 py-2.5 rounded-xl bg-[#0284C7] hover:bg-[#0369A1] text-white font-extrabold text-xs sm:text-sm inline-flex items-center gap-2 shadow-md transition"
                >
                  <Bike className="w-4 h-4 text-amber-300" />
                  {t.hero.becomeRider}
                </Link>
                <Link
                  to="/customer/login"
                  className="inline-flex items-center gap-1.5 px-4 py-2.5 rounded-xl bg-[#0F172A] hover:bg-slate-800 border border-sky-400/30 text-white font-semibold text-xs sm:text-sm transition"
                >
                  <UserCheck className="w-4 h-4 text-amber-400" />
                  {t.hero.customerLogin}
                </Link>
                <Link
                  to="/driver/login"
                  className="inline-flex items-center gap-1.5 px-4 py-2.5 rounded-xl bg-[#0F172A] hover:bg-slate-800 border border-sky-400/30 text-white font-semibold text-xs sm:text-sm transition"
                >
                  <Bike className="w-4 h-4 text-sky-400" />
                  {t.hero.driverLogin}
                </Link>
              </div>
            </div>

            {/* Hero Illustration */}
            <div className="lg:col-span-6">
              <PaderuHeroIllustration />
            </div>
          </div>
        </div>
      </section>

      {/* 3 DASHBOARDS — ONE WEBSITE SECTION */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-3 mb-6">
          <div>
            <span className="text-xs font-bold uppercase tracking-wider text-[#EA580C]">
              {t.home.dashEyebrow}
            </span>
            <h2 className="font-display text-2xl sm:text-3xl font-bold text-[#0F172A] mt-1">
              {t.home.dashHeading}
            </h2>
          </div>
          <p className="text-xs sm:text-sm text-[#475569]">
            {t.home.dashSub}
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
          <div className="bg-white rounded-3xl border border-[#BAE6FD] p-6 shadow-sm flex flex-col justify-between space-y-4">
            <div className="space-y-2">
              <div className="w-11 h-11 rounded-2xl bg-amber-100 text-[#0F172A] flex items-center justify-center">
                <UserCheck className="w-6 h-6" />
              </div>
              <h3 className="font-display text-xl font-bold text-[#0F172A]">
                {t.home.custTitle}
              </h3>
              <p className="text-sm text-[#475569]">
                {t.home.custDesc}
              </p>
            </div>
            <button
              onClick={() => {
                if (!currentCustomer) loginCustomer('cust-101');
                navigate('/customer/dashboard');
              }}
              className="w-full py-2.5 px-4 rounded-xl bg-[#0F172A] hover:bg-[#1E293B] text-[#FBBF24] text-xs font-extrabold inline-flex items-center justify-center gap-1.5 cursor-pointer"
            >
              {t.home.custBtn}
              <ArrowRight className="w-4 h-4" />
            </button>
          </div>

          <div className="bg-white rounded-3xl border border-[#BAE6FD] p-6 shadow-sm flex flex-col justify-between space-y-4">
            <div className="space-y-2">
              <div className="w-11 h-11 rounded-2xl bg-[#0F172A] text-[#FBBF24] flex items-center justify-center">
                <Bike className="w-6 h-6" />
              </div>
              <h3 className="font-display text-xl font-bold text-[#0F172A]">
                {t.home.drvTitle}
              </h3>
              <p className="text-sm text-[#475569]">
                {t.home.drvDesc}
              </p>
            </div>
            <button
              onClick={() => {
                if (!currentDriver) loginDriver('drv-201');
                navigate('/driver/dashboard');
              }}
              className="w-full py-2.5 px-4 rounded-xl bg-[#0F172A] hover:bg-[#1E293B] text-[#FBBF24] text-xs font-extrabold inline-flex items-center justify-center gap-1.5 cursor-pointer"
            >
              {t.home.drvBtn}
              <ArrowRight className="w-4 h-4" />
            </button>
          </div>

          <div className="bg-white rounded-3xl border border-[#BAE6FD] p-6 shadow-sm flex flex-col justify-between space-y-4">
            <div className="space-y-2">
              <div className="w-11 h-11 rounded-2xl bg-[#E0F2FE] text-[#0F172A] flex items-center justify-center">
                <LayoutDashboard className="w-6 h-6" />
              </div>
              <h3 className="font-display text-xl font-bold text-[#0F172A]">
                {t.home.admTitle}
              </h3>
              <p className="text-sm text-[#475569]">
                {t.home.admDesc}
              </p>
            </div>
            <button
              onClick={() => {
                if (!isAdminAuthenticated) loginAdmin();
                navigate('/admin/dashboard');
              }}
              className="w-full py-2.5 px-4 rounded-xl bg-[#0F172A] hover:bg-[#1E293B] text-[#FBBF24] text-xs font-extrabold inline-flex items-center justify-center gap-1.5 cursor-pointer"
            >
              {t.home.admBtn}
              <ArrowRight className="w-4 h-4" />
            </button>
          </div>
        </div>
      </section>

      {/* SERVICE AREA & APPROVED VILLAGES */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="bg-white rounded-3xl border border-[#BAE6FD] p-6 sm:p-8 shadow-sm">
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 mb-6">
            <div>
              <span className="inline-flex items-center gap-1.5 text-xs font-bold uppercase tracking-wider text-[#EA580C] mb-1">
                <Compass className="w-4 h-4" />
                {t.home.zoneEyebrow}
              </span>
              <h2 className="font-display text-2xl sm:text-3xl font-bold text-[#0F172A]">
                {t.home.zoneHeading}
              </h2>
              <p className="text-sm text-[#475569] mt-1 max-w-2xl">
                {platformSettings.serviceAreaName} ({platformSettings.maxServiceRadiusKm} km).
              </p>
            </div>
            <Link
              to="/book"
              className="shrink-0 px-4 py-2.5 rounded-xl bg-[#0F172A] text-white text-sm font-semibold hover:bg-[#1E293B] inline-flex items-center gap-2"
            >
              {t.home.zoneBtn}
              <ArrowRight className="w-4 h-4 text-[#FBBF24]" />
            </Link>
          </div>

          <div className="flex flex-wrap gap-2.5">
            {activeVillages.map((village) => (
              <button
                key={village.id}
                onClick={() => {
                  updateBookingDraft({
                    dropVillageId: village.id,
                    dropLocation: village.landmarks?.[0] || village.name,
                  });
                  navigate('/book');
                }}
                className="group inline-flex items-center gap-2 px-3.5 py-2 rounded-xl bg-[#F8FAFC] hover:bg-[#0F172A] border border-[#BAE6FD] hover:border-[#0F172A] text-sm font-medium text-[#0F172A] hover:text-white transition cursor-pointer"
              >
                <MapPin className="w-3.5 h-3.5 text-[#EA580C] group-hover:text-[#FBBF24]" />
                <span>{village.name}</span>
                <span className="text-[11px] px-1.5 py-0.5 rounded bg-white group-hover:bg-[#0284C7] text-[#475569] group-hover:text-[#FBBF24]">
                  {village.distanceFromHubKm === 0 ? 'Hub' : `${village.distanceFromHubKm} km`}
                </span>
              </button>
            ))}
          </div>
        </div>
      </section>

      {/* POPULAR DESTINATIONS & LOCAL ROUTES */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-8">
          <div>
            <span className="text-xs font-bold uppercase tracking-wider text-[#EA580C]">
              {t.home.routesEyebrow}
            </span>
            <h2 className="font-display text-2xl sm:text-3xl font-bold text-[#0F172A] mt-1">
              {t.home.routesHeading}
            </h2>
          </div>
          <Link
            to="/book"
            className="text-sm font-bold text-[#0284C7] hover:text-[#0F172A] inline-flex items-center gap-1"
          >
            {t.home.customPickup}
            <ArrowRight className="w-4 h-4" />
          </Link>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
          {activeRoutes.map((route) => (
            <div
              key={route.id}
              className="bg-white rounded-3xl border border-[#BAE6FD] p-5 shadow-sm hover:shadow-md hover:border-[#F97316] transition flex flex-col justify-between"
            >
              <div>
                <div className="flex items-center justify-between gap-2 mb-3">
                  <span className="px-2.5 py-1 rounded-full bg-amber-100 text-[#0F172A] text-xs font-bold">
                    {route.tag}
                  </span>
                  <span className="text-xs font-semibold text-[#475569]">
                    {route.distanceKm} km • ~{route.durationMin} mins
                  </span>
                </div>

                <div className="space-y-2 mb-4">
                  <div className="flex items-center gap-2 text-sm">
                    <span className="w-2.5 h-2.5 rounded-full bg-[#EA580C] shrink-0" />
                    <span className="font-semibold text-[#0F172A]">{route.from}</span>
                  </div>
                  <div className="ml-1 border-l-2 border-dashed border-[#BAE6FD] h-3" />
                  <div className="flex items-center gap-2 text-sm">
                    <span className="w-2.5 h-2.5 rounded-full bg-[#0F172A] shrink-0" />
                    <span className="font-semibold text-[#0F172A]">{route.to}</span>
                  </div>
                </div>
              </div>

              <div className="pt-4 border-t border-[#E0F2FE] flex items-center justify-between gap-3">
                <div>
                  <p className="text-[11px] text-[#475569]">{t.home.bikeFrom}</p>
                  <p className="text-lg font-extrabold text-[#0F172A]">₹{route.bikeFare}</p>
                </div>
                <button
                  onClick={() => handleQuickRouteBook(route)}
                  className="px-4 py-2 rounded-xl bg-[#0F172A] hover:bg-[#1E293B] text-white text-xs font-bold inline-flex items-center gap-1.5 transition cursor-pointer"
                >
                  {t.home.bookRoute}
                  <ArrowRight className="w-3.5 h-3.5 text-[#FBBF24]" />
                </button>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* UNIQUE LOCAL FEATURES */}
      <section className="bg-[#0F172A] text-white py-14">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center max-w-2xl mx-auto mb-10">
            <span className="inline-flex items-center gap-1.5 text-xs font-bold uppercase tracking-wider text-[#FBBF24]">
              <Sparkles className="w-4 h-4" />
              {t.home.diffEyebrow}
            </span>
            <h2 className="font-display text-3xl sm:text-4xl font-bold mt-2">
              {t.home.diffHeading}
            </h2>
            <p className="text-sm text-sky-100/80 mt-2">
              {t.home.diffSub}
            </p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5">
            {[
              {
                icon: Mountain,
                title: 'Village Connect',
                desc: 'Direct, dependable connections between Paderu Town Bus Stand, ITDA, hospitals, and surrounding tribal & rural villages.',
              },
              {
                icon: Compass,
                title: 'Local Route Booking',
                desc: 'Pre-mapped ghat and coffee-estate routes with clear distance and upfront transparent fare estimates.',
              },
              {
                icon: Users,
                title: 'Share Ride Option',
                desc: 'Request a shared ride to split costs with fellow passengers, subject to helmet/safety rules and driver availability.',
              },
              {
                icon: Repeat,
                title: 'Round Trip Savings',
                desc: 'Heading to Paderu Bazaar or a clinic and returning home? Book a return journey in one tap and save 12%.',
              },
              {
                icon: Bike,
                title: 'Local Driver Community',
                desc: 'Local bike owners and passenger vehicle drivers in Paderu earn fair daily income with zero city-middleman barriers.',
              },
              {
                icon: CalendarClock,
                title: 'Scheduled Rides',
                desc: 'Reserve early-morning Vanjangi sunrise drops, school runs, or bus-stand pickups for a future date and time.',
              },
            ].map((feat) => {
              const Icon = feat.icon;
              return (
                <div
                  key={feat.title}
                  className="bg-[#1E293B]/75 border border-white/10 rounded-3xl p-6 hover:border-[#FBBF24]/50 transition"
                >
                  <div className="w-11 h-11 rounded-2xl bg-[#FBBF24]/15 text-[#FBBF24] flex items-center justify-center mb-4">
                    <Icon className="w-6 h-6" />
                  </div>
                  <h3 className="font-display text-lg font-bold text-white mb-2">
                    {feat.title}
                  </h3>
                  <p className="text-sm text-sky-100/80 leading-relaxed">{feat.desc}</p>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* HOW IT WORKS */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center max-w-xl mx-auto mb-10">
          <span className="text-xs font-bold uppercase tracking-wider text-[#EA580C]">
            {t.home.howEyebrow}
          </span>
          <h2 className="font-display text-3xl font-bold text-[#0F172A] mt-1">
            {t.home.howHeading}
          </h2>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
          {[
            {
              step: '01',
              title: 'Select Village & Pickup',
              desc: 'Choose your Paderu town landmark or approved village pickup & drop.',
            },
            {
              step: '02',
              title: 'Pick Ride & Trip Mode',
              desc: 'Select Bike Ride or Local Passenger Ride, One-Way, Round Trip, or Share.',
            },
            {
              step: '03',
              title: 'Confirm & Get Ride PIN',
              desc: 'View estimated fare, distance, and receive a 4-digit safety OTP.',
            },
            {
              step: '04',
              title: 'Travel Safely Together',
              desc: 'Verify your rider, share trip status with family, and reach smoothly.',
            },
          ].map((item) => (
            <div
              key={item.step}
              className="bg-white rounded-3xl border border-[#BAE6FD] p-6 relative overflow-hidden"
            >
              <span className="font-display text-4xl font-extrabold text-[#FBBF24]/50">
                {item.step}
              </span>
              <h3 className="font-display text-lg font-bold text-[#0F172A] mt-2">
                {item.title}
              </h3>
              <p className="text-sm text-[#475569] mt-1.5 leading-relaxed">{item.desc}</p>
            </div>
          ))}
        </div>
      </section>

      {/* SAFETY & TRUST */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="bg-gradient-to-r from-[#E0F2FE] to-[#F8FAFC] rounded-3xl border border-[#BAE6FD] p-6 sm:p-10 grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
          <div className="lg:col-span-7 space-y-4">
            <span className="inline-flex items-center gap-1.5 text-xs font-bold uppercase tracking-wider text-[#0284C7]">
              <ShieldCheck className="w-4 h-4 text-[#EA580C]" />
              {t.home.safetyEyebrow}
            </span>
            <h2 className="font-display text-2xl sm:text-3xl font-bold text-[#0F172A]">
              {t.home.safetyHeading}
            </h2>
            <p className="text-sm sm:text-base text-[#475569] leading-relaxed">
              Every MANA RIDE driver goes through driving licence verification, vehicle RC checks, and local admin approval before they can go online.
            </p>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 pt-2">
              {[
                'Admin-verified Driving Licence & RC',
                '4-Digit Ride Start Safety PIN',
                'One-Tap Emergency SOS & 112 Link',
                'Share Ride Details with Family',
              ].map((point) => (
                <div key={point} className="flex items-center gap-2 text-sm font-semibold text-[#0F172A]">
                  <CheckCircle2 className="w-4 h-4 text-[#EA580C] shrink-0" />
                  <span>{point}</span>
                </div>
              ))}
            </div>
            <div className="pt-2 flex flex-wrap gap-3">
              <Link
                to="/safety"
                className="px-5 py-2.5 rounded-xl bg-[#0F172A] text-white text-sm font-bold hover:bg-[#1E293B]"
              >
                {t.home.visitSafety}
              </Link>
              <Link
                to="/support"
                className="px-5 py-2.5 rounded-xl bg-white border border-[#BAE6FD] text-[#0F172A] text-sm font-bold hover:bg-[#F8FAFC] inline-flex items-center gap-1.5"
              >
                <PhoneCall className="w-4 h-4 text-[#EA580C]" />
                {t.home.localSupport}
              </Link>
            </div>
          </div>

          <div className="lg:col-span-5 grid grid-cols-2 gap-3.5">
            <div className="bg-white rounded-2xl p-5 border border-[#BAE6FD] shadow-sm">
              <p className="text-3xl font-extrabold text-[#0F172A]">100%</p>
              <p className="text-xs font-semibold text-[#475569] mt-1">
                Admin-approved local riders
              </p>
            </div>
            <div className="bg-white rounded-2xl p-5 border border-[#BAE6FD] shadow-sm">
              <p className="text-3xl font-extrabold text-[#EA580C]">OTP</p>
              <p className="text-xs font-semibold text-[#475569] mt-1">
                Ride start verification PIN
              </p>
            </div>
            <div className="bg-white rounded-2xl p-5 border border-[#BAE6FD] shadow-sm">
              <p className="text-3xl font-extrabold text-[#0F172A]">SOS</p>
              <p className="text-xs font-semibold text-[#475569] mt-1">
                Instant Paderu safety desk alert
              </p>
            </div>
            <div className="bg-white rounded-2xl p-5 border border-[#BAE6FD] shadow-sm">
              <p className="text-3xl font-extrabold text-[#EA580C]">4.8★</p>
              <p className="text-xs font-semibold text-[#475569] mt-1">
                Community passenger rating
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* TESTIMONIALS */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center max-w-xl mx-auto mb-8">
          <span className="text-xs font-bold uppercase tracking-wider text-[#EA580C]">
            {t.home.voicesEyebrow}
          </span>
          <h2 className="font-display text-3xl font-bold text-[#0F172A] mt-1">
            {t.home.voicesHeading}
          </h2>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
          {TESTIMONIALS.map((item) => (
            <div
              key={item.id}
              className="bg-white rounded-3xl border border-[#BAE6FD] p-6 shadow-sm flex flex-col justify-between"
            >
              <div>
                <div className="flex items-center gap-1 text-amber-500 mb-3">
                  {Array.from({ length: item.rating }).map((_, idx) => (
                    <Star key={idx} className="w-4 h-4 fill-amber-400" />
                  ))}
                </div>
                <p className="text-sm text-[#334155] leading-relaxed">&ldquo;{item.quote}&rdquo;</p>
              </div>
              <div className="mt-5 pt-4 border-t border-[#E0F2FE]">
                <p className="font-bold text-sm text-[#0F172A]">{item.name}</p>
                <p className="text-xs text-[#475569]">
                  {item.role} • {item.village}
                </p>
              </div>
            </div>
          ))}
        </div>
      </section>
    </div>
  );
}
