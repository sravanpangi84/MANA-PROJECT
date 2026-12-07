import React from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight, Bike, HeartHandshake, Mountain, ShieldCheck } from 'lucide-react';

export function AboutPage() {
  return (
    <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-10 sm:py-14 space-y-12">
      {/* Hero Banner */}
      <section className="bg-gradient-to-br from-[#0F172A] to-[#1E293B] text-white rounded-3xl p-8 sm:p-12 space-y-4">
        <span className="inline-flex items-center gap-1.5 text-xs font-bold uppercase tracking-wider text-[#FBBF24]">
          <Mountain className="w-4 h-4" />
          Mana Ooru – Mana Ride – Mana Journey
        </span>
        <h1 className="font-display text-3xl sm:text-5xl font-extrabold max-w-3xl leading-tight">
          Built for Paderu’s Hills, Villages, and Local Communities.
        </h1>
        <p className="text-base text-sky-100/85 max-w-2xl leading-relaxed">
          MANA RIDE was envisioned to solve everyday last-mile travel across Paderu Town and surrounding villages in Alluri Sitharama Raju district — connecting residents, students, healthcare workers, and coffee growers with verified local riders.
        </p>
      </section>

      {/* Mission Cards */}
      <section className="grid grid-cols-1 md:grid-cols-3 gap-6">
        {[
          {
            icon: Mountain,
            title: 'Village-First Mobility',
            desc: 'Unlike metro ride-hailing apps built for big cities, MANA RIDE focuses exclusively on Paderu ghat roads, mandal centers, and admin-approved surrounding villages.',
          },
          {
            icon: Bike,
            title: 'Local Rider Livelihoods',
            desc: 'Local bike owners and passenger carrier drivers earn reliable daily income by serving their own communities without leaving home.',
          },
          {
            icon: HeartHandshake,
            title: 'Fair & Transparent Fares',
            desc: 'Upfront distance and fare estimates eliminate bargaining stress at bus stands and weekly shandies.',
          },
        ].map((card) => {
          const Icon = card.icon;
          return (
            <div
              key={card.title}
              className="bg-white rounded-3xl border border-[#BAE6FD] p-6 shadow-sm space-y-3"
            >
              <div className="w-12 h-12 rounded-2xl bg-[#E0F2FE] text-[#0F172A] flex items-center justify-center">
                <Icon className="w-6 h-6 text-[#EA580C]" />
              </div>
              <h2 className="font-display text-xl font-bold text-[#0F172A]">
                {card.title}
              </h2>
              <p className="text-sm text-[#475569] leading-relaxed">{card.desc}</p>
            </div>
          );
        })}
      </section>

      {/* CTA */}
      <section className="bg-white rounded-3xl border border-[#BAE6FD] p-8 flex flex-col sm:flex-row items-center justify-between gap-6">
        <div className="space-y-1">
          <p className="text-xs font-bold uppercase text-[#EA580C] flex items-center gap-1.5">
            <ShieldCheck className="w-4 h-4" />
            Ready to Ride or Partner?
          </p>
          <h3 className="font-display text-2xl font-bold text-[#0F172A]">
            Experience MANA RIDE in Paderu Today
          </h3>
        </div>
        <div className="flex flex-wrap gap-3">
          <Link
            to="/book"
            className="px-5 py-3 rounded-xl bg-[#0F172A] text-white font-bold text-sm inline-flex items-center gap-2"
          >
            Book a Ride
            <ArrowRight className="w-4 h-4 text-[#FBBF24]" />
          </Link>
          <Link
            to="/driver/register"
            className="px-5 py-3 rounded-xl bg-[#FBBF24] text-[#0F172A] font-extrabold text-sm"
          >
            Become a Rider
          </Link>
        </div>
      </section>
    </div>
  );
}
