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
  LayoutDashboard,
} from 'lucide-react';
import { GsapScrollRide } from '../components/GsapScrollRide';
import { PADERU_JOURNEY_FRAMES } from '../data/journeyFrames';
import { useApp } from '../context/AppContext';
import { TESTIMONIALS } from '../data/mockData';

export function HomePage() {
  const {
    villages,
    routes,
    updateBookingDraft,
    platformSettings,
    loginCustomer,
    loginDriver,
    loginAdmin,
    currentCustomer,
    currentDriver,
    isAdminAuthenticated,
    t,
  } = useApp();
  const navigate = useNavigate();

  const activeVillages = villages.filter((v) => v.active);
  const activeRoutes = routes.filter((r) => r.active);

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
      {/* GSAP SCROLLTRIGGER CINEMATIC WALK -> SEAT -> RIDE HERO */}
      <GsapScrollRide />

      {/* 3 DASHBOARDS — ONE WEBSITE SECTION */}
      <section className="max-w-[1600px] mx-auto px-4 sm:px-6 xl:px-10 reveal-3d">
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

        <div className="grid grid-cols-1 md:grid-cols-3 gap-5 cards-3d-group">
          <div className="mirror-card tilt-card card-3d-item rounded-3xl p-6 flex flex-col justify-between space-y-4">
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

          <div className="mirror-card tilt-card card-3d-item rounded-3xl p-6 flex flex-col justify-between space-y-4">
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

          <div className="mirror-card tilt-card card-3d-item rounded-3xl p-6 flex flex-col justify-between space-y-4">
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
      <section className="max-w-[1600px] mx-auto px-4 sm:px-6 xl:px-10 reveal-3d">
        <div className="mb-12">
          <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-3 mb-6">
            <div>
              <span className="text-xs font-bold uppercase tracking-wider text-[#EA580C]">
                REAL PADERU SCENIC GALLERY • GSAP 3D PARALLAX
              </span>
              <h2 className="font-display text-2xl sm:text-3xl font-bold text-[#0F172A] mt-1">
                Every Curve Across Alluri Seetha Rama Raju District
              </h2>
            </div>
            <Link
              to="/book"
              className="text-sm font-bold text-[#0284C7] hover:text-[#0F172A] inline-flex items-center gap-1"
            >
              Start Any Route
              <ArrowRight className="w-4 h-4" />
            </Link>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5 cards-3d-group">
            {[
              PADERU_JOURNEY_FRAMES[0],
              PADERU_JOURNEY_FRAMES[2],
              PADERU_JOURNEY_FRAMES[5],
              PADERU_JOURNEY_FRAMES[9],
            ].map((item) => (
              <div
                key={item.chapter}
                onClick={() => {
                  updateBookingDraft({
                    pickupVillageId: 'v-1',
                    pickupLocation: 'Paderu Town Bus Stand',
                    dropVillageId: item.villageId,
                    dropLocation: item.location,
                    rideType: 'bike',
                  });
                  navigate('/book');
                }}
                className="group mirror-card tilt-card card-3d-item rounded-3xl overflow-hidden cursor-pointer flex flex-col justify-between"
              >
                <div className="relative h-48 overflow-hidden bg-[#0F172A]">
                  <img
                    src={item.src}
                    alt={item.location}
                    className="parallax-img w-full h-[115%] object-cover group-hover:scale-105 transition duration-500"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-[#0F172A]/85 via-transparent to-transparent" />
                  <span className="absolute top-3 left-3 px-2.5 py-1 rounded-full bg-[#F97316] text-white text-[10px] font-extrabold uppercase tracking-wider shadow">
                    {item.tag}
                  </span>
                  <span className="absolute bottom-3 left-3 text-white font-display font-bold text-base">
                    {item.location}
                  </span>
                </div>
                <div className="p-4 flex-1 flex flex-col justify-between gap-2">
                  <p className="text-xs text-[#475569] leading-relaxed">{item.desc}</p>
                  <div className="flex items-center justify-between pt-2 border-t border-[#E0F2FE] text-xs font-bold text-[#0F172A]">
                    <span className="text-[#EA580C]">{item.km} from Hub</span>
                    <span className="inline-flex items-center gap-1 group-hover:text-[#0284C7]">
                      Ride Now <ArrowRight className="w-3.5 h-3.5" />
                    </span>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="max-w-[1600px] mx-auto px-4 sm:px-6 xl:px-10 reveal-3d">
        <div className="mirror-card rounded-3xl p-6 sm:p-8">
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
                className="group mirror-chip inline-flex items-center gap-2 px-3.5 py-2 rounded-xl hover:!bg-[#0F172A] hover:!border-[#0F172A] text-sm font-medium text-[#0F172A] hover:text-white transition cursor-pointer"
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
      <section className="max-w-[1600px] mx-auto px-4 sm:px-6 xl:px-10 reveal-3d">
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

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5 cards-3d-group">
          {activeRoutes.map((route) => (
            <div
              key={route.id}
              className="mirror-card tilt-card card-3d-item rounded-3xl p-5 flex flex-col justify-between"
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
      <section className="bg-[#0F172A] text-white py-14 reveal-3d">
        <div className="max-w-[1600px] mx-auto px-4 sm:px-6 xl:px-10">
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

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5 cards-3d-group">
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
                  className="tilt-card card-3d-item bg-[#1E293B]/75 border border-white/10 rounded-3xl p-6 hover:border-[#FBBF24]/50 transition"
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
      <section className="max-w-[1600px] mx-auto px-4 sm:px-6 xl:px-10 reveal-3d">
        <div className="text-center max-w-xl mx-auto mb-10">
          <span className="text-xs font-bold uppercase tracking-wider text-[#EA580C]">
            {t.home.howEyebrow}
          </span>
          <h2 className="font-display text-3xl font-bold text-[#0F172A] mt-1">
            {t.home.howHeading}
          </h2>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5 cards-3d-group">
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
              className="mirror-card tilt-card card-3d-item rounded-3xl p-6"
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
      <section className="max-w-[1600px] mx-auto px-4 sm:px-6 xl:px-10 reveal-3d">
        <div className="mirror-card rounded-3xl p-6 sm:p-10 grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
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
            <div className="mirror-card rounded-2xl p-5">
              <p className="text-3xl font-extrabold text-[#0F172A]">100%</p>
              <p className="text-xs font-semibold text-[#475569] mt-1">
                Admin-approved local riders
              </p>
            </div>
            <div className="mirror-card rounded-2xl p-5">
              <p className="text-3xl font-extrabold text-[#EA580C]">OTP</p>
              <p className="text-xs font-semibold text-[#475569] mt-1">
                Ride start verification PIN
              </p>
            </div>
            <div className="mirror-card rounded-2xl p-5">
              <p className="text-3xl font-extrabold text-[#0F172A]">SOS</p>
              <p className="text-xs font-semibold text-[#475569] mt-1">
                Instant Paderu safety desk alert
              </p>
            </div>
            <div className="mirror-card rounded-2xl p-5">
              <p className="text-3xl font-extrabold text-[#EA580C]">4.8★</p>
              <p className="text-xs font-semibold text-[#475569] mt-1">
                Community passenger rating
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* TESTIMONIALS */}
      <section className="max-w-[1600px] mx-auto px-4 sm:px-6 xl:px-10 reveal-3d">
        <div className="text-center max-w-xl mx-auto mb-8">
          <span className="text-xs font-bold uppercase tracking-wider text-[#EA580C]">
            {t.home.voicesEyebrow}
          </span>
          <h2 className="font-display text-3xl font-bold text-[#0F172A] mt-1">
            {t.home.voicesHeading}
          </h2>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-5 cards-3d-group">
          {TESTIMONIALS.map((item) => (
            <div
              key={item.id}
              className="mirror-card tilt-card card-3d-item rounded-3xl p-6 flex flex-col justify-between"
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
