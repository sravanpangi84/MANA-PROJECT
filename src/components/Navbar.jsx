import React, { useState } from 'react';
import { Link, NavLink, useLocation, useNavigate } from 'react-router-dom';
import {
  Bike,
  Menu,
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

export function Navbar() {
  const [mobileOpen, setMobileOpen] = useState(false);
  const { pathname } = useLocation();
  const isHome = pathname === '/';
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

  const navLinkClass = ({ isActive }) => {
    if (isHome) {
      return `px-2.5 py-2 rounded-xl text-[13px] font-semibold whitespace-nowrap transition ${
        isActive
          ? 'bg-[#F97316] text-white shadow-sm'
          : 'text-sky-100/90 hover:bg-white/10 hover:text-white'
      }`;
    }
    return `px-2.5 py-2 rounded-xl text-[13px] font-semibold whitespace-nowrap transition ${
      isActive
        ? 'bg-[#0F172A] text-amber-300 shadow-sm'
        : 'text-[#0F172A] hover:bg-sky-200/70 hover:text-[#0284C7]'
    }`;
  };

  return (
    <header
      className={`${
        isHome
          ? 'fixed top-0 left-0 right-0 z-50 bg-[#060d1f]/55 backdrop-blur-xl border-b border-white/15 shadow-lg'
          : 'sticky top-0 z-40 bg-[#E0F2FE]/90 backdrop-blur-md border-b border-[#BAE6FD]'
      } transition-colors duration-300`}
    >
      <div className="w-full max-w-[1600px] mx-auto px-3 sm:px-6 xl:px-10">
        <div className="flex items-center justify-between min-h-[60px] sm:min-h-[70px] py-2 gap-2 sm:gap-3">
          {/* Brand */}
          <Link to="/" className="shrink-0 min-w-0" onClick={() => setMobileOpen(false)}>
            <BrandLogo variant={isHome ? 'light' : 'dark'} size="md" showTagline />
          </Link>

          {/* Desktop Navigation */}
          <nav className="hidden xl:flex items-center gap-1" aria-label="Primary">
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

          {/* Desktop Role Actions: Language Switcher + SOS + 3-in-1 Portal Switcher */}
          <div className="hidden xl:flex items-center gap-2 shrink-0">
            <div
              className={`shrink-0 inline-flex items-center rounded-full p-0.5 shadow-xs gap-0.5 ${
                isHome
                  ? 'bg-white/10 border border-white/20 backdrop-blur-md'
                  : 'bg-white/95 border border-sky-200'
              }`}
              role="group"
              aria-label="Language switcher"
            >
              {LANGUAGES.map((lang) => (
                <button
                  key={lang.code}
                  type="button"
                  onClick={() => setLanguage(lang.code)}
                  title={lang.fullName}
                  className={`px-2 py-1 rounded-full text-[11px] font-bold transition cursor-pointer ${
                    language === lang.code
                      ? 'bg-[#EA580C] text-white shadow-xs'
                      : isHome
                        ? 'text-sky-100 hover:bg-white/15'
                        : 'text-[#0F172A] hover:bg-sky-100'
                  }`}
                >
                  {lang.label}
                </button>
              ))}
            </div>

            <button
              onClick={() => setSosOpen(true)}
              className={`px-3 py-2 rounded-xl border text-xs font-bold inline-flex items-center gap-1.5 transition cursor-pointer ${
                isHome
                  ? 'bg-rose-500/20 text-rose-200 border-rose-400/35 hover:bg-rose-500/35'
                  : 'bg-rose-50 text-rose-700 border-rose-200 hover:bg-rose-100'
              }`}
              title="Emergency SOS"
            >
              <ShieldAlert className="w-4 h-4" />
              {t.nav.sos}
            </button>

            <UnifiedPortalBar compact darkGlass={isHome} />
          </div>

          {/* Mobile & Tablet Inline Language Switcher + Action Buttons */}
          <div className="flex xl:hidden items-center gap-1.5 sm:gap-2 shrink-0">
            <div
              className={`inline-flex items-center rounded-full p-0.5 shadow-xs gap-0.5 ${
                isHome
                  ? 'bg-white/10 border border-white/20 backdrop-blur-md'
                  : 'bg-white/95 border border-sky-200'
              }`}
              role="group"
              aria-label="Language switcher"
            >
              {LANGUAGES.map((lang) => (
                <button
                  key={lang.code}
                  type="button"
                  onClick={() => setLanguage(lang.code)}
                  title={lang.fullName}
                  className={`px-1.5 sm:px-2 py-1 rounded-full text-[10px] sm:text-[11px] font-bold transition cursor-pointer ${
                    language === lang.code
                      ? 'bg-[#EA580C] text-white shadow-xs'
                      : isHome
                        ? 'text-sky-100 hover:bg-white/15'
                        : 'text-[#0F172A] hover:bg-sky-100'
                  }`}
                >
                  {lang.label}
                </button>
              ))}
            </div>

            <button
              onClick={() => setSosOpen(true)}
              className={`p-2 rounded-xl border transition cursor-pointer ${
                isHome
                  ? 'bg-rose-500/20 text-rose-200 border-rose-400/35'
                  : 'bg-rose-50 text-rose-600 border-rose-200'
              }`}
              aria-label="Emergency SOS"
            >
              <ShieldAlert className="w-5 h-5" />
            </button>
            <button
              onClick={() => setMobileOpen(!mobileOpen)}
              className={`p-2 rounded-xl border transition cursor-pointer ${
                isHome
                  ? 'bg-white/10 text-white border-white/20 backdrop-blur-md'
                  : 'bg-[#0F172A] text-white border-[#0F172A]'
              }`}
              aria-label="Toggle Menu"
              aria-expanded={mobileOpen}
            >
              {mobileOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
            </button>
          </div>
        </div>
      </div>

      {/* Mobile & Tablet Navigation Drawer */}
      {mobileOpen && (
        <div
          className={`xl:hidden px-4 py-4 space-y-3 shadow-2xl border-t max-h-[80dvh] overflow-y-auto ${
            isHome
              ? 'bg-[#060d1f]/95 backdrop-blur-xl border-white/15 text-white'
              : 'bg-white border-[#E8E2D2] text-[#0F172A]'
          }`}
        >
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

          <div
            className={`border-t pt-3 grid grid-cols-1 sm:grid-cols-3 gap-2 ${
              isHome ? 'border-white/15' : 'border-sky-200'
            }`}
          >
            <button
              onClick={() => {
                if (!currentCustomer) loginCustomer('cust-101');
                setMobileOpen(false);
                navigate('/customer/dashboard');
              }}
              className="w-full py-2.5 px-3 rounded-xl bg-sky-100 text-[#0F172A] text-sm font-bold flex items-center justify-center gap-2 cursor-pointer"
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
              className="w-full py-2.5 px-3 rounded-xl bg-[#F97316] text-white text-sm font-bold flex items-center justify-center gap-2 cursor-pointer"
            >
              <Bike className="w-4 h-4 text-amber-200" />
              {t.portal.driverDash}
            </button>
            <button
              onClick={() => {
                if (!isAdminAuthenticated) loginAdmin();
                setMobileOpen(false);
                navigate('/admin/dashboard');
              }}
              className={`w-full py-2.5 px-3 rounded-xl border text-sm font-bold flex items-center justify-center gap-2 cursor-pointer ${
                isHome
                  ? 'border-white/25 bg-white/10 text-white'
                  : 'border-slate-300 text-[#0F172A]'
              }`}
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
            className={`w-full py-2 text-xs flex items-center justify-center gap-1 cursor-pointer ${
              isHome ? 'text-sky-200 hover:text-white' : 'text-slate-600 hover:text-[#0F172A]'
            }`}
          >
            <RotateCcw className="w-3.5 h-3.5" />
            {t.nav.resetDemo}
          </button>
        </div>
      )}
    </header>
  );
}
