import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import {
  AlertTriangle,
  Bike,
  CheckCircle2,
  Copy,
  KeyRound,
  Share2,
  ShieldAlert,
  XCircle,
} from 'lucide-react';
import { MapPlaceholder } from '../components/MapPlaceholder';
import { StatusBadge } from '../components/StatusBadge';
import { useApp } from '../context/AppContext';

const PROGRESS_STEPS = ['Requested', 'Rider Assigned', 'Arriving', 'In Progress', 'Completed'];

export function TrackRidePage() {
  const {
    rides,
    activeRideId,
    setActiveRideId,
    updateRideStatus,
    cancelRide,
    setSosOpen,
    submitComplaint,
    currentCustomer,
    t,
  } = useApp();

  const ride = rides.find((r) => r.id === activeRideId) || rides[0];
  const [shareMsg, setShareMsg] = useState('');
  const [reportOpen, setReportOpen] = useState(false);
  const [reportText, setReportText] = useState('');
  const [reportSent, setReportSent] = useState(false);

  if (!ride) {
    return (
      <div className="max-w-xl mx-auto px-4 py-16 text-center space-y-4">
        <h1 className="font-display text-2xl font-bold text-[#0F172A]">No Rides to Track</h1>
        <Link to="/book" className="inline-flex px-5 py-2.5 rounded-xl bg-[#0F172A] text-white font-bold text-sm">
          Book a Ride
        </Link>
      </div>
    );
  }

  const currentStepIdx = PROGRESS_STEPS.indexOf(ride.status);

  const handleShareRide = () => {
    const summary = `MANA RIDE Trip ${ride.id}: ${ride.pickupLocation} to ${ride.dropLocation}. Status: ${ride.status}. Driver: ${
      ride.driverName || 'Pending Assignment'
    } (${ride.vehicleNumber || 'TBD'}).`;
    if (navigator.clipboard) {
      navigator.clipboard.writeText(summary).catch(() => {});
    }
    setShareMsg('Ride details copied! Share via WhatsApp or SMS with family.');
    setTimeout(() => setShareMsg(''), 4000);
  };

  const handleReportSubmit = (e) => {
    e.preventDefault();
    submitComplaint({
      reporterName: currentCustomer?.name || ride.customerName,
      reporterRole: 'Customer',
      rideId: ride.id,
      category: 'Ride Issue Report',
      description: reportText,
    });
    setReportSent(true);
    setReportText('');
    setTimeout(() => {
      setReportOpen(false);
      setReportSent(false);
    }, 2000);
  };

  const nextDemoStep = () => {
    if (ride.status === 'Scheduled') {
      updateRideStatus(ride.id, 'Rider Assigned');
      return;
    }
    if (currentStepIdx >= 0 && currentStepIdx < PROGRESS_STEPS.length - 1) {
      updateRideStatus(ride.id, PROGRESS_STEPS[currentStepIdx + 1]);
    }
  };

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 sm:py-12 space-y-6">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <span className="text-xs font-bold uppercase tracking-wider text-[#EA580C]">
            {t.track.eyebrow}
          </span>
          <h1 className="font-display text-3xl font-bold text-[#0F172A] mt-1">
            {t.track.title} <span className="font-mono text-xl text-[#0284C7]">#{ride.id}</span>
          </h1>
        </div>

        <div className="flex items-center gap-2">
          <label className="text-xs font-semibold text-[#475569]">Switch Ride:</label>
          <select
            value={ride.id}
            onChange={(e) => setActiveRideId(e.target.value)}
            className="px-3 py-2 rounded-xl border border-[#BAE6FD] bg-white text-xs font-bold text-[#0F172A]"
          >
            {rides.map((r) => (
              <option key={r.id} value={r.id}>
                {r.id} — {r.status}
              </option>
            ))}
          </select>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
        {/* Left: Status, Driver Info, Actions */}
        <div className="lg:col-span-5 space-y-5">
          {/* Status Card */}
          <div className="bg-white rounded-3xl border border-[#BAE6FD] p-6 shadow-sm space-y-5">
            <div className="flex items-center justify-between">
              <StatusBadge status={ride.status} />
              <div className="flex items-center gap-1.5 text-xs font-bold text-[#0F172A] bg-[#F8FAFC] px-3 py-1 rounded-lg border border-[#BAE6FD]">
                <KeyRound className="w-3.5 h-3.5 text-[#EA580C]" />
                PIN: <span className="font-mono">{ride.otp}</span>
              </div>
            </div>

            {/* Stepper */}
            <div className="space-y-3">
              {PROGRESS_STEPS.map((step, idx) => {
                const done = currentStepIdx >= idx;
                return (
                  <div key={step} className="flex items-center gap-3">
                    <div
                      className={`w-6 h-6 rounded-full flex items-center justify-center text-xs font-bold ${
                        done
                          ? 'bg-[#0F172A] text-[#FBBF24]'
                          : 'bg-[#E0F2FE] text-[#475569]'
                      }`}
                    >
                      {done ? '✓' : idx + 1}
                    </div>
                    <span
                      className={`text-sm font-semibold ${
                        done ? 'text-[#0F172A]' : 'text-[#475569]'
                      }`}
                    >
                      {step}
                    </span>
                  </div>
                );
              })}
            </div>

            {/* Demo Status Progression Control */}
            {ride.status !== 'Completed' && ride.status !== 'Cancelled' && (
              <div className="pt-2 border-t border-[#E0F2FE] flex flex-wrap gap-2">
                <button
                  onClick={nextDemoStep}
                  className="flex-1 py-2.5 px-3 rounded-xl bg-[#FBBF24] hover:bg-[#F97316] text-[#0F172A] text-xs font-extrabold cursor-pointer transition"
                >
                  Simulate Next Status (Demo)
                </button>
                <button
                  onClick={() => cancelRide(ride.id)}
                  className="py-2.5 px-3 rounded-xl bg-rose-50 hover:bg-rose-100 text-rose-700 border border-rose-200 text-xs font-bold inline-flex items-center gap-1 cursor-pointer"
                >
                  <XCircle className="w-4 h-4" />
                  Cancel
                </button>
              </div>
            )}
          </div>

          {/* Driver & Vehicle Info */}
          <div className="bg-white rounded-3xl border border-[#BAE6FD] p-6 shadow-sm space-y-4">
            <h2 className="font-display text-lg font-bold text-[#0F172A]">
              Driver &amp; Vehicle Details
            </h2>
            {ride.driverName ? (
              <div className="flex items-center gap-4">
                <div className="w-12 h-12 rounded-2xl bg-[#0F172A] text-[#FBBF24] flex items-center justify-center shrink-0">
                  <Bike className="w-6 h-6" />
                </div>
                <div>
                  <p className="font-bold text-[#0F172A]">{ride.driverName}</p>
                  <p className="text-xs text-[#475569]">{ride.vehicleModel}</p>
                  <p className="text-xs font-mono font-bold text-[#0F172A] mt-0.5">
                    {ride.vehicleNumber}
                  </p>
                </div>
              </div>
            ) : (
              <p className="text-sm text-[#475569]">
                Waiting for an approved Paderu driver to accept this request.
              </p>
            )}

            <div className="bg-[#F8FAFC] rounded-2xl p-3.5 text-xs space-y-1 border border-[#BAE6FD]">
              <p><strong>Pickup:</strong> {ride.pickupLocation}</p>
              <p><strong>Drop:</strong> {ride.dropLocation}</p>
              <p><strong>Fare:</strong> ₹{ride.fare} ({ride.distanceKm} km)</p>
            </div>
          </div>

          {/* Safety Actions */}
          <div className="bg-white rounded-3xl border border-[#BAE6FD] p-5 shadow-sm space-y-3">
            <div className="grid grid-cols-2 gap-2.5">
              <button
                onClick={() => setSosOpen(true)}
                className="py-2.5 px-3 rounded-xl bg-rose-600 hover:bg-rose-700 text-white text-xs font-bold inline-flex items-center justify-center gap-1.5 cursor-pointer"
              >
                <ShieldAlert className="w-4 h-4" />
                Emergency SOS
              </button>
              <button
                onClick={handleShareRide}
                className="py-2.5 px-3 rounded-xl bg-[#0F172A] hover:bg-[#1E293B] text-white text-xs font-bold inline-flex items-center justify-center gap-1.5 cursor-pointer"
              >
                <Share2 className="w-4 h-4 text-[#FBBF24]" />
                Share Ride Details
              </button>
            </div>

            {shareMsg && (
              <p className="text-xs text-sky-800 bg-sky-50 border border-sky-200 rounded-xl px-3 py-2 flex items-center gap-1.5">
                <Copy className="w-3.5 h-3.5 shrink-0" />
                {shareMsg}
              </p>
            )}

            <button
              onClick={() => setReportOpen(!reportOpen)}
              className="w-full py-2 rounded-xl border border-[#BAE6FD] hover:bg-[#F8FAFC] text-xs font-bold text-[#475569] inline-flex items-center justify-center gap-1.5 cursor-pointer"
            >
              <AlertTriangle className="w-3.5 h-3.5 text-amber-600" />
              Report a Problem with This Ride
            </button>

            {reportOpen && (
              <form onSubmit={handleReportSubmit} className="space-y-2 pt-1">
                {reportSent ? (
                  <p className="text-xs text-sky-700 font-semibold flex items-center gap-1">
                    <CheckCircle2 className="w-4 h-4" /> Report submitted to Admin Desk.
                  </p>
                ) : (
                  <>
                    <textarea
                      required
                      rows={2}
                      value={reportText}
                      onChange={(e) => setReportText(e.target.value)}
                      placeholder="Describe the issue..."
                      className="w-full p-2.5 rounded-xl border border-[#BAE6FD] text-xs bg-[#F8FAFC]"
                    />
                    <button
                      type="submit"
                      className="w-full py-2 rounded-xl bg-[#0F172A] text-white text-xs font-bold cursor-pointer"
                    >
                      Submit Report
                    </button>
                  </>
                )}
              </form>
            )}
          </div>
        </div>

        {/* Right: Map Placeholder */}
        <div className="lg:col-span-7">
          <MapPlaceholder
            pickupVillageId={ride.pickupVillageId}
            dropVillageId={ride.dropVillageId}
            distanceKm={ride.distanceKm}
            durationMin={ride.durationMin}
            statusLabel={`Ride Status: ${ride.status} (Demo Route View)`}
          />
        </div>
      </div>
    </div>
  );
}
