import React from 'react';
import { Link, useLocation } from 'react-router-dom';
import {
  Bike,
  CalendarClock,
  CheckCircle2,
  KeyRound,
  LayoutDashboard,
  MapPin,
  Navigation,
  ShieldCheck,
} from 'lucide-react';
import { useApp } from '../context/AppContext';
import { StatusBadge } from '../components/StatusBadge';

export function BookingConfirmationPage() {
  const { rides, activeRideId, setActiveRideId } = useApp();
  const location = useLocation();
  const targetId = location.state?.rideId || activeRideId;
  const ride = rides.find((r) => r.id === targetId) || rides[0];

  if (!ride) {
    return (
      <div className="max-w-xl mx-auto px-4 py-16 text-center space-y-4">
        <h1 className="font-display text-2xl font-bold text-[#0F172A]">No Booking Found</h1>
        <Link
          to="/book"
          className="inline-flex px-5 py-2.5 rounded-xl bg-[#0F172A] text-white font-bold text-sm"
        >
          Book a Ride
        </Link>
      </div>
    );
  }

  return (
    <div className="max-w-2xl mx-auto px-4 sm:px-6 py-10 sm:py-14">
      <div className="bg-white rounded-3xl border border-[#BAE6FD] shadow-sm overflow-hidden">
        {/* Success Header */}
        <div className="bg-gradient-to-r from-[#0F172A] to-[#0284C7] text-white p-6 sm:p-8 text-center space-y-3">
          <div className="w-16 h-16 rounded-full bg-[#FBBF24] text-[#0F172A] flex items-center justify-center mx-auto shadow-lg">
            <CheckCircle2 className="w-9 h-9" />
          </div>
          <span className="inline-block text-xs font-bold uppercase tracking-wider text-[#FBBF24]">
            Step 3 of 3 • Booking Confirmed
          </span>
          <h1 className="font-display text-2xl sm:text-3xl font-extrabold">
            Your MANA RIDE is Confirmed!
          </h1>
          <p className="text-sm text-sky-100">
            Booking Reference: <span className="font-mono font-bold text-white">{ride.id}</span>
          </p>
        </div>

        {/* Details Body */}
        <div className="p-6 sm:p-8 space-y-6">
          <div className="flex flex-wrap items-center justify-between gap-3 pb-4 border-b border-[#E0F2FE]">
            <div>
              <p className="text-xs text-[#475569]">Current Status</p>
              <div className="mt-1">
                <StatusBadge status={ride.status} />
              </div>
            </div>
            <div className="bg-[#F8FAFC] border border-[#BAE6FD] rounded-2xl px-4 py-2.5 text-center">
              <p className="text-[11px] font-bold uppercase text-[#475569] flex items-center justify-center gap-1">
                <KeyRound className="w-3.5 h-3.5 text-[#EA580C]" />
                Ride Start PIN
              </p>
              <p className="text-xl font-mono font-extrabold text-[#0F172A] tracking-widest">
                {ride.otp}
              </p>
            </div>
          </div>

          <div className="space-y-3 text-sm">
            <div className="flex items-start gap-3">
              <MapPin className="w-4 h-4 text-[#EA580C] mt-1 shrink-0" />
              <div>
                <p className="text-xs text-[#475569]">Pickup</p>
                <p className="font-bold text-[#0F172A]">{ride.pickupLocation}</p>
              </div>
            </div>
            <div className="flex items-start gap-3">
              <Navigation className="w-4 h-4 text-[#0F172A] mt-1 shrink-0" />
              <div>
                <p className="text-xs text-[#475569]">Drop Destination</p>
                <p className="font-bold text-[#0F172A]">{ride.dropLocation}</p>
              </div>
            </div>
          </div>

          <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 bg-[#F8FAFC] rounded-2xl p-4 border border-[#BAE6FD] text-center">
            <div>
              <p className="text-[11px] text-[#475569]">Ride Type</p>
              <p className="font-bold text-sm text-[#0F172A] capitalize">
                {ride.rideType === 'bike' ? 'Bike Ride' : 'Local Carrier'}
              </p>
            </div>
            <div>
              <p className="text-[11px] text-[#475569]">Distance</p>
              <p className="font-bold text-sm text-[#0F172A]">{ride.distanceKm} km</p>
            </div>
            <div>
              <p className="text-[11px] text-[#475569]">Est. Duration</p>
              <p className="font-bold text-sm text-[#0F172A]">{ride.durationMin} mins</p>
            </div>
            <div>
              <p className="text-[11px] text-[#475569]">Estimated Fare</p>
              <p className="font-extrabold text-base text-[#EA580C]">₹{ride.fare}</p>
            </div>
          </div>

          {ride.isScheduled && (
            <div className="bg-violet-50 border border-violet-200 rounded-2xl p-4 flex items-center gap-3 text-sm text-violet-900">
              <CalendarClock className="w-5 h-5 shrink-0" />
              <span>
                Scheduled for <strong>{ride.scheduledFor?.replace('T', ' at ')}</strong>. A verified Paderu rider will be assigned prior to pickup.
              </span>
            </div>
          )}

          {ride.driverName ? (
            <div className="bg-amber-50 border border-amber-200 rounded-2xl p-4 flex items-center justify-between gap-4">
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 rounded-xl bg-[#0F172A] text-[#FBBF24] flex items-center justify-center">
                  <Bike className="w-5 h-5" />
                </div>
                <div>
                  <p className="text-xs font-bold text-[#EA580C]">Assigned Verified Rider</p>
                  <p className="font-bold text-sm text-[#0F172A]">{ride.driverName}</p>
                  <p className="text-xs text-[#475569]">
                    {ride.vehicleModel} • {ride.vehicleNumber}
                  </p>
                </div>
              </div>
              <ShieldCheck className="w-6 h-6 text-[#0284C7] shrink-0" />
            </div>
          ) : (
            <div className="bg-amber-50 border border-amber-200 rounded-2xl p-4 flex flex-col sm:flex-row sm:items-center justify-between gap-3 text-xs text-amber-900">
              <span>
                Your ride request is now live in the <strong>Driver Dashboard</strong> waiting for a rider to Accept or Reject.
              </span>
              <Link
                to="/driver/dashboard"
                className="shrink-0 px-3.5 py-2 rounded-xl bg-[#0F172A] text-[#FBBF24] font-bold text-center"
              >
                Open Driver Dashboard
              </Link>
            </div>
          )}

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 pt-2">
            <Link
              to="/track"
              onClick={() => setActiveRideId(ride.id)}
              className="py-3 px-4 rounded-xl bg-[#0F172A] hover:bg-[#1E293B] text-white font-bold text-sm text-center"
            >
              Track Ride Status
            </Link>
            <Link
              to="/customer/dashboard"
              className="py-3 px-4 rounded-xl bg-[#E0F2FE] hover:bg-[#BAE6FD] text-[#0F172A] font-bold text-sm text-center inline-flex items-center justify-center gap-1.5"
            >
              <LayoutDashboard className="w-4 h-4" />
              Customer Dashboard
            </Link>
          </div>
        </div>
      </div>
    </div>
  );
}
