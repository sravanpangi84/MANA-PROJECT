import React, { useState } from 'react';
import {
  AlertTriangle,
  CheckCircle2,
  FileCheck2,
  HardHat,
  PhoneCall,
  Share2,
  ShieldAlert,
  ShieldCheck,
  Users,
} from 'lucide-react';
import { useApp } from '../context/AppContext';

export function SafetyCentrePage() {
  const { setSosOpen, submitComplaint, platformSettings, currentCustomer } = useApp();
  const [form, setForm] = useState({
    rideId: '',
    category: 'Safety Feedback',
    description: '',
  });
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = (e) => {
    e.preventDefault();
    submitComplaint({
      reporterName: currentCustomer?.name || 'Safety Centre Visitor',
      reporterRole: 'Customer',
      rideId: form.rideId || 'General',
      category: form.category,
      description: form.description,
    });
    setSubmitted(true);
    setForm({ rideId: '', category: 'Safety Feedback', description: '' });
  };

  return (
    <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-10 sm:py-14 space-y-10">
      {/* Header */}
      <div className="bg-[#0F172A] text-white rounded-3xl p-8 sm:p-10 flex flex-col md:flex-row md:items-center justify-between gap-6">
        <div className="space-y-2 max-w-2xl">
          <span className="inline-flex items-center gap-1.5 text-xs font-bold uppercase tracking-wider text-[#FBBF24]">
            <ShieldCheck className="w-4 h-4" />
            MANA RIDE Safety Centre
          </span>
          <h1 className="font-display text-3xl sm:text-4xl font-extrabold">
            Your Safety on Every Paderu Ghat Road
          </h1>
          <p className="text-sm text-sky-100/85 leading-relaxed">
            From mandatory driving licence verification and helmets to instant Emergency SOS and Share Ride Details, safety is built into every journey.
          </p>
        </div>

        <button
          onClick={() => setSosOpen(true)}
          className="shrink-0 px-6 py-3.5 rounded-2xl bg-rose-600 hover:bg-rose-700 text-white font-extrabold text-sm inline-flex items-center gap-2 shadow-lg cursor-pointer"
        >
          <ShieldAlert className="w-5 h-5" />
          Open Emergency SOS
        </button>
      </div>

      {/* Safety Pillars */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
        {[
          {
            icon: FileCheck2,
            title: 'Verified Local Drivers',
            desc: 'Every rider submits a valid Driving Licence, Vehicle RC, and photo ID reviewed by the Paderu Admin team before going online.',
          },
          {
            icon: HardHat,
            title: 'Helmet & Hill-Road Rules',
            desc: 'Both rider and pillion passenger must wear helmets on bike rides. Riders follow safe speed limits on misty ghat curves.',
          },
          {
            icon: Share2,
            title: 'Share Ride Details',
            desc: 'Share your Ride ID, driver name, vehicle number, and destination with family members in one tap.',
          },
          {
            icon: Users,
            title: 'Share Ride Safety Policy',
            desc: 'Shared rides are permitted only within vehicle capacity, with verified passengers and matching village corridors.',
          },
          {
            icon: PhoneCall,
            title: 'Emergency Helpline Access',
            desc: `Direct quick-dial access to ${platformSettings.emergencyHelpline} and the Paderu Local Helpdesk (${platformSettings.supportPhone}).`,
          },
          {
            icon: AlertTriangle,
            title: 'Report a Problem',
            desc: 'Log any safety concern, route issue, or driver feedback directly to our Admin Safety Desk for prompt resolution.',
          },
        ].map((item) => {
          const Icon = item.icon;
          return (
            <div
              key={item.title}
              className="bg-white rounded-3xl border border-[#BAE6FD] p-6 shadow-sm space-y-2.5"
            >
              <div className="w-11 h-11 rounded-2xl bg-[#E0F2FE] text-[#0F172A] flex items-center justify-center">
                <Icon className="w-5 h-5 text-[#EA580C]" />
              </div>
              <h2 className="font-display text-lg font-bold text-[#0F172A]">{item.title}</h2>
              <p className="text-sm text-[#475569] leading-relaxed">{item.desc}</p>
            </div>
          );
        })}
      </div>

      {/* Report a Problem Form */}
      <div className="bg-white rounded-3xl border border-[#BAE6FD] p-6 sm:p-8 max-w-2xl mx-auto space-y-5">
        <div>
          <h2 className="font-display text-2xl font-bold text-[#0F172A]">
            Report a Safety Concern or Problem
          </h2>
          <p className="text-sm text-[#475569]">
            Submissions appear immediately in the Admin Dashboard Complaints queue.
          </p>
        </div>

        {submitted ? (
          <div className="bg-sky-50 border border-sky-200 rounded-2xl p-4 text-sm text-sky-900 flex items-center gap-2">
            <CheckCircle2 className="w-5 h-5 text-sky-600 shrink-0" />
            <span>Thank you! Your report has been logged with the Paderu Safety Desk.</span>
          </div>
        ) : (
          <form onSubmit={handleSubmit} className="space-y-4">
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div>
                <label className="block text-xs font-bold uppercase mb-1">
                  Ride ID (Optional)
                </label>
                <input
                  type="text"
                  value={form.rideId}
                  onChange={(e) => setForm({ ...form, rideId: e.target.value })}
                  placeholder="e.g. MR-261205-101"
                  className="w-full px-3.5 py-2.5 rounded-xl border border-[#BAE6FD] bg-[#F8FAFC] text-sm"
                />
              </div>
              <div>
                <label className="block text-xs font-bold uppercase mb-1">Category</label>
                <select
                  value={form.category}
                  onChange={(e) => setForm({ ...form, category: e.target.value })}
                  className="w-full px-3.5 py-2.5 rounded-xl border border-[#BAE6FD] bg-[#F8FAFC] text-sm"
                >
                  <option>Safety Feedback</option>
                  <option>Helmet / Driving Behaviour</option>
                  <option>Fare Discrepancy</option>
                  <option>Lost Item</option>
                </select>
              </div>
            </div>

            <div>
              <label className="block text-xs font-bold uppercase mb-1">
                Describe the Issue
              </label>
              <textarea
                required
                rows={3}
                value={form.description}
                onChange={(e) => setForm({ ...form, description: e.target.value })}
                placeholder="Share details so our local Paderu team can help..."
                className="w-full p-3.5 rounded-xl border border-[#BAE6FD] bg-[#F8FAFC] text-sm"
              />
            </div>

            <button
              type="submit"
              className="px-6 py-3 rounded-xl bg-[#0F172A] hover:bg-[#1E293B] text-white font-bold text-sm cursor-pointer"
            >
              Submit Safety Report
            </button>
          </form>
        )}
      </div>
    </div>
  );
}
