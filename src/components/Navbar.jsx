import React, { useState } from 'react';
import { Link, NavLink, useNavigate } from 'react-router-dom';
import {
  Bike,
  Menu,
  MapPin,
  ShieldAlert,
  UserCheck,
  X,
  ShieldCheck,
  RotateCcw,
} from 'lucide-react';
import { BrandLogo } from './BrandLogo';
import { UnifiedPortalBar } from './UnifiedPortalBar';
import { useApp } from '../context/AppContext';
import { LANGUAGES } from '../data/translations';
import riderLogo from '../assets/mana-ride-logo.jpg';

export function Navbar() {
  const [mobileOpen, setMobileOpen] = useState(false);
  const {
    currentCustomer,
    currentDriver,
    isAdminAuthenticated,
    loginCustomer,
    loginDriver,
    loginAdmin,
    setSosOpen,
    resetDemoData,
    language,
    setLanguage,
    t,
  } = useApp();
  const navigate = useNavigate();

  const navLinkClass = ({ isActive }) =>
    `px-2.5 py-2 rounded-xl text-[13px] font-semibold whitespace-nowrap transition ${
      isActive
        ? 'bg-[#0F172A] text-amber-300 shadow-sm'
        : 'text-[#0F172A] hover:bg-sky-200/70 hover:text-[#0284C7]'
    }`;

  return (
    <header className="sticky top-0 z-40 bg-[#E0F2FE]/90 backdrop-blur-md border-b border-[#BAE6FD]">
      {/* Upper Scrolling Ticker Bar: spans cleanly from MANA RIDE (left) to Admin (right) */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-2">
        <div className="flex items-center gap-2.5">
          <div className="marquee-wrapper flex-1 min-w-0 bg-[#0F172A] text-slate-100 border border-sky-400/40 rounded-full shadow-sm overflow-hidden py-1 text-xs font-medium">
            <div className="animate-marquee items-center gap-10 whitespace-nowrap">
              {[0, 1].map((dup) => (
                <div key={dup} className="inline-flex items-center gap-6 px-4">
                  <span className="inline-flex items-center gap-2 font-bold text-amber-300">
                    <img
                      src={riderLogo}
                      alt=""
                      className="w-4.5 h-4.5 rounded-md object-cover ring-1 ring-amber-400/60"
                    />
                    <span>MANA RIDE</span>
                    <span className="text-sky-400">•</span>
                    <span>{t.brandTagline}</span>
                  </span>
                  <span className="text-slate-200">{t.tickerDesc}</span>
                  <span className="inline-flex items-center gap-1.5 px-2.5 py-0.5 rounded-full bg-slate-800 border border-sky-400/40 text-sky-200 font-semibold">
                    <MapPin className="w-3.5 h-3.5 text-amber-400" />
                    {t.brandDistrict}
                  </span>
                </div>
              ))}
            </div>
          </div>

          {/* Language Switcher: English | Telugu | Hindi */}
          <div
            className="shrink-0 inline-flex items-center bg-white/95 border border-sky-200 rounded-full p-0.5 shadow-xs gap-0.5"
            role="group"
            aria-label="Language switcher"
          >
            {LANGUAGES.map((lang) => (
              <button
                key={lang.code}
                type="button"
                onClick={() => setLanguage(lang.code)}
                title={lang.fullName}
                className={`px-2.5 py-1 rounded-full text-[11px] font-bold transition cursor-pointer ${
                  language === lang.code
                    ? 'bg-[#EA580C] text-white shadow-xs'
                    : 'text-[#0F172A] hover:bg-sky-100'
                }`}
              >
                {lang.label}
              </button>
            ))}
          </div>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-18 py-2.5 gap-3">
          {/* Brand */}
          <Link to="/" className="shrink-0" onClick={() => setMobileOpen(false)}>
            <BrandLogo size="md" showTagline />
          </Link>

          {/* Desktop Navigation */}
          <nav className="hidden lg:flex items-center gap-1" aria-label="Primary">
            <NavLink to="/" end className={navLinkClass}>
              {t.nav.home}
            </NavLink>
            <NavLink to="/book" className={navLinkClass}>
              {t.nav.book}
            </NavLink>
            <NavLink to="/track" className={navLinkClass}>
              {t.nav.track}
            </NavLink>
            <NavLink to="/safety" className={navLinkClass}>
              {t.nav.safety}
            </NavLink>
            <NavLink to="/about" className={navLinkClass}>
              {t.nav.about}
            </NavLink>
            <NavLink to="/support" className={navLinkClass}>
              {t.nav.support}
            </NavLink>
          </nav>

          {/* Desktop Role Actions: 3-in-1 Unified Dashboard Switcher */}
          <div className="hidden lg:flex items-center gap-2.5">
            <button
              onClick={() => setSosOpen(true)}
              className="px-3 py-2 rounded-xl bg-rose-50 text-rose-700 border border-rose-200 hover:bg-rose-100 text-xs font-bold inline-flex items-center gap-1.5 transition cursor-pointer"
              title="Emergency SOS"
            >
              <ShieldAlert className="w-4 h-4" />
              {t.nav.sos}
            </button>

            <UnifiedPortalBar compact />
          </div>

          {/* Mobile Buttons */}
          <div className="flex lg:hidden items-center gap-2">
            <button
              onClick={() => setSosOpen(true)}
              className="p-2 rounded-xl bg-rose-50 text-rose-600 border border-rose-200"
              aria-label="Emergency SOS"
            >
              <ShieldAlert className="w-5 h-5" />
            </button>
            <button
              onClick={() => setMobileOpen(!mobileOpen)}
              className="p-2 rounded-xl bg-[#0F172A] text-white"
              aria-label="Toggle Menu"
              aria-expanded={mobileOpen}
            >
              {mobileOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
            </button>
          </div>
        </div>
      </div>

      {/* Mobile Navigation Drawer */}
      {mobileOpen && (
        <div className="lg:hidden bg-white border-t border-[#E8E2D2] px-4 py-4 space-y-3 shadow-xl">
          <div className="grid grid-cols-2 gap-2">
            <NavLink to="/" end className={navLinkClass} onClick={() => setMobileOpen(false)}>
              {t.nav.home}
            </NavLink>
            <NavLink to="/book" className={navLinkClass} onClick={() => setMobileOpen(false)}>
              {t.nav.book}
            </NavLink>
            <NavLink to="/track" className={navLinkClass} onClick={() => setMobileOpen(false)}>
              {t.nav.track}
            </NavLink>
            <NavLink to="/safety" className={navLinkClass} onClick={() => setMobileOpen(false)}>
              {t.nav.safety}
            </NavLink>
            <NavLink to="/about" className={navLinkClass} onClick={() => setMobileOpen(false)}>
              {t.nav.about}
            </NavLink>
            <NavLink to="/support" className={navLinkClass} onClick={() => setMobileOpen(false)}>
              {t.nav.support}
            </NavLink>
          </div>

          <div className="border-t border-sky-200 pt-3 grid grid-cols-1 sm:grid-cols-3 gap-2">
            <button
              onClick={() => {
                if (!currentCustomer) loginCustomer('cust-101');
                setMobileOpen(false);
                navigate('/customer/dashboard');
              }}
              className="w-full py-2.5 px-3 rounded-xl bg-sky-100 text-[#0F172A] text-sm font-bold flex items-center justify-center gap-2"
            >
              <UserCheck className="w-4 h-4 text-[#0284C7]" />
              {t.portal.customerDash}
            </button>
            <button
              onClick={() => {
                if (!currentDriver) loginDriver('drv-201');
                setMobileOpen(false);
                navigate('/driver/dashboard');
              }}
              className="w-full py-2.5 px-3 rounded-xl bg-[#0F172A] text-white text-sm font-bold flex items-center justify-center gap-2"
            >
              <Bike className="w-4 h-4 text-amber-400" />
              {t.portal.driverDash}
            </button>
            <button
              onClick={() => {
                if (!isAdminAuthenticated) loginAdmin();
                setMobileOpen(false);
                navigate('/admin/dashboard');
              }}
              className="w-full py-2.5 px-3 rounded-xl border border-slate-300 text-[#0F172A] text-sm font-bold flex items-center justify-center gap-2"
            >
              <ShieldCheck className="w-4 h-4 text-[#EA580C]" />
              {t.portal.adminDash}
            </button>
          </div>

          <button
            onClick={() => {
              resetDemoData();
              setMobileOpen(false);
            }}
            className="w-full py-2 text-xs text-slate-600 hover:text-[#0F172A] flex items-center justify-center gap-1"
          >
            <RotateCcw className="w-3.5 h-3.5" />
            {t.nav.resetDemo}
          </button>
        </div>
      )}
    </header>
  );
}
