import React, { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { ArrowRight, Mail, MapPin, Phone, User, UserPlus } from 'lucide-react';
import { useApp } from '../context/AppContext';

export function CustomerRegisterPage() {
  const { villages, registerCustomer } = useApp();
  const navigate = useNavigate();
  const activeVillages = villages.filter((v) => v.active);

  const [form, setForm] = useState({
    name: '',
    phone: '',
    email: '',
    village: activeVillages[0]?.name || 'Paderu Town (Bus Stand)',
  });

  const handleSubmit = (e) => {
    e.preventDefault();
    registerCustomer(form);
    navigate('/book');
  };

  return (
    <div className="max-w-lg mx-auto px-4 py-12 sm:py-16">
      <div className="bg-white rounded-3xl border border-[#BAE6FD] shadow-sm p-6 sm:p-8 space-y-6">
        <div className="text-center space-y-2">
          <div className="w-12 h-12 rounded-2xl bg-[#FBBF24] text-[#0F172A] flex items-center justify-center mx-auto">
            <UserPlus className="w-6 h-6" />
          </div>
          <h1 className="font-display text-2xl font-bold text-[#0F172A]">
            Customer Registration
          </h1>
          <p className="text-sm text-[#475569]">
            Join MANA RIDE to book local bike taxis and village rides around Paderu.
          </p>
        </div>

        <form onSubmit={handleSubmit} className="space-y-4">
          <div>
            <label className="block text-xs font-bold uppercase tracking-wider text-[#0F172A] mb-1.5">
              Full Name
            </label>
            <div className="relative">
              <User className="w-4 h-4 text-[#475569] absolute left-3.5 top-3.5" />
              <input
                type="text"
                required
                value={form.name}
                onChange={(e) => setForm({ ...form, name: e.target.value })}
                placeholder="e.g. Padma Killo"
                className="w-full pl-10 pr-4 py-2.5 rounded-xl border border-[#BAE6FD] bg-[#F8FAFC] text-sm focus:outline-none focus:ring-2 focus:ring-[#F97316]"
              />
            </div>
          </div>

          <div>
            <label className="block text-xs font-bold uppercase tracking-wider text-[#0F172A] mb-1.5">
              Mobile Number
            </label>
            <div className="relative">
              <Phone className="w-4 h-4 text-[#475569] absolute left-3.5 top-3.5" />
              <input
                type="tel"
                required
                value={form.phone}
                onChange={(e) => setForm({ ...form, phone: e.target.value })}
                placeholder="+91 98XXX XXXXX"
                className="w-full pl-10 pr-4 py-2.5 rounded-xl border border-[#BAE6FD] bg-[#F8FAFC] text-sm focus:outline-none focus:ring-2 focus:ring-[#F97316]"
              />
            </div>
          </div>

          <div>
            <label className="block text-xs font-bold uppercase tracking-wider text-[#0F172A] mb-1.5">
              Email (Optional)
            </label>
            <div className="relative">
              <Mail className="w-4 h-4 text-[#475569] absolute left-3.5 top-3.5" />
              <input
                type="email"
                value={form.email}
                onChange={(e) => setForm({ ...form, email: e.target.value })}
                placeholder="name@example.in"
                className="w-full pl-10 pr-4 py-2.5 rounded-xl border border-[#BAE6FD] bg-[#F8FAFC] text-sm focus:outline-none focus:ring-2 focus:ring-[#F97316]"
              />
            </div>
          </div>

          <div>
            <label className="block text-xs font-bold uppercase tracking-wider text-[#0F172A] mb-1.5">
              Home Village / Town Area
            </label>
            <div className="relative">
              <MapPin className="w-4 h-4 text-[#475569] absolute left-3.5 top-3.5" />
              <select
                value={form.village}
                onChange={(e) => setForm({ ...form, village: e.target.value })}
                className="w-full pl-10 pr-4 py-2.5 rounded-xl border border-[#BAE6FD] bg-[#F8FAFC] text-sm focus:outline-none focus:ring-2 focus:ring-[#F97316]"
              >
                {activeVillages.map((v) => (
                  <option key={v.id} value={v.name}>
                    {v.name} ({v.mandal})
                  </option>
                ))}
              </select>
            </div>
          </div>

          <button
            type="submit"
            className="w-full py-3 rounded-xl bg-[#0F172A] hover:bg-[#1E293B] text-white font-bold text-sm inline-flex items-center justify-center gap-2 transition cursor-pointer"
          >
            Register &amp; Start Booking
            <ArrowRight className="w-4 h-4 text-[#FBBF24]" />
          </button>
        </form>

        <p className="text-center text-sm text-[#475569]">
          Already registered?{' '}
          <Link to="/customer/login" className="font-bold text-[#0F172A] underline">
            Customer Login
          </Link>
        </p>
      </div>
    </div>
  );
}
