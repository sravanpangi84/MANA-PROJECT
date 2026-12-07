import React, { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import {
  BadgeCheck,
  CheckCircle2,
  Clock,
  Compass,
  ExternalLink,
  IndianRupee,
  LocateFixed,
  LogOut,
  MapPin,
  Navigation,
  Power,
  ShieldAlert,
  Star,
  XCircle,
} from 'lucide-react';
import { MapPlaceholder } from '../components/MapPlaceholder';
import { StatusBadge } from '../components/StatusBadge';
import { UnifiedPortalBar } from '../components/UnifiedPortalBar';
import { useApp } from '../context/AppContext';

export function DriverDashboardPage() {
  const {
    currentDriver,
    rides,
    villages,
    rejectedRideIdsByDriver,
    toggleDriverOnline,
    driverAcceptRide,
    driverRejectRide,
    updateRideStatus,
    createSampleRequest,
    setActiveRideId,
    logoutDriver,
    t,
  } = useApp();
  const navigate = useNavigate();
  const [previewRideId, setPreviewRideId] = useState(null);
  const [geoState, setGeoState] = useState({ status: 'idle', text: '' });

  if (!currentDriver) {
    return (
      <div className="max-w-lg mx-auto px-4 py-16 text-center space-y-4">
        <h1 className="font-display text-2xl font-bold text-[#0F172A]">
          Driver Sign-In Required
        </h1>
        <p className="text-sm text-[#475569]">
          Log in to view incoming Paderu ride requests and manage your earnings.
        </p>
        <Link
          to="/driver/login"
          className="inline-flex px-6 py-3 rounded-xl bg-[#0F172A] text-white font-bold text-sm"
        >
          Go to Driver Login
        </Link>
      </div>
    );
  }

  const isApproved = currentDriver.approvalStatus === 'Approved';
  const rejectedIds = rejectedRideIdsByDriver[currentDriver.id] || [];

  const availableRequests = rides.filter(
    (r) =>
      (r.status === 'Requested' || r.status === 'Scheduled') &&
      !r.driverId &&
      !rejectedIds.includes(r.id)
  );

  const myActiveRides = rides.filter(
    (r) =>
      r.driverId === currentDriver.id &&
      ['Rider Assigned', 'Arriving', 'In Progress', 'Scheduled'].includes(r.status)
  );

  const myHistory = rides.filter(
    (r) =>
      r.driverId === currentDriver.id &&
      ['Completed', 'Cancelled'].includes(r.status)
  );

  const focusedRide =
    rides.find((r) => r.id === previewRideId) ||
    myActiveRides[0] ||
    availableRequests[0] ||
    null;

  const baseVillage =
    villages.find((v) => v.name === currentDriver.village) || villages[0];

  const handleCheckDeviceLocation = () => {
    if (!navigator.geolocation) {
      setGeoState({
        status: 'error',
        text: 'Browser geolocation is unavailable. Using Paderu base village placeholder.',
      });
      return;
    }
    setGeoState({ status: 'loading', text: 'Checking device GPS...' });
    navigator.geolocation.getCurrentPosition(
      (pos) => {
        setGeoState({
          status: 'ok',
          text: `Device GPS: ${pos.coords.latitude.toFixed(4)}° N, ${pos.coords.longitude.toFixed(4)}° E (Accuracy ±${Math.round(pos.coords.accuracy)} m)`,
        });
      },
      () => {
        setGeoState({
          status: 'error',
          text: 'Location permission denied or unavailable. Showing Paderu Hub placeholder.',
        });
      },
      { timeout: 6000 }
    );
  };

  const weeklyBars = [
    { day: 'Mon', amt: 480 },
    { day: 'Tue', amt: 620 },
    { day: 'Wed', amt: 540 },
    { day: 'Thu', amt: 710 },
    { day: 'Fri', amt: 490 },
    { day: 'Sat', amt: currentDriver.dailyEarnings || 580 },
  ];

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 sm:py-12 space-y-6">
      <UnifiedPortalBar />
      {/* Driver Header Card */}
      <div className="bg-gradient-to-r from-[#0F172A] to-[#1E293B] text-white rounded-3xl p-6 sm:p-8 flex flex-col lg:flex-row lg:items-center justify-between gap-6">
        <div className="flex items-center gap-4">
          <div className="w-16 h-16 rounded-2xl bg-[#FBBF24] text-[#0F172A] flex items-center justify-center font-display text-2xl font-extrabold shrink-0">
            {currentDriver.name.charAt(0)}
          </div>
          <div className="space-y-1">
            <div className="flex flex-wrap items-center gap-2">
              <h1 className="font-display text-2xl sm:text-3xl font-bold">
                {currentDriver.name}
              </h1>
              <StatusBadge status={currentDriver.approvalStatus} />
            </div>
            <p className="text-sm text-sky-100">
              {currentDriver.vehicleModel} •{' '}
              <span className="font-mono font-bold text-[#FBBF24]">
                {currentDriver.vehicleNumber}
              </span>
            </p>
            <p className="text-xs text-sky-200/80">
              DL: {currentDriver.licenceNumber} • Base: {currentDriver.village}
            </p>
          </div>
        </div>

        <div className="flex flex-wrap items-center gap-3">
          <button
            onClick={() => toggleDriverOnline(currentDriver.id)}
            disabled={!isApproved}
            className={`px-5 py-3 rounded-xl font-extrabold text-sm inline-flex items-center gap-2 transition ${
              !isApproved
                ? 'bg-white/10 text-white/50 cursor-not-allowed'
                : currentDriver.isOnline
                ? 'bg-[#FBBF24] text-[#0F172A] hover:bg-[#F97316] cursor-pointer'
                : 'bg-white/15 text-white hover:bg-white/25 cursor-pointer'
            }`}
          >
            <Power className="w-4 h-4" />
            {currentDriver.isOnline ? t.dashboards.driverOnline : t.dashboards.driverOffline}
          </button>

          <button
            onClick={() => {
              logoutDriver();
              navigate('/driver/login');
            }}
            className="px-4 py-3 rounded-xl bg-white/10 hover:bg-white/20 text-white text-sm font-semibold inline-flex items-center gap-2 cursor-pointer"
          >
            <LogOut className="w-4 h-4" />
            {t.dashboards.logout}
          </button>
        </div>
      </div>

      {/* Admin Approval Pending Banner */}
      {!isApproved && (
        <div className="bg-amber-50 border border-amber-300 rounded-3xl p-5 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
          <div className="flex items-start gap-3">
            <ShieldAlert className="w-6 h-6 text-amber-600 shrink-0 mt-0.5" />
            <div>
              <h2 className="font-bold text-amber-900">
                Verification Status: {currentDriver.approvalStatus}
              </h2>
              <p className="text-sm text-amber-800">
                Your Driving Licence &amp; RC details are awaiting Admin Approval. Once approved in the Admin Dashboard, you can toggle Online to accept Paderu rides.
              </p>
            </div>
          </div>
          <Link
            to="/admin/login"
            className="shrink-0 px-4 py-2.5 rounded-xl bg-amber-900 text-white text-xs font-bold"
          >
            Review in Admin Portal
          </Link>
        </div>
      )}

      {/* Earnings & Rating KPIs */}
      <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
        <div className="bg-white rounded-2xl border border-[#BAE6FD] p-5">
          <p className="text-xs font-semibold text-[#475569]">{t.dashboards.dailyEarnings}</p>
          <p className="text-2xl sm:text-3xl font-extrabold text-[#0F172A] mt-1 flex items-center">
            <IndianRupee className="w-5 h-5 mr-0.5 text-[#EA580C]" />
            {currentDriver.dailyEarnings}
          </p>
        </div>
        <div className="bg-white rounded-2xl border border-[#BAE6FD] p-5">
          <p className="text-xs font-semibold text-[#475569]">{t.dashboards.weeklyEarnings}</p>
          <p className="text-2xl sm:text-3xl font-extrabold text-[#0F172A] mt-1 flex items-center">
            <IndianRupee className="w-5 h-5 mr-0.5 text-[#EA580C]" />
            {currentDriver.weeklyEarnings}
          </p>
        </div>
        <div className="bg-white rounded-2xl border border-[#BAE6FD] p-5">
          <p className="text-xs font-semibold text-[#475569]">{t.dashboards.completedRides}</p>
          <p className="text-2xl sm:text-3xl font-extrabold text-[#0F172A] mt-1">
            {currentDriver.totalRides}
          </p>
        </div>
        <div className="bg-white rounded-2xl border border-[#BAE6FD] p-5">
          <p className="text-xs font-semibold text-[#475569]">{t.dashboards.customerRating}</p>
          <p className="text-2xl sm:text-3xl font-extrabold text-[#0F172A] mt-1 flex items-center gap-1.5">
            {currentDriver.rating || 'New'}
            <Star className="w-5 h-5 fill-amber-400 text-amber-500" />
          </p>
        </div>
      </div>

      {/* Main Split: Active & Incoming Rides + Weekly Chart */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
        <div className="lg:col-span-7 space-y-6">
          {/* Active Assigned Rides */}
          <section className="space-y-3">
            <h2 className="font-display text-xl font-bold text-[#0F172A]">
              Active Assigned Rides ({myActiveRides.length})
            </h2>
            {myActiveRides.length === 0 ? (
              <div className="bg-white rounded-3xl border border-[#BAE6FD] p-6 text-sm text-[#475569]">
                No active ride assigned right now. Accept an available request below!
              </div>
            ) : (
              myActiveRides.map((ride) => (
                <div
                  key={ride.id}
                  className="bg-white rounded-3xl border-2 border-[#F97316] p-5 shadow-sm space-y-4"
                >
                  <div className="flex flex-wrap items-center justify-between gap-2">
                    <span className="font-mono text-xs font-bold text-[#0F172A]">{ride.id}</span>
                    <StatusBadge status={ride.status} />
                  </div>

                  <div className="bg-[#F8FAFC] rounded-2xl p-4 space-y-2 text-sm border border-[#BAE6FD]">
                    <p className="font-bold text-[#0F172A]">
                      Customer: {ride.customerName} ({ride.customerPhone})
                    </p>
                    <p className="flex items-center gap-2">
                      <MapPin className="w-4 h-4 text-[#EA580C] shrink-0" />
                      <span><strong>Pickup:</strong> {ride.pickupLocation}</span>
                    </p>
                    <p className="flex items-center gap-2">
                      <Navigation className="w-4 h-4 text-[#0F172A] shrink-0" />
                      <span><strong>Drop:</strong> {ride.dropLocation}</span>
                    </p>
                    <p className="text-xs text-[#475569]">
                      Distance: {ride.distanceKm} km • Fare: <strong>₹{ride.fare}</strong> • Ride PIN:{' '}
                      <span className="font-mono font-bold text-[#0F172A]">{ride.otp}</span>
                    </p>
                  </div>

                  <div className="flex flex-wrap gap-2.5">
                    <button
                      type="button"
                      onClick={() => setPreviewRideId(ride.id)}
                      className="px-3.5 py-2.5 rounded-xl bg-[#F0F9FF] hover:bg-sky-100 text-[#0F172A] border border-sky-200 text-xs font-bold inline-flex items-center gap-1.5 cursor-pointer"
                    >
                      <Compass className="w-3.5 h-3.5 text-[#EA580C]" />
                      Track on Map
                    </button>

                    <a
                      href={`https://www.google.com/maps/dir/?api=1&origin=${encodeURIComponent(
                        `${ride.pickupLocation}, Paderu, Andhra Pradesh`
                      )}&destination=${encodeURIComponent(
                        `${ride.dropLocation}, Paderu, Andhra Pradesh`
                      )}`}
                      target="_blank"
                      rel="noreferrer"
                      className="px-4 py-2.5 rounded-xl bg-[#E0F2FE] hover:bg-[#BAE6FD] text-[#0F172A] text-xs font-bold inline-flex items-center gap-1.5"
                    >
                      <ExternalLink className="w-3.5 h-3.5" />
                      Google Maps Navigation
                    </a>

                    {ride.status === 'Rider Assigned' && (
                      <button
                        onClick={() => updateRideStatus(ride.id, 'Arriving')}
                        className="px-4 py-2.5 rounded-xl bg-sky-600 text-white text-xs font-bold cursor-pointer"
                      >
                        Mark Arriving
                      </button>
                    )}

                    {(ride.status === 'Rider Assigned' ||
                      ride.status === 'Arriving' ||
                      ride.status === 'Scheduled') && (
                      <button
                        onClick={() => updateRideStatus(ride.id, 'In Progress')}
                        className="px-4 py-2.5 rounded-xl bg-[#0F172A] text-white text-xs font-bold cursor-pointer"
                      >
                        Start Ride
                      </button>
                    )}

                    {ride.status === 'In Progress' && (
                      <button
                        onClick={() => updateRideStatus(ride.id, 'Completed')}
                        className="px-4 py-2.5 rounded-xl bg-[#FBBF24] text-[#0F172A] text-xs font-extrabold inline-flex items-center gap-1.5 cursor-pointer"
                      >
                        <CheckCircle2 className="w-4 h-4" />
                        Complete Ride (+₹{ride.fare})
                      </button>
                    )}
                  </div>
                </div>
              ))
            )}
          </section>

          {/* Available Ride Requests */}
          <section className="space-y-3">
            <div className="flex flex-wrap items-center justify-between gap-2">
              <h2 className="font-display text-xl font-bold text-[#0F172A]">
                {t.dashboards.availableRequests} ({availableRequests.length})
              </h2>
              <button
                type="button"
                onClick={createSampleRequest}
                className="px-3 py-1.5 rounded-xl bg-[#E0F2FE] hover:bg-[#BAE6FD] text-[#0F172A] text-xs font-bold border border-[#BAE6FD] cursor-pointer"
              >
                {t.dashboards.simulateRequest}
              </button>
            </div>
            {!isApproved || !currentDriver.isOnline ? (
              <div className="bg-white rounded-3xl border border-[#BAE6FD] p-6 text-sm text-[#475569]">
                Go <strong>Online</strong> (requires Admin Approval) to accept incoming ride requests in Paderu.
              </div>
            ) : availableRequests.length === 0 ? (
              <div className="bg-white rounded-3xl border border-[#BAE6FD] p-6 text-sm text-[#475569] space-y-3">
                <p>
                  No pending ride requests right now. Book a new ride from the Customer flow or click <strong>+ Simulate Incoming Request</strong> above to test Accept / Reject.
                </p>
              </div>
            ) : (
              availableRequests.map((req) => (
                <div
                  key={req.id}
                  className="bg-white rounded-3xl border border-[#BAE6FD] p-5 shadow-sm flex flex-col sm:flex-row sm:items-center justify-between gap-4"
                >
                  <div className="space-y-1 text-sm">
                    <div className="flex flex-wrap items-center gap-2">
                      <span className="font-mono text-xs font-bold text-[#475569]">{req.id}</span>
                      <span className="px-2 py-0.5 rounded-full bg-amber-100 text-[#0F172A] text-[11px] font-bold capitalize">
                        {req.rideType} {req.isShared ? '• Shared' : ''}
                      </span>
                      {req.isScheduled && (
                        <span className="px-2 py-0.5 rounded-full bg-violet-100 text-violet-900 text-[11px] font-bold">
                          Scheduled: {req.scheduledFor?.replace('T', ' ')}
                        </span>
                      )}
                    </div>
                    <p className="font-bold text-[#0F172A]">
                      {req.pickupLocation} → {req.dropLocation}
                    </p>
                    <p className="text-xs text-[#475569]">
                      Customer: {req.customerName} • {req.distanceKm} km •{' '}
                      <strong className="text-[#0F172A]">₹{req.fare}</strong>
                    </p>
                  </div>

                  <div className="flex gap-2 shrink-0">
                    <button
                      onClick={() => setPreviewRideId(req.id)}
                      className="px-3 py-2.5 rounded-xl bg-[#F0F9FF] hover:bg-sky-100 text-[#0F172A] border border-sky-200 text-xs font-bold inline-flex items-center gap-1 cursor-pointer"
                    >
                      <Compass className="w-3.5 h-3.5" />
                      Map
                    </button>
                    <button
                      onClick={() => driverAcceptRide(req.id, currentDriver.id)}
                      className="px-4 py-2.5 rounded-xl bg-[#0F172A] hover:bg-[#1E293B] text-[#FBBF24] text-xs font-extrabold inline-flex items-center gap-1 cursor-pointer"
                    >
                      <BadgeCheck className="w-4 h-4" />
                      {t.dashboards.accept}
                    </button>
                    <button
                      onClick={() => driverRejectRide(req.id, currentDriver.id)}
                      className="px-3 py-2.5 rounded-xl bg-rose-50 hover:bg-rose-100 text-rose-700 text-xs font-bold inline-flex items-center gap-1 cursor-pointer"
                    >
                      <XCircle className="w-4 h-4" />
                      {t.dashboards.reject}
                    </button>
                  </div>
                </div>
              ))
            )}
          </section>
        </div>

        {/* Right: Route & Location Tracker, Weekly Earnings & History */}
        <div className="lg:col-span-5 space-y-6">
          {/* Driver Location & Route Map Card */}
          <div className="bg-white rounded-3xl border border-[#BAE6FD] p-5 shadow-sm space-y-3">
            <div className="flex flex-wrap items-center justify-between gap-2">
              <div>
                <h2 className="font-display text-lg font-bold text-[#0F172A] flex items-center gap-2">
                  <span className="relative flex h-2.5 w-2.5">
                    <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-[#38BDF8] opacity-75" />
                    <span className="relative inline-flex rounded-full h-2.5 w-2.5 bg-[#EA580C]" />
                  </span>
                  Driver Route &amp; Location View
                </h2>
                <p className="text-xs text-[#475569]">
                  {focusedRide
                    ? `Tracking ${focusedRide.id} (${focusedRide.status})`
                    : `Base Zone: ${currentDriver.village} (Google Maps Placeholder)`}
                </p>
              </div>

              <button
                type="button"
                onClick={handleCheckDeviceLocation}
                className="px-3 py-1.5 rounded-xl bg-[#F0F9FF] hover:bg-sky-100 text-[#0369A1] border border-sky-200 text-xs font-bold inline-flex items-center gap-1.5 cursor-pointer"
              >
                <LocateFixed className="w-3.5 h-3.5 text-[#EA580C]" />
                Device GPS
              </button>
            </div>

            {geoState.text && (
              <p
                className={`text-xs rounded-xl px-3 py-2 border ${
                  geoState.status === 'ok'
                    ? 'bg-sky-50 border-sky-200 text-sky-900'
                    : 'bg-sky-50 border-sky-200 text-sky-900'
                }`}
              >
                {geoState.text}
              </p>
            )}

            <MapPlaceholder
              compact
              pickupVillageId={focusedRide?.pickupVillageId || baseVillage?.id}
              dropVillageId={focusedRide?.dropVillageId || baseVillage?.id}
              distanceKm={focusedRide?.distanceKm ?? 0}
              durationMin={focusedRide?.durationMin ?? 0}
              statusLabel={
                focusedRide
                  ? `Driver View: ${focusedRide.status} (Maps Placeholder)`
                  : 'Driver Base Zone (Maps Placeholder)'
              }
            />

            {focusedRide && (
              <div className="flex items-center justify-between gap-2 pt-1 text-xs">
                <span className="text-[#475569] truncate">
                  {focusedRide.pickupLocation} → {focusedRide.dropLocation}
                </span>
                <Link
                  to="/track"
                  onClick={() => setActiveRideId(focusedRide.id)}
                  className="shrink-0 px-3 py-1.5 rounded-lg bg-[#0284C7] hover:bg-[#0369A1] text-white font-bold"
                >
                  Full Track View
                </Link>
              </div>
            )}
          </div>

          <div className="bg-white rounded-3xl border border-[#BAE6FD] p-6 shadow-sm space-y-4">
            <h2 className="font-display text-lg font-bold text-[#0F172A]">
              Weekly Earnings Overview
            </h2>
            <div className="flex items-end justify-between gap-2 h-36 pt-4">
              {weeklyBars.map((b) => {
                const heightPct = Math.min(100, Math.max(15, Math.round((b.amt / 800) * 100)));
                return (
                  <div key={b.day} className="flex-1 flex flex-col items-center gap-1.5 h-full justify-end">
                    <span className="text-[10px] font-bold text-[#475569]">₹{b.amt}</span>
                    <div
                      className="w-full max-w-[34px] rounded-t-xl bg-gradient-to-t from-[#0F172A] to-[#F97316]"
                      style={{ height: `${heightPct}%` }}
                    />
                    <span className="text-xs font-semibold text-[#0F172A]">{b.day}</span>
                  </div>
                );
              })}
            </div>
          </div>

          <div className="bg-white rounded-3xl border border-[#BAE6FD] p-6 shadow-sm space-y-3">
            <h2 className="font-display text-lg font-bold text-[#0F172A]">
              Driver Ride History
            </h2>
            {myHistory.length === 0 ? (
              <p className="text-sm text-[#475569]">No completed rides yet.</p>
            ) : (
              <div className="space-y-3">
                {myHistory.map((h) => (
                  <div
                    key={h.id}
                    className="p-3.5 rounded-2xl bg-[#F8FAFC] border border-[#BAE6FD] flex items-center justify-between gap-3 text-xs"
                  >
                    <div>
                      <p className="font-bold text-[#0F172A]">
                        {h.pickupLocation} → {h.dropLocation}
                      </p>
                      <p className="text-[#475569] flex items-center gap-1 mt-0.5">
                        <Clock className="w-3 h-3" /> {h.id} • {h.distanceKm} km
                      </p>
                    </div>
                    <div className="text-right">
                      <p className="font-extrabold text-[#0F172A]">₹{h.fare}</p>
                      <StatusBadge status={h.status} />
                    </div>
                  </div>
                ))}
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}
