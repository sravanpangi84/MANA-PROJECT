import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import {
  ArrowRight,
  CalendarClock,
  LocateFixed,
  MapPin,
  Navigation,
  Repeat,
  ShieldCheck,
  Users,
} from 'lucide-react';
import { MapPlaceholder } from '../components/MapPlaceholder';
import { calculateRouteMetrics, useApp } from '../context/AppContext';

export function BookRidePage() {
  const {
    villages,
    fareConfig,
    platformSettings,
    bookingDraft,
    updateBookingDraft,
    t,
  } = useApp();
  const navigate = useNavigate();
  const [locNotice, setLocNotice] = useState('');

  const activeVillages = villages.filter((v) => v.active);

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

  const handleUseCurrentLocation = () => {
    updateBookingDraft({
      pickupVillageId: 'v-paderu-town',
      pickupLocation: 'Paderu RTC Bus Stand (Detected Demo Location)',
    });
    setLocNotice('Demo GPS set to Paderu RTC Bus Stand within approved service area.');
    setTimeout(() => setLocNotice(''), 4000);
  };

  const handleContinue = (e) => {
    e.preventDefault();
    navigate('/book/ride-type');
  };

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 sm:py-12">
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-8">
        <div>
          <span className="text-xs font-bold uppercase tracking-wider text-[#EA580C]">
            {t.booking.step1}
          </span>
          <h1 className="font-display text-3xl sm:text-4xl font-bold text-[#0F172A] mt-1">
            {t.booking.title}
          </h1>
          <p className="text-sm text-[#475569] mt-1">
            {t.booking.subtitle}
          </p>
        </div>

        <div className="inline-flex items-center gap-2 px-3.5 py-2 rounded-2xl bg-amber-100 text-[#0F172A] text-xs font-bold border border-amber-300">
          <ShieldCheck className="w-4 h-4 text-[#EA580C]" />
          <span>Service Area: Paderu &amp; {activeVillages.length - 1} Approved Villages</span>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
        {/* Booking Form */}
        <form
          onSubmit={handleContinue}
          className="lg:col-span-5 bg-white rounded-3xl border border-[#BAE6FD] p-6 shadow-sm space-y-5"
        >
          {/* Pickup Village + Location */}
          <div className="space-y-2.5">
            <div className="flex items-center justify-between">
              <label className="text-xs font-bold uppercase tracking-wider text-[#0F172A]">
                {t.booking.pickupVillage}
              </label>
              <button
                type="button"
                onClick={handleUseCurrentLocation}
                className="inline-flex items-center gap-1 text-xs font-bold text-[#0284C7] hover:text-[#0F172A] bg-[#E0F2FE] px-2.5 py-1 rounded-lg cursor-pointer"
              >
                <LocateFixed className="w-3.5 h-3.5 text-[#EA580C]" />
                {t.booking.currentLocation}
              </button>
            </div>

            <select
              value={bookingDraft.pickupVillageId}
              onChange={(e) => {
                const v = activeVillages.find((item) => item.id === e.target.value);
                updateBookingDraft({
                  pickupVillageId: e.target.value,
                  pickupLocation: v?.landmarks?.[0] || v?.name || '',
                });
              }}
              className="w-full px-3.5 py-2.5 rounded-xl border border-[#BAE6FD] bg-[#F8FAFC] text-sm font-medium focus:outline-none focus:ring-2 focus:ring-[#F97316]"
            >
              {activeVillages.map((v) => (
                <option key={v.id} value={v.id}>
                  {v.name} — {v.zone}
                </option>
              ))}
            </select>

            <div className="relative">
              <MapPin className="w-4 h-4 text-[#EA580C] absolute left-3.5 top-3" />
              <input
                type="text"
                required
                value={bookingDraft.pickupLocation}
                onChange={(e) => updateBookingDraft({ pickupLocation: e.target.value })}
                placeholder="Specific pickup landmark (e.g. Bus Stand Gate 1)"
                className="w-full pl-10 pr-4 py-2.5 rounded-xl border border-[#BAE6FD] bg-white text-sm focus:outline-none focus:ring-2 focus:ring-[#F97316]"
              />
            </div>

            {locNotice && (
              <p className="text-xs text-sky-700 bg-sky-50 border border-sky-200 rounded-lg px-3 py-1.5">
                {locNotice}
              </p>
            )}
          </div>

          {/* Drop Village + Location */}
          <div className="space-y-2.5">
            <label className="block text-xs font-bold uppercase tracking-wider text-[#0F172A]">
              Drop Village / Destination
            </label>
            <select
              value={bookingDraft.dropVillageId}
              onChange={(e) => {
                const v = activeVillages.find((item) => item.id === e.target.value);
                updateBookingDraft({
                  dropVillageId: e.target.value,
                  dropLocation: v?.landmarks?.[0] || v?.name || '',
                });
              }}
              className="w-full px-3.5 py-2.5 rounded-xl border border-[#BAE6FD] bg-[#F8FAFC] text-sm font-medium focus:outline-none focus:ring-2 focus:ring-[#F97316]"
            >
              {activeVillages.map((v) => (
                <option key={v.id} value={v.id}>
                  {v.name} — {v.zone}
                </option>
              ))}
            </select>

            <div className="relative">
              <Navigation className="w-4 h-4 text-[#0F172A] absolute left-3.5 top-3" />
              <input
                type="text"
                required
                value={bookingDraft.dropLocation}
                onChange={(e) => updateBookingDraft({ dropLocation: e.target.value })}
                placeholder="Drop point / landmark"
                className="w-full pl-10 pr-4 py-2.5 rounded-xl border border-[#BAE6FD] bg-white text-sm focus:outline-none focus:ring-2 focus:ring-[#F97316]"
              />
            </div>
          </div>

          {/* Trip Mode: One-Way vs Round-Trip */}
          <div>
            <label className="block text-xs font-bold uppercase tracking-wider text-[#0F172A] mb-2">
              {t.booking.journeyType}
            </label>
            <div className="grid grid-cols-2 gap-2.5">
              <button
                type="button"
                onClick={() => updateBookingDraft({ tripMode: 'one-way' })}
                className={`py-2.5 px-3 rounded-xl border text-sm font-bold transition cursor-pointer ${
                  bookingDraft.tripMode === 'one-way'
                    ? 'bg-[#0F172A] text-[#FBBF24] border-[#0F172A]'
                    : 'bg-[#F8FAFC] text-[#0F172A] border-[#BAE6FD]'
                }`}
              >
                {t.booking.oneWay}
              </button>
              <button
                type="button"
                onClick={() => updateBookingDraft({ tripMode: 'round-trip' })}
                className={`py-2.5 px-3 rounded-xl border text-sm font-bold flex items-center justify-center gap-1.5 transition cursor-pointer ${
                  bookingDraft.tripMode === 'round-trip'
                    ? 'bg-[#0F172A] text-[#FBBF24] border-[#0F172A]'
                    : 'bg-[#F8FAFC] text-[#0F172A] border-[#BAE6FD]'
                }`}
              >
                <Repeat className="w-4 h-4" />
                {t.booking.roundTrip} (-{fareConfig.roundTripDiscountPct}%)
              </button>
            </div>
          </div>

          {/* Share Ride & Scheduled Ride Toggles */}
          <div className="space-y-3 pt-1">
            {platformSettings.allowShareRide && (
              <label className="flex items-start gap-3 p-3.5 rounded-2xl bg-[#F8FAFC] border border-[#BAE6FD] cursor-pointer">
                <input
                  type="checkbox"
                  checked={bookingDraft.isShared}
                  onChange={(e) => updateBookingDraft({ isShared: e.target.checked })}
                  className="mt-1 w-4 h-4 accent-[#0F172A]"
                />
                <div className="text-xs">
                  <p className="font-bold text-[#0F172A] flex items-center gap-1.5">
                    <Users className="w-3.5 h-3.5 text-[#EA580C]" />
                    Request Shared Ride (Save {fareConfig.shareRideDiscountPct}%)
                  </p>
                  <p className="text-[#475569] mt-0.5">
                    Subject to helmet/safety rules &amp; fellow passenger / driver availability on your route.
                  </p>
                </div>
              </label>
            )}

            {platformSettings.allowScheduledRides && (
              <div className="p-3.5 rounded-2xl bg-[#F8FAFC] border border-[#BAE6FD] space-y-3">
                <label className="flex items-center gap-3 cursor-pointer">
                  <input
                    type="checkbox"
                    checked={bookingDraft.isScheduled}
                    onChange={(e) => updateBookingDraft({ isScheduled: e.target.checked })}
                    className="w-4 h-4 accent-[#0F172A]"
                  />
                  <span className="text-xs font-bold text-[#0F172A] flex items-center gap-1.5">
                    <CalendarClock className="w-3.5 h-3.5 text-[#EA580C]" />
                    Schedule Ride for Future Date &amp; Time
                  </span>
                </label>

                {bookingDraft.isScheduled && (
                  <div className="grid grid-cols-2 gap-2.5 pt-1">
                    <input
                      type="date"
                      value={bookingDraft.scheduledDate}
                      onChange={(e) => updateBookingDraft({ scheduledDate: e.target.value })}
                      className="px-3 py-2 rounded-xl border border-[#BAE6FD] bg-white text-xs font-semibold"
                    />
                    <input
                      type="time"
                      value={bookingDraft.scheduledTime}
                      onChange={(e) => updateBookingDraft({ scheduledTime: e.target.value })}
                      className="px-3 py-2 rounded-xl border border-[#BAE6FD] bg-white text-xs font-semibold"
                    />
                  </div>
                )}
              </div>
            )}
          </div>

          {/* Fare Preview Pill */}
          <div className="bg-[#0F172A] text-white rounded-2xl p-4 flex items-center justify-between">
            <div>
              <p className="text-xs text-sky-200">{t.booking.estimatedFare} ({metrics.distanceKm} km)</p>
              <p className="text-2xl font-extrabold text-[#FBBF24]">₹{metrics.estimatedFare}</p>
            </div>
            <button
              type="submit"
              className="px-5 py-3 rounded-xl bg-[#FBBF24] hover:bg-[#F97316] text-[#0F172A] font-extrabold text-sm inline-flex items-center gap-2 transition cursor-pointer"
            >
              {t.booking.selectRideType}
              <ArrowRight className="w-4 h-4" />
            </button>
          </div>
        </form>

        {/* Interactive Map Placeholder */}
        <div className="lg:col-span-7 space-y-4">
          <MapPlaceholder
            pickupVillageId={bookingDraft.pickupVillageId}
            dropVillageId={bookingDraft.dropVillageId}
            distanceKm={metrics.distanceKm}
            durationMin={metrics.durationMin}
            onSelectVillage={(v) =>
              updateBookingDraft({
                dropVillageId: v.id,
                dropLocation: v.landmarks?.[0] || v.name,
              })
            }
          />
        </div>
      </div>
    </div>
  );
}
