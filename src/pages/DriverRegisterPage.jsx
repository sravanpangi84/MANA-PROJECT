import React, { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import {
  ArrowRight,
  BadgeCheck,
  Bike,
  FileCheck2,
  MapPin,
  Phone,
  Upload,
  User,
} from 'lucide-react';
import { useApp } from '../context/AppContext';

export function DriverRegisterPage() {
  const { villages, registerDriver } = useApp();
  const navigate = useNavigate();
  const activeVillages = villages.filter((v) => v.active);

  const [form, setForm] = useState({
    name: '',
    phone: '',
    village: activeVillages[0]?.name || 'Paderu Town (Bus Stand)',
    vehicleType: 'bike',
    vehicleModel: '',
    vehicleNumber: '',
    licenceNumber: '',
    photoUploaded: false,
    dlUploaded: false,
    rcUploaded: false,
  });

  const handleSubmit = (e) => {
    e.preventDefault();
    registerDriver(form);
    navigate('/driver/dashboard');
  };

  return (
    <div className="max-w-2xl mx-auto px-4 py-10 sm:py-14">
      <div className="bg-white rounded-3xl border border-[#BAE6FD] shadow-sm p-6 sm:p-8 space-y-6">
        <div className="text-center space-y-2">
          <div className="w-12 h-12 rounded-2xl bg-[#FBBF24] text-[#0F172A] flex items-center justify-center mx-auto">
            <Bike className="w-6 h-6" />
          </div>
          <h1 className="font-display text-2xl sm:text-3xl font-bold text-[#0F172A]">
            Become a MANA RIDE Driver
          </h1>
          <p className="text-sm text-[#475569] max-w-md mx-auto">
            Join the Paderu Local Driver Community. Submit your bike or passenger carrier details for admin verification and start earning daily.
          </p>
        </div>

        <form onSubmit={handleSubmit} className="space-y-5">
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div>
              <label className="block text-xs font-bold uppercase tracking-wider mb-1.5">
                Full Name
              </label>
              <div className="relative">
                <User className="w-4 h-4 text-[#475569] absolute left-3.5 top-3" />
                <input
                  type="text"
                  required
                  value={form.name}
                  onChange={(e) => setForm({ ...form, name: e.target.value })}
                  placeholder="e.g. Raju Korra"
                  className="w-full pl-10 pr-3 py-2.5 rounded-xl border border-[#BAE6FD] bg-[#F8FAFC] text-sm"
                />
              </div>
            </div>

            <div>
              <label className="block text-xs font-bold uppercase tracking-wider mb-1.5">
                Mobile Number
              </label>
              <div className="relative">
                <Phone className="w-4 h-4 text-[#475569] absolute left-3.5 top-3" />
                <input
                  type="tel"
                  required
                  value={form.phone}
                  onChange={(e) => setForm({ ...form, phone: e.target.value })}
                  placeholder="+91 94XXX XXXXX"
                  className="w-full pl-10 pr-3 py-2.5 rounded-xl border border-[#BAE6FD] bg-[#F8FAFC] text-sm"
                />
              </div>
            </div>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div>
              <label className="block text-xs font-bold uppercase tracking-wider mb-1.5">
                Base Village / Zone
              </label>
              <div className="relative">
                <MapPin className="w-4 h-4 text-[#475569] absolute left-3.5 top-3" />
                <select
                  value={form.village}
                  onChange={(e) => setForm({ ...form, village: e.target.value })}
                  className="w-full pl-10 pr-3 py-2.5 rounded-xl border border-[#BAE6FD] bg-[#F8FAFC] text-sm"
                >
                  {activeVillages.map((v) => (
                    <option key={v.id} value={v.name}>
                      {v.name}
                    </option>
                  ))}
                </select>
              </div>
            </div>

            <div>
              <label className="block text-xs font-bold uppercase tracking-wider mb-1.5">
                Vehicle Category
              </label>
              <select
                value={form.vehicleType}
                onChange={(e) => setForm({ ...form, vehicleType: e.target.value })}
                className="w-full px-3 py-2.5 rounded-xl border border-[#BAE6FD] bg-[#F8FAFC] text-sm"
              >
                <option value="bike">Motorcycle (Bike Taxi)</option>
                <option value="local">Local Passenger Carrier (3-Wheeler/Cab)</option>
              </select>
            </div>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
            <div>
              <label className="block text-xs font-bold uppercase tracking-wider mb-1.5">
                Vehicle Model
              </label>
              <input
                type="text"
                required
                value={form.vehicleModel}
                onChange={(e) => setForm({ ...form, vehicleModel: e.target.value })}
                placeholder="e.g. Honda Shine 125"
                className="w-full px-3 py-2.5 rounded-xl border border-[#BAE6FD] bg-[#F8FAFC] text-sm"
              />
            </div>

            <div>
              <label className="block text-xs font-bold uppercase tracking-wider mb-1.5">
                Vehicle RC Number
              </label>
              <input
                type="text"
                required
                value={form.vehicleNumber}
                onChange={(e) => setForm({ ...form, vehicleNumber: e.target.value })}
                placeholder="AP 39 XX 1234"
                className="w-full px-3 py-2.5 rounded-xl border border-[#BAE6FD] bg-[#F8FAFC] text-sm uppercase"
              />
            </div>

            <div>
              <label className="block text-xs font-bold uppercase tracking-wider mb-1.5">
                Driving Licence No.
              </label>
              <input
                type="text"
                required
                value={form.licenceNumber}
                onChange={(e) => setForm({ ...form, licenceNumber: e.target.value })}
                placeholder="AP039202300XXXX"
                className="w-full px-3 py-2.5 rounded-xl border border-[#BAE6FD] bg-[#F8FAFC] text-sm uppercase"
              />
            </div>
          </div>

          {/* Document Verification Placeholders */}
          <div className="bg-[#F8FAFC] rounded-2xl p-4 border border-[#BAE6FD] space-y-3">
            <p className="text-xs font-bold text-[#0F172A] flex items-center gap-1.5">
              <FileCheck2 className="w-4 h-4 text-[#EA580C]" />
              Document Upload Placeholders (Demo Verification)
            </p>
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-2.5">
              {[
                { key: 'photoUploaded', label: 'Profile Photo' },
                { key: 'dlUploaded', label: 'Driving Licence' },
                { key: 'rcUploaded', label: 'Vehicle RC Book' },
              ].map((doc) => (
                <button
                  key={doc.key}
                  type="button"
                  onClick={() => setForm((f) => ({ ...f, [doc.key]: !f[doc.key] }))}
                  className={`py-2.5 px-3 rounded-xl border text-xs font-bold inline-flex items-center justify-center gap-1.5 cursor-pointer transition ${
                    form[doc.key]
                      ? 'bg-sky-100 text-sky-900 border-sky-300'
                      : 'bg-white text-[#475569] border-[#BAE6FD]'
                  }`}
                >
                  {form[doc.key] ? (
                    <BadgeCheck className="w-4 h-4 text-sky-700" />
                  ) : (
                    <Upload className="w-4 h-4" />
                  )}
                  {form[doc.key] ? `${doc.label} Attached` : `Upload ${doc.label}`}
                </button>
              ))}
            </div>
          </div>

          <button
            type="submit"
            className="w-full py-3.5 rounded-xl bg-[#0F172A] hover:bg-[#1E293B] text-white font-extrabold text-sm inline-flex items-center justify-center gap-2 cursor-pointer"
          >
            Submit for Admin Approval
            <ArrowRight className="w-4 h-4 text-[#FBBF24]" />
          </button>
        </form>

        <p className="text-center text-sm text-[#475569]">
          Already registered?{' '}
          <Link to="/driver/login" className="font-bold text-[#0F172A] underline">
            Driver Login
          </Link>
        </p>
      </div>
    </div>
  );
}
