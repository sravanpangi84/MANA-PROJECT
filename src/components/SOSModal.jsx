import React, { useState } from 'react';
import { AlertTriangle, PhoneCall, ShieldAlert, X, CheckCircle2, Share2 } from 'lucide-react';
import { useApp } from '../context/AppContext';

export function SOSModal() {
  const { sosOpen, setSosOpen, platformSettings, rides, activeRideId, submitComplaint, currentCustomer } = useApp();
  const [triggered, setTriggered] = useState(false);

  if (!sosOpen) return null;

  const activeRide = rides.find((r) => r.id === activeRideId);

  const handleTriggerAlert = () => {
    submitComplaint({
      reporterName: currentCustomer?.name || 'Passenger SOS Alert',
      reporterRole: 'Customer (SOS)',
      rideId: activeRide?.id || 'Active Session',
      category: 'Emergency SOS',
      description: `SOS Emergency button triggered in Paderu service area. Route: ${
        activeRide ? `${activeRide.pickupLocation} -> ${activeRide.dropLocation}` : 'General Safety Request'
      }.`,
    });
    setTriggered(true);
  };

  const handleClose = () => {
    setTriggered(false);
    setSosOpen(false);
  };

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center bg-black/60 backdrop-blur-sm p-4"
      role="dialog"
      aria-modal="true"
      aria-labelledby="sos-title"
    >
      <div className="bg-white rounded-3xl max-w-md w-full p-6 shadow-2xl border-2 border-rose-200 relative">
        <button
          onClick={handleClose}
          className="absolute top-4 right-4 p-2 rounded-full hover:bg-gray-100 text-gray-500"
          aria-label="Close SOS modal"
        >
          <X className="w-5 h-5" />
        </button>

        <div className="flex items-center gap-3 mb-4">
          <div className="w-12 h-12 rounded-2xl bg-rose-100 text-rose-600 flex items-center justify-center">
            <ShieldAlert className="w-7 h-7" />
          </div>
          <div>
            <h3 id="sos-title" className="text-xl font-bold text-[#1A231E]">
              MANA RIDE Emergency SOS
            </h3>
            <p className="text-xs text-rose-600 font-semibold">
              Paderu Safety Response Desk (Demo Simulation)
            </p>
          </div>
        </div>

        {triggered ? (
          <div className="bg-sky-50 border border-sky-200 rounded-2xl p-4 text-sm text-[#0F172A] space-y-2">
            <div className="flex items-center gap-2 font-bold text-[#0284C7]">
              <CheckCircle2 className="w-5 h-5 text-[#0284C7]" />
              Safety Alert Logged in Admin Desk
            </div>
            <p>
              In production, this immediately alerts the Paderu Local Safety Desk, shares your ride ID{' '}
              <span className="font-mono font-semibold">{activeRide?.id || 'DEMO'}</span>, and notifies your emergency contact.
            </p>
            <button
              onClick={handleClose}
              className="mt-2 w-full py-2.5 rounded-xl bg-[#0F172A] text-white font-semibold hover:bg-slate-800"
            >
              Done
            </button>
          </div>
        ) : (
          <>
            <p className="text-sm text-slate-600 mb-4 leading-relaxed">
              Use this in an emergency during your Paderu or village journey. You can call local emergency services directly or log an immediate priority alert to the MANA RIDE Admin Desk.
            </p>

            {activeRide && (
              <div className="bg-sky-50 border border-sky-200 rounded-2xl p-3.5 mb-4 text-xs space-y-1">
                <p className="font-semibold text-[#0F172A]">Active Ride Reference: {activeRide.id}</p>
                <p className="text-slate-600">
                  Route: {activeRide.pickupLocation} → {activeRide.dropLocation}
                </p>
                {activeRide.driverName && (
                  <p className="text-slate-600">
                    Rider: {activeRide.driverName} ({activeRide.vehicleNumber})
                  </p>
                )}
              </div>
            )}

            <div className="space-y-2.5">
              <button
                onClick={handleTriggerAlert}
                className="w-full py-3 px-4 rounded-xl bg-rose-600 hover:bg-rose-700 text-white font-bold flex items-center justify-center gap-2 shadow-lg shadow-rose-200 transition cursor-pointer"
              >
                <AlertTriangle className="w-5 h-5" />
                Send Priority SOS Alert (Demo)
              </button>

              <div className="grid grid-cols-2 gap-2.5">
                <a
                  href={`tel:${platformSettings.emergencyHelpline}`}
                  className="py-2.5 px-3 rounded-xl bg-[#0F172A] text-white text-sm font-semibold flex items-center justify-center gap-2 hover:bg-slate-800"
                >
                  <PhoneCall className="w-4 h-4 text-amber-400" />
                  Call {platformSettings.emergencyHelpline}
                </a>
                <a
                  href={`tel:${platformSettings.supportPhone.replace(/\s+/g, '')}`}
                  className="py-2.5 px-3 rounded-xl bg-sky-100 text-[#0F172A] text-sm font-semibold flex items-center justify-center gap-2 hover:bg-sky-200"
                >
                  <Share2 className="w-4 h-4" />
                  Paderu Desk
                </a>
              </div>
            </div>
          </>
        )}
      </div>
    </div>
  );
}
