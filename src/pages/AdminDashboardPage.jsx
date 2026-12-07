import React, { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import {
  AlertTriangle,
  BarChart3,
  Bike,
  CheckCircle2,
  Compass,
  IndianRupee,
  LogOut,
  MapPin,
  Plus,
  Route,
  Settings,
  ShieldCheck,
  Sliders,
  Users,
  XCircle,
} from 'lucide-react';
import { StatusBadge } from '../components/StatusBadge';
import { UnifiedPortalBar } from '../components/UnifiedPortalBar';
import { useApp } from '../context/AppContext';

const ADMIN_TABS = [
  { id: 'overview', label: 'Overview & Revenue', icon: BarChart3 },
  { id: 'drivers', label: 'Drivers & Verification', icon: Bike },
  { id: 'customers', label: 'Customers', icon: Users },
  { id: 'villages', label: 'Villages & Routes', icon: MapPin },
  { id: 'fares', label: 'Fare Config', icon: Sliders },
  { id: 'rides', label: 'Ride Monitoring', icon: Compass },
  { id: 'complaints', label: 'Complaints', icon: AlertTriangle },
  { id: 'settings', label: 'Platform Settings', icon: Settings },
];

export function AdminDashboardPage() {
  const {
    isAdminAuthenticated,
    logoutAdmin,
    customers,
    drivers,
    rides,
    villages,
    routes,
    fareConfig,
    complaints,
    platformSettings,
    updateDriverApproval,
    toggleVillageActive,
    addVillage,
    toggleRouteActive,
    updateFareConfig,
    updatePlatformSettings,
    resolveComplaint,
    cancelRide,
    t,
  } = useApp();

  const navigate = useNavigate();
  const [activeTab, setActiveTab] = useState('overview');
  const [newVillage, setNewVillage] = useState({
    name: '',
    mandal: 'Paderu',
    zone: 'Village Connect',
    distanceFromHubKm: 12,
  });

  if (!isAdminAuthenticated) {
    return (
      <div className="max-w-lg mx-auto px-4 py-16 text-center space-y-4">
        <h1 className="font-display text-2xl font-bold text-[#0F172A]">
          Admin Authentication Required
        </h1>
        <p className="text-sm text-[#475569]">
          Sign in to the Admin Portal to manage Paderu drivers, villages, fares, and rides.
        </p>
        <Link
          to="/admin/login"
          className="inline-flex px-6 py-3 rounded-xl bg-[#0F172A] text-white font-bold text-sm"
        >
          Go to Admin Login
        </Link>
      </div>
    );
  }

  const activeDriversCount = drivers.filter(
    (d) => d.approvalStatus === 'Approved' && d.isOnline
  ).length;
  const completedRides = rides.filter((r) => r.status === 'Completed');
  const cancelledRides = rides.filter((r) => r.status === 'Cancelled');
  const totalRevenue = completedRides.reduce((acc, r) => acc + r.fare, 0);
  const bikeRevenue = completedRides
    .filter((r) => r.rideType === 'bike')
    .reduce((acc, r) => acc + r.fare, 0);
  const localRevenue = completedRides
    .filter((r) => r.rideType === 'local')
    .reduce((acc, r) => acc + r.fare, 0);

  const handleAddVillage = (e) => {
    e.preventDefault();
    if (!newVillage.name.trim()) return;
    addVillage(newVillage);
    setNewVillage({ name: '', mandal: 'Paderu', zone: 'Village Connect', distanceFromHubKm: 12 });
  };

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 sm:py-10 space-y-6">
      <UnifiedPortalBar />
      {/* Admin Top Header */}
      <div className="bg-[#0F172A] text-white rounded-3xl p-6 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <span className="text-xs font-bold uppercase tracking-wider text-[#FBBF24]">
            {t.dashboards.adminSub}
          </span>
          <h1 className="font-display text-2xl sm:text-3xl font-bold">
            {t.dashboards.adminTitle}
          </h1>
        </div>

        <button
          onClick={() => {
            logoutAdmin();
            navigate('/admin/login');
          }}
          className="px-4 py-2.5 rounded-xl bg-white/10 hover:bg-white/20 text-white text-xs font-bold inline-flex items-center gap-2 self-start sm:self-auto cursor-pointer"
        >
          <LogOut className="w-4 h-4" />
          Sign Out
        </button>
      </div>

      {/* Top KPI Cards */}
      <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-3.5">
        {[
          { label: 'Total Customers', value: customers.length, accent: 'text-[#0F172A]' },
          { label: 'Total Drivers', value: drivers.length, accent: 'text-[#0F172A]' },
          { label: 'Active Drivers', value: activeDriversCount, accent: 'text-[#EA580C]' },
          { label: 'Total Rides', value: rides.length, accent: 'text-[#0F172A]' },
          { label: 'Completed Rides', value: completedRides.length, accent: 'text-sky-700' },
          { label: 'Cancelled Rides', value: cancelledRides.length, accent: 'text-rose-600' },
        ].map((kpi) => (
          <div key={kpi.label} className="bg-white rounded-2xl border border-[#BAE6FD] p-4 shadow-sm">
            <p className="text-[11px] font-bold uppercase text-[#475569]">{kpi.label}</p>
            <p className={`text-2xl font-extrabold mt-1 ${kpi.accent}`}>{kpi.value}</p>
          </div>
        ))}
      </div>

      {/* Tab Navigation */}
      <div className="flex flex-wrap gap-2">
        {ADMIN_TABS.map((tab) => {
          const Icon = tab.icon;
          const active = activeTab === tab.id;
          return (
            <button
              key={tab.id}
              onClick={() => setActiveTab(tab.id)}
              className={`px-3.5 py-2.5 rounded-xl text-xs font-bold inline-flex items-center gap-1.5 transition cursor-pointer ${
                active
                  ? 'bg-[#0F172A] text-[#FBBF24] shadow-sm'
                  : 'bg-white border border-[#BAE6FD] text-[#0F172A] hover:bg-[#E0F2FE]'
              }`}
            >
              <Icon className="w-4 h-4" />
              {tab.label}
            </button>
          );
        })}
      </div>

      {/* TAB 1: OVERVIEW & REVENUE */}
      {activeTab === 'overview' && (
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
          <div className="lg:col-span-7 bg-white rounded-3xl border border-[#BAE6FD] p-6 space-y-4">
            <h2 className="font-display text-xl font-bold text-[#0F172A]">
              Revenue Reports (Sample Completed Rides)
            </h2>
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
              <div className="bg-[#F8FAFC] rounded-2xl p-4 border border-[#BAE6FD]">
                <p className="text-xs text-[#475569]">Total Completed Revenue</p>
                <p className="text-2xl font-extrabold text-[#0F172A] mt-1 flex items-center">
                  <IndianRupee className="w-5 h-5 text-[#EA580C]" />
                  {totalRevenue}
                </p>
              </div>
              <div className="bg-[#F8FAFC] rounded-2xl p-4 border border-[#BAE6FD]">
                <p className="text-xs text-[#475569]">Bike Taxi Revenue</p>
                <p className="text-2xl font-extrabold text-[#0284C7] mt-1">₹{bikeRevenue}</p>
              </div>
              <div className="bg-[#F8FAFC] rounded-2xl p-4 border border-[#BAE6FD]">
                <p className="text-xs text-[#475569]">Local Passenger Revenue</p>
                <p className="text-2xl font-extrabold text-[#0284C7] mt-1">₹{localRevenue}</p>
              </div>
            </div>

            <div className="pt-2 space-y-2">
              <p className="text-xs font-bold uppercase text-[#475569]">
                Revenue Split by Vehicle Category
              </p>
              <div className="w-full h-4 rounded-full bg-[#E0F2FE] overflow-hidden flex">
                <div
                  className="bg-[#EA580C] h-full"
                  style={{
                    width: `${totalRevenue ? Math.round((bikeRevenue / totalRevenue) * 100) : 50}%`,
                  }}
                />
                <div
                  className="bg-[#0F172A] h-full"
                  style={{
                    width: `${totalRevenue ? Math.round((localRevenue / totalRevenue) * 100) : 50}%`,
                  }}
                />
              </div>
              <div className="flex justify-between text-xs text-[#475569]">
                <span>Bike Rides ({totalRevenue ? Math.round((bikeRevenue / totalRevenue) * 100) : 0}%)</span>
                <span>Local Carriers ({totalRevenue ? Math.round((localRevenue / totalRevenue) * 100) : 0}%)</span>
              </div>
            </div>
          </div>

          <div className="lg:col-span-5 bg-white rounded-3xl border border-[#BAE6FD] p-6 space-y-4">
            <h2 className="font-display text-xl font-bold text-[#0F172A]">
              Action Queue
            </h2>
            <div className="space-y-3 text-sm">
              <div className="p-4 rounded-2xl bg-amber-50 border border-amber-200 flex items-center justify-between">
                <div>
                  <p className="font-bold text-amber-900">Pending Driver Verifications</p>
                  <p className="text-xs text-amber-800">
                    {drivers.filter((d) => d.approvalStatus === 'Pending').length} awaiting licence &amp; RC check
                  </p>
                </div>
                <button
                  onClick={() => setActiveTab('drivers')}
                  className="px-3 py-1.5 rounded-lg bg-amber-900 text-white text-xs font-bold cursor-pointer"
                >
                  Review
                </button>
              </div>

              <div className="p-4 rounded-2xl bg-rose-50 border border-rose-200 flex items-center justify-between">
                <div>
                  <p className="font-bold text-rose-900">Open Safety &amp; Support Tickets</p>
                  <p className="text-xs text-rose-800">
                    {complaints.filter((c) => c.status === 'Open').length} open complaints
                  </p>
                </div>
                <button
                  onClick={() => setActiveTab('complaints')}
                  className="px-3 py-1.5 rounded-lg bg-rose-700 text-white text-xs font-bold cursor-pointer"
                >
                  Inspect
                </button>
              </div>
            </div>
          </div>
        </div>
      )}

      {/* TAB 2: DRIVER VERIFICATION & MANAGEMENT */}
      {activeTab === 'drivers' && (
        <div className="bg-white rounded-3xl border border-[#BAE6FD] overflow-hidden">
          <div className="p-5 border-b border-[#BAE6FD]">
            <h2 className="font-display text-xl font-bold text-[#0F172A]">
              Driver Verification &amp; Fleet Management
            </h2>
            <p className="text-xs text-[#475569]">
              Verify Driving Licence &amp; RC details and approve local riders to operate in Paderu.
            </p>
          </div>
          <div className="overflow-x-auto">
            <table className="w-full text-left text-sm">
              <thead className="bg-[#F8FAFC] border-b border-[#BAE6FD] text-xs uppercase text-[#475569]">
                <tr>
                  <th className="py-3 px-4">Driver</th>
                  <th className="py-3 px-4">Vehicle &amp; RC</th>
                  <th className="py-3 px-4">Driving Licence</th>
                  <th className="py-3 px-4">Status</th>
                  <th className="py-3 px-4">Actions</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-[#E0F2FE]">
                {drivers.map((d) => (
                  <tr key={d.id}>
                    <td className="py-3.5 px-4">
                      <p className="font-bold text-[#0F172A]">{d.name}</p>
                      <p className="text-xs text-[#475569]">
                        {d.phone} • {d.village}
                      </p>
                    </td>
                    <td className="py-3.5 px-4 text-xs">
                      <p className="font-semibold">{d.vehicleModel}</p>
                      <p className="font-mono text-[#0F172A]">{d.vehicleNumber}</p>
                    </td>
                    <td className="py-3.5 px-4 font-mono text-xs">{d.licenceNumber}</td>
                    <td className="py-3.5 px-4 space-y-1">
                      <StatusBadge status={d.approvalStatus} />
                      <p className="text-[11px] text-[#475569]">
                        {d.isOnline ? 'Online' : 'Offline'}
                      </p>
                    </td>
                    <td className="py-3.5 px-4">
                      <div className="flex flex-wrap gap-1.5">
                        {d.approvalStatus !== 'Approved' && (
                          <button
                            onClick={() => updateDriverApproval(d.id, 'Approved')}
                            className="px-2.5 py-1.5 rounded-lg bg-sky-600 text-white text-xs font-bold inline-flex items-center gap-1 cursor-pointer"
                          >
                            <CheckCircle2 className="w-3.5 h-3.5" />
                            Approve
                          </button>
                        )}
                        {d.approvalStatus !== 'Rejected' && (
                          <button
                            onClick={() => updateDriverApproval(d.id, 'Rejected')}
                            className="px-2.5 py-1.5 rounded-lg bg-rose-50 text-rose-700 border border-rose-200 text-xs font-bold inline-flex items-center gap-1 cursor-pointer"
                          >
                            <XCircle className="w-3.5 h-3.5" />
                            Suspend
                          </button>
                        )}
                      </div>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      )}

      {/* TAB 3: CUSTOMERS */}
      {activeTab === 'customers' && (
        <div className="bg-white rounded-3xl border border-[#BAE6FD] overflow-hidden">
          <div className="p-5 border-b border-[#BAE6FD]">
            <h2 className="font-display text-xl font-bold text-[#0F172A]">
              Customer Management
            </h2>
          </div>
          <div className="overflow-x-auto">
            <table className="w-full text-left text-sm">
              <thead className="bg-[#F8FAFC] border-b border-[#BAE6FD] text-xs uppercase text-[#475569]">
                <tr>
                  <th className="py-3 px-4">Customer</th>
                  <th className="py-3 px-4">Phone</th>
                  <th className="py-3 px-4">Home Village</th>
                  <th className="py-3 px-4">Rides</th>
                  <th className="py-3 px-4">Status</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-[#E0F2FE]">
                {customers.map((c) => (
                  <tr key={c.id}>
                    <td className="py-3.5 px-4 font-bold text-[#0F172A]">{c.name}</td>
                    <td className="py-3.5 px-4 text-xs">{c.phone}</td>
                    <td className="py-3.5 px-4 text-xs">{c.village}</td>
                    <td className="py-3.5 px-4 font-bold text-[#0F172A]">{c.totalRides}</td>
                    <td className="py-3.5 px-4">
                      <StatusBadge status={c.status} />
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      )}

      {/* TAB 4: VILLAGE & ROUTE MANAGEMENT */}
      {activeTab === 'villages' && (
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
          <div className="lg:col-span-7 bg-white rounded-3xl border border-[#BAE6FD] p-6 space-y-4">
            <div className="flex items-center justify-between">
              <h2 className="font-display text-xl font-bold text-[#0F172A]">
                Village Management (Paderu Zone)
              </h2>
            </div>

            {/* Add New Approved Village */}
            <form onSubmit={handleAddVillage} className="grid grid-cols-1 sm:grid-cols-4 gap-2 bg-[#F8FAFC] p-3.5 rounded-2xl border border-[#BAE6FD]">
              <input
                type="text"
                required
                placeholder="Village name"
                value={newVillage.name}
                onChange={(e) => setNewVillage({ ...newVillage, name: e.target.value })}
                className="sm:col-span-2 px-3 py-2 rounded-xl border border-[#BAE6FD] bg-white text-xs"
              />
              <input
                type="number"
                min={1}
                max={30}
                placeholder="Dist km"
                value={newVillage.distanceFromHubKm}
                onChange={(e) =>
                  setNewVillage({ ...newVillage, distanceFromHubKm: e.target.value })
                }
                className="px-3 py-2 rounded-xl border border-[#BAE6FD] bg-white text-xs"
              />
              <button
                type="submit"
                className="px-3 py-2 rounded-xl bg-[#0F172A] text-[#FBBF24] text-xs font-bold inline-flex items-center justify-center gap-1 cursor-pointer"
              >
                <Plus className="w-3.5 h-3.5" />
                Add Village
              </button>
            </form>

            <div className="space-y-2 max-h-96 overflow-y-auto pr-1">
              {villages.map((v) => (
                <div
                  key={v.id}
                  className="p-3 rounded-2xl border border-[#BAE6FD] flex items-center justify-between gap-3 text-sm"
                >
                  <div>
                    <p className="font-bold text-[#0F172A]">{v.name}</p>
                    <p className="text-xs text-[#475569]">
                      Mandal: {v.mandal} • {v.distanceFromHubKm} km from Hub
                    </p>
                  </div>
                  <button
                    onClick={() => toggleVillageActive(v.id)}
                    className={`px-3 py-1.5 rounded-lg text-xs font-bold cursor-pointer ${
                      v.active
                        ? 'bg-sky-100 text-sky-900'
                        : 'bg-gray-100 text-gray-600'
                    }`}
                  >
                    {v.active ? 'Approved' : 'Disabled'}
                  </button>
                </div>
              ))}
            </div>
          </div>

          {/* Route Management */}
          <div className="lg:col-span-5 bg-white rounded-3xl border border-[#BAE6FD] p-6 space-y-4">
            <h2 className="font-display text-xl font-bold text-[#0F172A] flex items-center gap-2">
              <Route className="w-5 h-5 text-[#EA580C]" />
              Route Management
            </h2>
            <div className="space-y-2.5">
              {routes.map((r) => (
                <div
                  key={r.id}
                  className="p-3.5 rounded-2xl bg-[#F8FAFC] border border-[#BAE6FD] flex items-center justify-between gap-2 text-xs"
                >
                  <div>
                    <p className="font-bold text-[#0F172A]">
                      {r.from} → {r.to}
                    </p>
                    <p className="text-[#475569]">
                      {r.distanceKm} km • Bike ₹{r.bikeFare} / Local ₹{r.localFare}
                    </p>
                  </div>
                  <button
                    onClick={() => toggleRouteActive(r.id)}
                    className={`px-2.5 py-1 rounded-lg font-bold cursor-pointer ${
                      r.active
                        ? 'bg-[#0F172A] text-[#FBBF24]'
                        : 'bg-gray-200 text-gray-600'
                    }`}
                  >
                    {r.active ? 'Active' : 'Paused'}
                  </button>
                </div>
              ))}
            </div>
          </div>
        </div>
      )}

      {/* TAB 5: FARE CONFIGURATION */}
      {activeTab === 'fares' && (
        <div className="bg-white rounded-3xl border border-[#BAE6FD] p-6 max-w-2xl space-y-5">
          <div>
            <h2 className="font-display text-xl font-bold text-[#0F172A]">
              Fare Configuration (Live Updates Booking Estimates)
            </h2>
            <p className="text-xs text-[#475569]">
              Adjust base fares, per-km rates, and Share / Round-Trip discounts for Paderu routes.
            </p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            {[
              { key: 'baseFareBike', label: 'Bike Base Fare (₹)' },
              { key: 'perKmBike', label: 'Bike Per-Km Rate (₹)' },
              { key: 'baseFareLocal', label: 'Local Passenger Base Fare (₹)' },
              { key: 'perKmLocal', label: 'Local Passenger Per-Km Rate (₹)' },
              { key: 'shareRideDiscountPct', label: 'Share Ride Discount (%)' },
              { key: 'roundTripDiscountPct', label: 'Round Trip Discount (%)' },
            ].map((field) => (
              <div key={field.key}>
                <label className="block text-xs font-bold text-[#0F172A] mb-1">
                  {field.label}
                </label>
                <input
                  type="number"
                  min={0}
                  value={fareConfig[field.key]}
                  onChange={(e) =>
                    updateFareConfig({ [field.key]: Number(e.target.value) })
                  }
                  className="w-full px-3.5 py-2.5 rounded-xl border border-[#BAE6FD] bg-[#F8FAFC] text-sm font-bold text-[#0F172A]"
                />
              </div>
            ))}
          </div>
        </div>
      )}

      {/* TAB 6: RIDE MONITORING */}
      {activeTab === 'rides' && (
        <div className="bg-white rounded-3xl border border-[#BAE6FD] overflow-hidden">
          <div className="p-5 border-b border-[#BAE6FD]">
            <h2 className="font-display text-xl font-bold text-[#0F172A]">
              Ride Monitoring
            </h2>
          </div>
          <div className="overflow-x-auto">
            <table className="w-full text-left text-sm">
              <thead className="bg-[#F8FAFC] border-b border-[#BAE6FD] text-xs uppercase text-[#475569]">
                <tr>
                  <th className="py-3 px-4">Ride ID</th>
                  <th className="py-3 px-4">Customer</th>
                  <th className="py-3 px-4">Route</th>
                  <th className="py-3 px-4">Rider</th>
                  <th className="py-3 px-4">Fare</th>
                  <th className="py-3 px-4">Status</th>
                  <th className="py-3 px-4">Action</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-[#E0F2FE]">
                {rides.map((r) => (
                  <tr key={r.id}>
                    <td className="py-3 px-4 font-mono text-xs font-bold">{r.id}</td>
                    <td className="py-3 px-4 text-xs font-semibold">{r.customerName}</td>
                    <td className="py-3 px-4 text-xs">
                      {r.pickupLocation} → {r.dropLocation}
                    </td>
                    <td className="py-3 px-4 text-xs">{r.driverName || 'Unassigned'}</td>
                    <td className="py-3 px-4 font-bold text-[#0F172A]">₹{r.fare}</td>
                    <td className="py-3 px-4">
                      <StatusBadge status={r.status} />
                    </td>
                    <td className="py-3 px-4">
                      {r.status !== 'Completed' && r.status !== 'Cancelled' && (
                        <button
                          onClick={() => cancelRide(r.id)}
                          className="text-xs font-bold text-rose-700 hover:underline cursor-pointer"
                        >
                          Cancel
                        </button>
                      )}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      )}

      {/* TAB 7: COMPLAINTS MANAGEMENT */}
      {activeTab === 'complaints' && (
        <div className="bg-white rounded-3xl border border-[#BAE6FD] p-6 space-y-4">
          <h2 className="font-display text-xl font-bold text-[#0F172A]">
            Complaints &amp; Safety Reports
          </h2>
          <div className="space-y-3">
            {complaints.map((c) => (
              <div
                key={c.id}
                className="p-4 rounded-2xl bg-[#F8FAFC] border border-[#BAE6FD] flex flex-col sm:flex-row sm:items-center justify-between gap-4"
              >
                <div className="space-y-1 text-sm">
                  <div className="flex items-center gap-2">
                    <span className="font-mono text-xs font-bold text-[#475569]">{c.id}</span>
                    <span className="text-xs font-bold text-[#0F172A]">{c.category}</span>
                    <StatusBadge status={c.status} />
                  </div>
                  <p className="text-[#0F172A]">{c.description}</p>
                  <p className="text-xs text-[#475569]">
                    Reported by {c.reporterName} ({c.reporterRole}) • Ride: {c.rideId}
                  </p>
                </div>
                {c.status === 'Open' && (
                  <button
                    onClick={() => resolveComplaint(c.id)}
                    className="shrink-0 px-4 py-2 rounded-xl bg-[#0F172A] text-[#FBBF24] text-xs font-bold cursor-pointer"
                  >
                    Mark Resolved
                  </button>
                )}
              </div>
            ))}
          </div>
        </div>
      )}

      {/* TAB 8: PLATFORM SETTINGS */}
      {activeTab === 'settings' && (
        <div className="bg-white rounded-3xl border border-[#BAE6FD] p-6 max-w-2xl space-y-5">
          <h2 className="font-display text-xl font-bold text-[#0F172A] flex items-center gap-2">
            <ShieldCheck className="w-5 h-5 text-[#EA580C]" />
            Platform Settings &amp; Backend Integration Readiness
          </h2>

          <div className="space-y-3">
            <label className="flex items-center justify-between p-3.5 rounded-2xl bg-[#F8FAFC] border border-[#BAE6FD] cursor-pointer">
              <span className="text-sm font-semibold text-[#0F172A]">
                Allow Share Ride Requests
              </span>
              <input
                type="checkbox"
                checked={platformSettings.allowShareRide}
                onChange={(e) =>
                  updatePlatformSettings({ allowShareRide: e.target.checked })
                }
                className="w-4 h-4 accent-[#0F172A]"
              />
            </label>

            <label className="flex items-center justify-between p-3.5 rounded-2xl bg-[#F8FAFC] border border-[#BAE6FD] cursor-pointer">
              <span className="text-sm font-semibold text-[#0F172A]">
                Allow Scheduled Future Rides
              </span>
              <input
                type="checkbox"
                checked={platformSettings.allowScheduledRides}
                onChange={(e) =>
                  updatePlatformSettings({ allowScheduledRides: e.target.checked })
                }
                className="w-4 h-4 accent-[#0F172A]"
              />
            </label>

            <div>
              <label className="block text-xs font-bold uppercase text-[#475569] mb-1">
                Max Service Radius from Paderu Hub (km)
              </label>
              <input
                type="number"
                value={platformSettings.maxServiceRadiusKm}
                onChange={(e) =>
                  updatePlatformSettings({ maxServiceRadiusKm: Number(e.target.value) })
                }
                className="w-full px-3.5 py-2.5 rounded-xl border border-[#BAE6FD] bg-[#F8FAFC] text-sm font-bold"
              />
            </div>
          </div>

          <div className="p-4 rounded-2xl bg-sky-50 border border-sky-200 text-xs text-sky-950 space-y-1">
            <p className="font-bold">Future Backend Integration Hooks Ready:</p>
            <p>
              • Auth (OTP/JWT) • Google Maps Distance Matrix &amp; Directions API • UPI/Razorpay Payments • Driver KYC &amp; WebSocket Ride Dispatch
            </p>
          </div>
        </div>
      )}
    </div>
  );
}
