import React from 'react';
import { Link } from 'react-router-dom';
import { MapPin, Phone, ShieldCheck, RotateCcw } from 'lucide-react';
import { BrandLogo } from './BrandLogo';
import { useApp } from '../context/AppContext';

export function Footer() {
  const { resetDemoData, platformSettings, t } = useApp();

  return (
    <footer className="bg-[#0F172A] text-slate-100 border-t border-slate-800">
      <div className="w-full max-w-[1600px] mx-auto px-4 sm:px-6 xl:px-10 py-12">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
          {/* Brand Column */}
          <div className="space-y-4">
            <BrandLogo variant="light" size="md" showTagline />
            <p className="text-sm text-slate-300 leading-relaxed">
              Paderu&apos;s own bike taxi and local village mobility platform. Connecting Paderu Town with approved surrounding villages safely and affordably.
            </p>
            <div className="inline-flex items-center gap-2 text-xs bg-slate-800 px-3 py-1.5 rounded-full text-amber-300 border border-amber-400/30">
              <MapPin className="w-3.5 h-3.5" />
              <span>Paderu, ASR District, AP 531024</span>
            </div>
          </div>

          {/* Passenger Links */}
          <div>
            <h4 className="font-display font-bold text-amber-400 text-sm uppercase tracking-wider mb-3">
              {t.footer.passengers}
            </h4>
            <ul className="space-y-2 text-sm text-slate-300">
              <li><Link to="/book" className="hover:text-amber-300">{t.nav.book}</Link></li>
              <li><Link to="/book/ride-type" className="hover:text-amber-300">{t.booking.selectRideType}</Link></li>
              <li><Link to="/track" className="hover:text-amber-300">{t.nav.track}</Link></li>
              <li><Link to="/customer/login" className="hover:text-amber-300">{t.hero.customerLogin}</Link></li>
              <li><Link to="/customer/register" className="hover:text-amber-300">{t.nav.customer}</Link></li>
              <li><Link to="/customer/dashboard" className="hover:text-amber-300">{t.portal.customerDash}</Link></li>
            </ul>
          </div>

          {/* Riders & Operations */}
          <div>
            <h4 className="font-display font-bold text-amber-400 text-sm uppercase tracking-wider mb-3">
              {t.footer.ridersOps}
            </h4>
            <ul className="space-y-2 text-sm text-slate-300">
              <li><Link to="/driver/register" className="hover:text-amber-300">{t.hero.becomeRider}</Link></li>
              <li><Link to="/driver/login" className="hover:text-amber-300">{t.hero.driverLogin}</Link></li>
              <li><Link to="/driver/dashboard" className="hover:text-amber-300">{t.portal.driverDash}</Link></li>
              <li><Link to="/admin/login" className="hover:text-amber-300">{t.nav.admin}</Link></li>
              <li><Link to="/admin/dashboard" className="hover:text-amber-300">{t.portal.adminDash}</Link></li>
            </ul>
          </div>

          {/* Trust & Support */}
          <div className="space-y-3">
            <h4 className="font-display font-bold text-amber-400 text-sm uppercase tracking-wider">
              {t.footer.trustSupport}
            </h4>
            <ul className="space-y-2 text-sm text-slate-300">
              <li><Link to="/safety" className="hover:text-amber-300">{t.nav.safety}</Link></li>
              <li><Link to="/about" className="hover:text-amber-300">{t.nav.about}</Link></li>
              <li><Link to="/support" className="hover:text-amber-300">{t.nav.support}</Link></li>
            </ul>
            <div className="pt-2 space-y-1.5 text-xs text-slate-300">
              <p className="flex items-center gap-2">
                <Phone className="w-3.5 h-3.5 text-amber-400" />
                <span>Helpdesk: {platformSettings.supportPhone}</span>
              </p>
              <p className="flex items-center gap-2">
                <ShieldCheck className="w-3.5 h-3.5 text-sky-400" />
                <span>Emergency SOS: {platformSettings.emergencyHelpline}</span>
              </p>
            </div>
            <button
              onClick={resetDemoData}
              className="mt-2 inline-flex items-center gap-1.5 text-xs px-3 py-1.5 rounded-lg bg-slate-800 hover:bg-slate-700 text-amber-300 border border-amber-400/25 transition cursor-pointer"
            >
              <RotateCcw className="w-3.5 h-3.5" />
              {t.footer.resetDemo}
            </button>
          </div>
        </div>

        <div className="mt-10 pt-6 border-t border-white/10 flex flex-col sm:flex-row items-center justify-between gap-3 text-xs text-slate-400">
          <p>© {new Date().getFullYear()} MANA RIDE Paderu Mobility. Frontend Interactive Demo.</p>
          <p>Built for Paderu Town &amp; Approved Villages • Backend-Ready Architecture</p>
        </div>
      </div>
    </footer>
  );
}
