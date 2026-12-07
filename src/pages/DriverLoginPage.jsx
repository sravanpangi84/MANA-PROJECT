import React, { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { ArrowRight, Bike, Lock, Phone, Sparkles } from 'lucide-react';
import { useApp } from '../context/AppContext';

export function DriverLoginPage() {
  const { loginDriver, drivers } = useApp();
  const navigate = useNavigate();
  const [identifier, setIdentifier] = useState('+91 94912 34081');
  const [pin, setPin] = useState('2026');

  const handleSubmit = (e) => {
    e.preventDefault();
    loginDriver(identifier);
    navigate('/driver/dashboard');
  };

  return (
    <div className="max-w-md mx-auto px-4 py-12 sm:py-16">
      <div className="bg-white rounded-3xl border border-[#BAE6FD] shadow-sm p-6 sm:p-8 space-y-6">
        <div className="text-center space-y-2">
          <div className="w-12 h-12 rounded-2xl bg-[#0F172A] text-[#FBBF24] flex items-center justify-center mx-auto">
            <Bike className="w-6 h-6" />
          </div>
          <h1 className="font-display text-2xl font-bold text-[#0F172A]">
            Driver &amp; Rider Login
          </h1>
          <p className="text-sm text-[#475569]">
            Sign in to manage ride requests, earnings, and your Paderu availability.
          </p>
        </div>

        <form onSubmit={handleSubmit} className="space-y-4">
          <div>
            <label className="block text-xs font-bold uppercase tracking-wider text-[#0F172A] mb-1.5">
              Registered Mobile or Licence ID
            </label>
            <div className="relative">
              <Phone className="w-4 h-4 text-[#475569] absolute left-3.5 top-3.5" />
              <input
                type="text"
                required
                value={identifier}
                onChange={(e) => setIdentifier(e.target.value)}
                placeholder="+91 94912 34081"
                className="w-full pl-10 pr-4 py-2.5 rounded-xl border border-[#BAE6FD] bg-[#F8FAFC] text-sm focus:outline-none focus:ring-2 focus:ring-[#F97316]"
              />
            </div>
          </div>

          <div>
            <label className="block text-xs font-bold uppercase tracking-wider text-[#0F172A] mb-1.5">
              Rider PIN
            </label>
            <div className="relative">
              <Lock className="w-4 h-4 text-[#475569] absolute left-3.5 top-3.5" />
              <input
                type="password"
                required
                value={pin}
                onChange={(e) => setPin(e.target.value)}
                className="w-full pl-10 pr-4 py-2.5 rounded-xl border border-[#BAE6FD] bg-[#F8FAFC] text-sm focus:outline-none focus:ring-2 focus:ring-[#F97316]"
              />
            </div>
          </div>

          <button
            type="submit"
            className="w-full py-3 rounded-xl bg-[#0F172A] hover:bg-[#1E293B] text-white font-bold text-sm inline-flex items-center justify-center gap-2 cursor-pointer"
          >
            Open Driver Dashboard
            <ArrowRight className="w-4 h-4 text-[#FBBF24]" />
          </button>
        </form>

        <div className="bg-[#F8FAFC] rounded-2xl p-4 border border-[#BAE6FD] space-y-2">
          <p className="text-xs font-bold text-[#0F172A] flex items-center gap-1.5">
            <Sparkles className="w-3.5 h-3.5 text-[#EA580C]" />
            Demo Rider Accounts
          </p>
          <div className="flex flex-wrap gap-2">
            {drivers.map((d) => (
              <button
                key={d.id}
                type="button"
                onClick={() => {
                  loginDriver(d.id);
                  navigate('/driver/dashboard');
                }}
                className="text-xs px-2.5 py-1.5 rounded-lg bg-white border border-[#BAE6FD] hover:border-[#0F172A] font-semibold text-[#0F172A] cursor-pointer"
              >
                {d.name.split(' ')[0]} ({d.approvalStatus})
              </button>
            ))}
          </div>
        </div>

        <p className="text-center text-sm text-[#475569]">
          Want to join as a local rider?{' '}
          <Link to="/driver/register" className="font-bold text-[#0F172A] underline">
            Become a MANA RIDE Driver
          </Link>
        </p>
      </div>
    </div>
  );
}
