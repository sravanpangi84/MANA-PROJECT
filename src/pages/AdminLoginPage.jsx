import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { ArrowRight, KeyRound, ShieldCheck } from 'lucide-react';
import { useApp } from '../context/AppContext';

export function AdminLoginPage() {
  const { loginAdmin } = useApp();
  const navigate = useNavigate();
  const [username, setUsername] = useState('paderu.admin@manaride.in');
  const [passcode, setPasscode] = useState('MANA-ADMIN-2026');

  const handleSubmit = (e) => {
    e.preventDefault();
    loginAdmin();
    navigate('/admin/dashboard');
  };

  return (
    <div className="max-w-md mx-auto px-4 py-12 sm:py-16">
      <div className="bg-white rounded-3xl border border-[#BAE6FD] shadow-sm p-6 sm:p-8 space-y-6">
        <div className="text-center space-y-2">
          <div className="w-12 h-12 rounded-2xl bg-[#0F172A] text-[#FBBF24] flex items-center justify-center mx-auto">
            <ShieldCheck className="w-6 h-6" />
          </div>
          <h1 className="font-display text-2xl font-bold text-[#0F172A]">
            Admin Control Login
          </h1>
          <p className="text-sm text-[#475569]">
            Access MANA RIDE Paderu operations, driver verification, village approvals, and fare rules.
          </p>
        </div>

        <form onSubmit={handleSubmit} className="space-y-4">
          <div>
            <label className="block text-xs font-bold uppercase tracking-wider mb-1.5">
              Admin Email
            </label>
            <input
              type="email"
              required
              value={username}
              onChange={(e) => setUsername(e.target.value)}
              className="w-full px-4 py-2.5 rounded-xl border border-[#BAE6FD] bg-[#F8FAFC] text-sm"
            />
          </div>

          <div>
            <label className="block text-xs font-bold uppercase tracking-wider mb-1.5">
              Demo Passcode
            </label>
            <div className="relative">
              <KeyRound className="w-4 h-4 text-[#475569] absolute left-3.5 top-3" />
              <input
                type="password"
                required
                value={passcode}
                onChange={(e) => setPasscode(e.target.value)}
                className="w-full pl-10 pr-4 py-2.5 rounded-xl border border-[#BAE6FD] bg-[#F8FAFC] text-sm"
              />
            </div>
          </div>

          <button
            type="submit"
            className="w-full py-3 rounded-xl bg-[#0F172A] hover:bg-[#1E293B] text-white font-bold text-sm inline-flex items-center justify-center gap-2 cursor-pointer"
          >
            Enter Admin Dashboard
            <ArrowRight className="w-4 h-4 text-[#FBBF24]" />
          </button>
        </form>

        <p className="text-[11px] text-center text-[#475569]">
          Demo Mode: Pre-filled credentials let you explore the Admin Dashboard immediately.
        </p>
      </div>
    </div>
  );
}
