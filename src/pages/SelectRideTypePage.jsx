import React from 'react';
import { Link, useNavigate } from 'react-router-dom';
import {
  ArrowLeft,
  ArrowRight,
  Bike,
  Car,
  CheckCircle2,
  Clock,
  Navigation,
  Repeat,
  ShieldCheck,
  Users,
} from 'lucide-react';
import { calculateRouteMetrics, useApp } from '../context/AppContext';

export function SelectRideTypePage() {
  const {
    villages,
    fareConfig,
    bookingDraft,
    updateBookingDraft,
    confirmBooking,
  } = useApp();
  const navigate = useNavigate();

  const metrics = calculateRouteMetrics(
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

  const rideOptions = [
    {
      id: 'bike',
      title: 'MANA Bike Ride',
      subtitle: 'Fast solo pillion motorcycle taxi • Ideal for Paderu ghat roads & narrow village paths',
      icon: Bike,
      seats: '1 Passenger + Helmet Provided',
      fare: metrics.bikeFare,
      eta: '4-7 mins arrival (Demo)',
      badge: 'Most Popular',
    },
    {
      id: 'local',
      title: 'Local Passenger Ride',
      subtitle: 'Covered 3-wheeler / local village carrier • Ideal for families, bags & market produce',
      icon: Car,
      seats: 'Up to 3 Passengers',
      fare: metrics.localFare,
      eta: '7-12 mins arrival (Demo)',
      badge: 'Family & Luggage',
    },
  ];

  const handleConfirm = () => {
    const ride = confirmBooking();
    navigate('/booking/confirmation', { state: { rideId: ride.id } });
  };

  return (
    <div className="max-w-4xl mx-auto px-4 sm:px-6 py-8 sm:py-12 space-y-6">
      <div className="flex items-center justify-between gap-4">
        <div>
          <span className="text-xs font-bold uppercase tracking-wider text-[#EA580C]">
            Step 2 of 3 • Vehicle &amp; Fare Selection
          </span>
          <h1 className="font-display text-3xl font-bold text-[#0F172A] mt-1">
            Select Ride Type
          </h1>
        </div>
        <Link
          to="/book"
          className="inline-flex items-center gap-1.5 text-sm font-bold text-[#0F172A] hover:underline"
        >
          <ArrowLeft className="w-4 h-4" />
          Edit Route
        </Link>
      </div>

      {/* Route Summary Banner */}
      <div className="bg-white rounded-3xl border border-[#BAE6FD] p-5 shadow-sm flex flex-wrap items-center justify-between gap-4">
        <div className="space-y-1">
          <p className="text-xs font-bold text-[#475569] uppercase">Selected Journey</p>
          <p className="text-sm sm:text-base font-bold text-[#0F172A]">
            {bookingDraft.pickupLocation} → {bookingDraft.dropLocation}
          </p>
          <div className="flex flex-wrap gap-2 pt-1">
            <span className="inline-flex items-center gap-1 text-xs bg-[#F8FAFC] px-2.5 py-1 rounded-lg border border-[#BAE6FD] font-semibold">
              <Navigation className="w-3.5 h-3.5 text-[#EA580C]" />
              {metrics.distanceKm} km
            </span>
            <span className="inline-flex items-center gap-1 text-xs bg-[#F8FAFC] px-2.5 py-1 rounded-lg border border-[#BAE6FD] font-semibold">
              <Clock className="w-3.5 h-3.5 text-[#EA580C]" />
              ~{metrics.durationMin} mins
            </span>
            {bookingDraft.tripMode === 'round-trip' && (
              <span className="inline-flex items-center gap-1 text-xs bg-amber-100 text-[#0F172A] px-2.5 py-1 rounded-lg font-bold">
                <Repeat className="w-3.5 h-3.5" />
                Round Trip
              </span>
            )}
            {bookingDraft.isShared && (
              <span className="inline-flex items-center gap-1 text-xs bg-sky-100 text-sky-900 px-2.5 py-1 rounded-lg font-bold">
                <Users className="w-3.5 h-3.5" />
                Shared Request
              </span>
            )}
          </div>
        </div>
        {bookingDraft.isScheduled && (
          <div className="bg-violet-50 border border-violet-200 px-3.5 py-2 rounded-xl text-xs font-bold text-violet-900">
            Scheduled: {bookingDraft.scheduledDate} at {bookingDraft.scheduledTime}
          </div>
        )}
      </div>

      {/* Ride Options */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
        {rideOptions.map((opt) => {
          const Icon = opt.icon;
          const selected = bookingDraft.rideType === opt.id;
          return (
            <button
              key={opt.id}
              type="button"
              onClick={() => updateBookingDraft({ rideType: opt.id })}
              className={`text-left rounded-3xl p-6 border-2 transition cursor-pointer flex flex-col justify-between ${
                selected
                  ? 'bg-[#0F172A] text-white border-[#FBBF24] shadow-xl'
                  : 'bg-white text-[#0F172A] border-[#BAE6FD] hover:border-[#F97316]'
              }`}
            >
              <div>
                <div className="flex items-start justify-between gap-2 mb-4">
                  <div
                    className={`w-12 h-12 rounded-2xl flex items-center justify-center ${
                      selected ? 'bg-[#FBBF24] text-[#0F172A]' : 'bg-[#E0F2FE] text-[#0F172A]'
                    }`}
                  >
                    <Icon className="w-6 h-6" />
                  </div>
                  <span
                    className={`text-xs font-bold px-2.5 py-1 rounded-full ${
                      selected
                        ? 'bg-[#FBBF24]/20 text-[#FBBF24]'
                        : 'bg-amber-100 text-[#0F172A]'
                    }`}
                  >
                    {opt.badge}
                  </span>
                </div>

                <h2 className="font-display text-xl font-bold">{opt.title}</h2>
                <p
                  className={`text-sm mt-1.5 leading-relaxed ${
                    selected ? 'text-sky-100/85' : 'text-[#475569]'
                  }`}
                >
                  {opt.subtitle}
                </p>
              </div>

              <div className="mt-6 pt-4 border-t border-current/15 flex items-end justify-between">
                <div className="text-xs space-y-1">
                  <p className="font-semibold">{opt.seats}</p>
                  <p className={selected ? 'text-[#FBBF24]' : 'text-[#EA580C]'}>{opt.eta}</p>
                </div>
                <div className="text-right">
                  <p className="text-[11px] opacity-75">Est. Fare</p>
                  <p className="text-2xl font-extrabold">₹{opt.fare}</p>
                </div>
              </div>
            </button>
          );
        })}
      </div>

      {/* Safety Notice & Confirm Action */}
      <div className="bg-[#F8FAFC] rounded-3xl border border-[#BAE6FD] p-5 flex flex-col sm:flex-row items-center justify-between gap-4">
        <div className="flex items-start gap-3 text-xs text-[#475569]">
          <ShieldCheck className="w-5 h-5 text-[#EA580C] shrink-0 mt-0.5" />
          <div>
            <p className="font-bold text-[#0F172A]">
              Helmet &amp; Local Verification Standard
            </p>
            <p>
              Pay via Cash or UPI directly to the verified driver at ride completion (Online payment gateway ready for future backend).
            </p>
          </div>
        </div>

        <button
          type="button"
          onClick={handleConfirm}
          className="w-full sm:w-auto shrink-0 px-7 py-3.5 rounded-2xl bg-[#FBBF24] hover:bg-[#F97316] text-[#0F172A] font-extrabold text-sm inline-flex items-center justify-center gap-2 shadow-md transition cursor-pointer"
        >
          <CheckCircle2 className="w-5 h-5" />
          Confirm Booking (₹{metrics.estimatedFare})
          <ArrowRight className="w-4 h-4" />
        </button>
      </div>
    </div>
  );
}
