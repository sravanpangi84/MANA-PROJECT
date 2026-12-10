import React from 'react';
import { useLocation, useNavigate } from 'react-router-dom';
import { Bike, LayoutDashboard, ShieldCheck, UserCheck } from 'lucide-react';
import { useApp } from '../context/AppContext';

/**
 * Unified 3-in-1 Portal Switcher connecting Customer, Driver, and Admin
 * dashboards inside a single seamless website experience.
 */
export function UnifiedPortalBar({ compact = false, darkGlass = false }) {
  const {
    currentCustomer,
    currentDriver,
    isAdminAuthenticated,
    loginCustomer,
    loginDriver,
    loginAdmin,
    rides,
    drivers,
    complaints,
    t,
  } = useApp();
  const navigate = useNavigate();
  const { pathname } = useLocation();

  const openRequestsCount = rides.filter(
    (r) => (r.status === 'Requested' || r.status === 'Scheduled') && !r.driverId
  ).length;
  const activeCustomerRides = rides.filter((r) =>
    ['Requested', 'Rider Assigned', 'Arriving', 'In Progress', 'Scheduled'].includes(r.status)
  ).length;
  const pendingAlertsCount =
    drivers.filter((d) => d.approvalStatus === 'Pending').length +
    complaints.filter((c) => c.status === 'Open').length;

  const goCustomer = () => {
    if (!currentCustomer) loginCustomer('cust-101');
    navigate('/customer/dashboard');
  };

  const goDriver = () => {
    if (!currentDriver) loginDriver('drv-201');
    navigate('/driver/dashboard');
  };

  const goAdmin = () => {
    if (!isAdminAuthenticated) loginAdmin();
    navigate('/admin/dashboard');
  };

  const isCustomer = pathname.startsWith('/customer');
  const isDriver = pathname.startsWith('/driver');
  const isAdmin = pathname.startsWith('/admin');

  if (compact) {
    return (
      <div
        className={`inline-flex items-center p-1 rounded-2xl gap-1 shadow-xs ${
          darkGlass
            ? 'bg-white/10 border border-white/20 backdrop-blur-md'
            : 'bg-white/90 border border-sky-200'
        }`}
      >
        <button
          onClick={goCustomer}
          className={`px-3 py-1.5 rounded-xl text-xs font-bold inline-flex items-center gap-1.5 transition cursor-pointer ${
            isCustomer
              ? 'bg-[#0284C7] text-white shadow-sm'
              : darkGlass
                ? 'text-sky-100 hover:bg-white/15 hover:text-white'
                : 'text-[#0F172A] hover:bg-sky-50'
          }`}
        >
          <UserCheck className="w-3.5 h-3.5" />
          {t.nav.customer}
        </button>
        <button
          onClick={goDriver}
          className={`px-3 py-1.5 rounded-xl text-xs font-bold inline-flex items-center gap-1.5 transition cursor-pointer ${
            isDriver
              ? 'bg-[#0284C7] text-white shadow-sm'
              : darkGlass
                ? 'text-sky-100 hover:bg-white/15 hover:text-white'
                : 'text-[#0F172A] hover:bg-sky-50'
          }`}
        >
          <Bike className="w-3.5 h-3.5" />
          {t.nav.driver}
          {openRequestsCount > 0 && (
            <span className="px-1.5 py-0.2 rounded-full bg-[#F97316] text-white text-[10px] font-extrabold">
              {openRequestsCount}
            </span>
          )}
        </button>
        <button
          onClick={goAdmin}
          className={`px-3 py-1.5 rounded-xl text-xs font-bold inline-flex items-center gap-1.5 transition cursor-pointer ${
            isAdmin
              ? 'bg-[#0284C7] text-white shadow-sm'
              : darkGlass
                ? 'text-sky-100 hover:bg-white/15 hover:text-white'
                : 'text-[#0F172A] hover:bg-sky-50'
          }`}
        >
          <LayoutDashboard className="w-3.5 h-3.5" />
          {t.nav.admin}
        </button>
      </div>
    );
  }

  return (
    <div className="mirror-card rounded-3xl p-3 flex flex-col sm:flex-row sm:items-center justify-between gap-3">
      <div className="flex items-center gap-2 px-2">
        <ShieldCheck className="w-4 h-4 text-[#0284C7]" />
        <span className="text-xs font-bold uppercase tracking-wider text-[#0F172A]">
          {t.portal.title}
        </span>
      </div>

      <div className="grid grid-cols-3 gap-2">
        <button
          onClick={goCustomer}
          className={`px-3.5 py-2.5 rounded-2xl text-xs font-bold inline-flex items-center justify-center gap-2 transition cursor-pointer ${
            isCustomer
              ? 'bg-[#0F172A] text-amber-300 shadow-sm'
              : 'bg-sky-50 text-[#0F172A] hover:bg-sky-100 border border-sky-200'
          }`}
        >
          <UserCheck className="w-4 h-4 shrink-0" />
          <span>{t.nav.customer}</span>
          <span className="hidden sm:inline-flex px-1.5 py-0.5 rounded-full bg-black/10 text-[10px]">
            {activeCustomerRides}
          </span>
        </button>

        <button
          onClick={goDriver}
          className={`px-3.5 py-2.5 rounded-2xl text-xs font-bold inline-flex items-center justify-center gap-2 transition cursor-pointer ${
            isDriver
              ? 'bg-[#0F172A] text-amber-300 shadow-sm'
              : 'bg-sky-50 text-[#0F172A] hover:bg-sky-100 border border-sky-200'
          }`}
        >
          <Bike className="w-4 h-4 shrink-0" />
          <span>{t.nav.driver}</span>
          {openRequestsCount > 0 && (
            <span className="px-1.5 py-0.5 rounded-full bg-[#F97316] text-white text-[10px] font-extrabold">
              {openRequestsCount} {t.portal.newLabel}
            </span>
          )}
        </button>

        <button
          onClick={goAdmin}
          className={`px-3.5 py-2.5 rounded-2xl text-xs font-bold inline-flex items-center justify-center gap-2 transition cursor-pointer ${
            isAdmin
              ? 'bg-[#0F172A] text-amber-300 shadow-sm'
              : 'bg-sky-50 text-[#0F172A] hover:bg-sky-100 border border-sky-200'
          }`}
        >
          <LayoutDashboard className="w-4 h-4 shrink-0" />
          <span>{t.nav.admin}</span>
          {pendingAlertsCount > 0 && (
            <span className="hidden sm:inline-flex px-1.5 py-0.5 rounded-full bg-amber-200 text-amber-950 text-[10px] font-extrabold">
              {pendingAlertsCount}
            </span>
          )}
        </button>
      </div>
    </div>
  );
}
