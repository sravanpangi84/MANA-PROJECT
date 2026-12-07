import React from 'react';
import { Link, useNavigate } from 'react-router-dom';
import {
  Bike,
  CalendarClock,
  LogOut,
  MapPin,
  Navigation,
  Plus,
  User,
  XCircle,
} from 'lucide-react';
import { StatusBadge } from '../components/StatusBadge';
import { UnifiedPortalBar } from '../components/UnifiedPortalBar';
import { useApp } from '../context/AppContext';

export function CustomerDashboardPage() {
  const {
    currentCustomer,
    rides,
    cancelRide,
    setActiveRideId,
    logoutCustomer,
    t,
  } = useApp();
  const navigate = useNavigate();

  if (!currentCustomer) {
    return (
      <div className="max-w-lg mx-auto px-4 py-16 text-center space-y-4">
        <h1 className="font-display text-2xl font-bold text-[#0F172A]">
          Customer Sign-In Required
        </h1>
        <p className="text-sm text-[#475569]">
          Please sign in to view your Paderu ride history, profile, and active trips.
        </p>
        <Link
          to="/customer/login"
          className="inline-flex px-6 py-3 rounded-xl bg-[#0F172A] text-white font-bold text-sm"
        >
          Go to Customer Login
        </Link>
      </div>
    );
  }

  const myRides = rides.filter((r) => r.customerId === currentCustomer.id);
  const activeRides = myRides.filter((r) =>
    ['Requested', 'Rider Assigned', 'Arriving', 'In Progress', 'Scheduled'].includes(r.status)
  );
  const pastRides = myRides.filter((r) => ['Completed', 'Cancelled'].includes(r.status));

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 sm:py-12 space-y-6">
      <UnifiedPortalBar />
      {/* Profile & Quick Actions */}
      <div className="bg-gradient-to-r from-[#0F172A] to-[#1E293B] text-white rounded-3xl p-6 sm:p-8 flex flex-col md:flex-row md:items-center justify-between gap-6">
        <div className="flex items-center gap-4">
          <div className="w-16 h-16 rounded-2xl bg-[#FBBF24] text-[#0F172A] flex items-center justify-center font-display text-2xl font-extrabold shrink-0">
            {currentCustomer.name.charAt(0)}
          </div>
          <div>
            <span className="text-xs font-bold uppercase tracking-wider text-[#FBBF24]">
              {t.dashboards.customerProfile}
            </span>
            <h1 className="font-display text-2xl sm:text-3xl font-bold">
              {currentCustomer.name}
            </h1>
            <p className="text-sm text-sky-100/85">
              {currentCustomer.phone} • {currentCustomer.village}
            </p>
          </div>
        </div>

        <div className="flex flex-wrap gap-3">
          <Link
            to="/book"
            className="px-5 py-3 rounded-xl bg-[#FBBF24] hover:bg-[#F97316] text-[#0F172A] font-extrabold text-sm inline-flex items-center gap-2"
          >
            <Plus className="w-4 h-4" />
            {t.dashboards.bookNewRide}
          </Link>
          <button
            onClick={() => {
              logoutCustomer();
              navigate('/customer/login');
            }}
            className="px-4 py-3 rounded-xl bg-white/10 hover:bg-white/20 text-white text-sm font-semibold inline-flex items-center gap-2 cursor-pointer"
          >
            <LogOut className="w-4 h-4" />
            {t.dashboards.logout}
          </button>
        </div>
      </div>

      {/* Stats */}
      <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
        <div className="bg-white rounded-2xl border border-[#BAE6FD] p-5">
          <p className="text-xs font-semibold text-[#475569]">Active / Scheduled Rides</p>
          <p className="text-3xl font-extrabold text-[#0F172A] mt-1">{activeRides.length}</p>
        </div>
        <div className="bg-white rounded-2xl border border-[#BAE6FD] p-5">
          <p className="text-xs font-semibold text-[#475569]">Total Completed Trips</p>
          <p className="text-3xl font-extrabold text-[#EA580C] mt-1">
            {currentCustomer.totalRides}
          </p>
        </div>
        <div className="bg-white rounded-2xl border border-[#BAE6FD] p-5">
          <p className="text-xs font-semibold text-[#475569]">Member Since</p>
          <p className="text-xl font-bold text-[#0F172A] mt-2 flex items-center gap-2">
            <User className="w-5 h-5 text-[#0284C7]" />
            {currentCustomer.joinedAt}
          </p>
        </div>
      </div>

      {/* Active & Scheduled Rides */}
      <section className="space-y-4">
        <h2 className="font-display text-xl font-bold text-[#0F172A]">
          {t.dashboards.activeScheduled}
        </h2>
        {activeRides.length === 0 ? (
          <div className="bg-white rounded-3xl border border-[#BAE6FD] p-8 text-center text-sm text-[#475569]">
            You have no active rides right now.{' '}
            <Link to="/book" className="font-bold text-[#0F172A] underline">
              Book a ride in Paderu
            </Link>
            .
          </div>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            {activeRides.map((ride) => (
              <div
                key={ride.id}
                className="bg-white rounded-3xl border border-[#BAE6FD] p-5 shadow-sm space-y-4"
              >
                <div className="flex items-center justify-between gap-2">
                  <span className="font-mono text-xs font-bold text-[#475569]">{ride.id}</span>
                  <StatusBadge status={ride.status} />
                </div>

                <div className="space-y-1.5 text-sm">
                  <p className="flex items-center gap-2 font-semibold text-[#0F172A]">
                    <MapPin className="w-4 h-4 text-[#EA580C] shrink-0" />
                    {ride.pickupLocation}
                  </p>
                  <p className="flex items-center gap-2 font-semibold text-[#0F172A]">
                    <Navigation className="w-4 h-4 text-[#0F172A] shrink-0" />
                    {ride.dropLocation}
                  </p>
                </div>

                {ride.isScheduled && (
                  <p className="text-xs text-violet-700 font-semibold flex items-center gap-1.5">
                    <CalendarClock className="w-4 h-4" />
                    Scheduled: {ride.scheduledFor?.replace('T', ' ')}
                  </p>
                )}

                <div className="flex items-center justify-between pt-3 border-t border-[#E0F2FE]">
                  <div>
                    <p className="text-xs text-[#475569]">
                      <Bike className="w-3.5 h-3.5 inline mr-1" />
                      {ride.driverName || 'Assigning Rider'}
                    </p>
                    <p className="font-extrabold text-[#0F172A]">₹{ride.fare}</p>
                  </div>
                  <div className="flex gap-2">
                    <Link
                      to="/track"
                      onClick={() => setActiveRideId(ride.id)}
                      className="px-3.5 py-2 rounded-xl bg-[#0F172A] text-white text-xs font-bold"
                    >
                      Track
                    </Link>
                    <button
                      onClick={() => cancelRide(ride.id)}
                      className="px-3 py-2 rounded-xl bg-rose-50 text-rose-700 text-xs font-bold inline-flex items-center gap-1 cursor-pointer"
                    >
                      <XCircle className="w-3.5 h-3.5" />
                      Cancel
                    </button>
                  </div>
                </div>
              </div>
            ))}
          </div>
        )}
      </section>

      {/* Booking History */}
      <section className="space-y-4">
        <h2 className="font-display text-xl font-bold text-[#0F172A]">{t.dashboards.bookingHistory}</h2>
        <div className="bg-white rounded-3xl border border-[#BAE6FD] overflow-hidden">
          <div className="overflow-x-auto">
            <table className="w-full text-left text-sm">
              <thead className="bg-[#F8FAFC] border-b border-[#BAE6FD] text-xs uppercase text-[#475569]">
                <tr>
                  <th className="py-3.5 px-4">Ride ID</th>
                  <th className="py-3.5 px-4">Route</th>
                  <th className="py-3.5 px-4">Type</th>
                  <th className="py-3.5 px-4">Fare</th>
                  <th className="py-3.5 px-4">Status</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-[#E0F2FE]">
                {pastRides.length === 0 ? (
                  <tr>
                    <td colSpan={5} className="py-6 text-center text-[#475569]">
                      No completed or cancelled rides yet.
                    </td>
                  </tr>
                ) : (
                  pastRides.map((r) => (
                    <tr key={r.id} className="hover:bg-[#F8FAFC]/70">
                      <td className="py-3.5 px-4 font-mono text-xs font-bold">{r.id}</td>
                      <td className="py-3.5 px-4">
                        <span className="font-semibold text-[#0F172A]">{r.pickupLocation}</span>
                        <span className="text-[#475569]"> → {r.dropLocation}</span>
                      </td>
                      <td className="py-3.5 px-4 capitalize text-xs font-semibold">
                        {r.rideType} ({r.tripMode})
                      </td>
                      <td className="py-3.5 px-4 font-bold text-[#0F172A]">₹{r.fare}</td>
                      <td className="py-3.5 px-4">
                        <StatusBadge status={r.status} />
                      </td>
                    </tr>
                  ))
                )}
              </tbody>
            </table>
          </div>
        </div>
      </section>
    </div>
  );
}
