import React, { useState } from 'react';
import { CheckCircle2, Clock, HelpCircle, Mail, MapPin, PhoneCall, Send } from 'lucide-react';
import { useApp } from '../context/AppContext';

export function SupportPage() {
  const { platformSettings, submitComplaint, currentCustomer } = useApp();
  const [form, setForm] = useState({ name: '', phone: '', message: '' });
  const [sent, setSent] = useState(false);

  const handleSubmit = (e) => {
    e.preventDefault();
    submitComplaint({
      reporterName: form.name || currentCustomer?.name || 'Support Inquiry',
      reporterRole: 'Customer Support',
      rideId: 'Support Ticket',
      category: 'Customer Support',
      description: `${form.message} (Contact: ${form.phone})`,
    });
    setSent(true);
    setForm({ name: '', phone: '', message: '' });
  };

  return (
    <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-10 sm:py-14 space-y-10">
      <div className="text-center max-w-2xl mx-auto space-y-2">
        <span className="text-xs font-bold uppercase tracking-wider text-[#EA580C]">
          Contact &amp; Support
        </span>
        <h1 className="font-display text-3xl sm:text-4xl font-extrabold text-[#0F172A]">
          We&apos;re Here to Help in Paderu
        </h1>
        <p className="text-sm text-[#475569]">
          Questions about village coverage, driver onboarding, or your ride? Reach out to our local support desk.
        </p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
        {/* Contact Details & FAQ */}
        <div className="lg:col-span-5 space-y-5">
          <div className="bg-[#0F172A] text-white rounded-3xl p-6 space-y-4">
            <h2 className="font-display text-xl font-bold text-[#FBBF24]">
              Paderu Support Office
            </h2>
            <div className="space-y-3 text-sm text-sky-100">
              <p className="flex items-start gap-2.5">
                <MapPin className="w-4 h-4 text-[#FBBF24] mt-1 shrink-0" />
                <span>Main Road, Near RTC Bus Complex, Paderu, Alluri Sitharama Raju Dist, AP 531024</span>
              </p>
              <p className="flex items-center gap-2.5">
                <PhoneCall className="w-4 h-4 text-[#FBBF24] shrink-0" />
                <span>{platformSettings.supportPhone}</span>
              </p>
              <p className="flex items-center gap-2.5">
                <Mail className="w-4 h-4 text-[#FBBF24] shrink-0" />
                <span>support@manaride-paderu.in</span>
              </p>
              <p className="flex items-center gap-2.5">
                <Clock className="w-4 h-4 text-[#FBBF24] shrink-0" />
                <span>Daily: 5:30 AM – 10:00 PM IST</span>
              </p>
            </div>
          </div>

          <div className="bg-white rounded-3xl border border-[#BAE6FD] p-6 space-y-4">
            <h3 className="font-display text-lg font-bold text-[#0F172A] flex items-center gap-2">
              <HelpCircle className="w-5 h-5 text-[#EA580C]" />
              Quick FAQs
            </h3>
            <div className="space-y-3 text-sm">
              <div>
                <p className="font-bold text-[#0F172A]">Which villages are supported?</p>
                <p className="text-xs text-[#475569] mt-0.5">
                  Paderu Town and admin-approved surrounding villages within 25 km, including Vanjangi, Hukumpeta, Modapalli, Minumuluru, Tajangi, and Kothapalli.
                </p>
              </div>
              <div>
                <p className="font-bold text-[#0F172A]">How do local riders get verified?</p>
                <p className="text-xs text-[#475569] mt-0.5">
                  Drivers submit their Driving Licence, RC, and ID in Driver Registration; our Paderu Admin approves them before they can accept rides.
                </p>
              </div>
              <div>
                <p className="font-bold text-[#0F172A]">Can I book an early-morning Vanjangi ride?</p>
                <p className="text-xs text-[#475569] mt-0.5">
                  Yes! Use the Scheduled Ride toggle on the Book a Ride page to reserve a morning pickup.
                </p>
              </div>
            </div>
          </div>
        </div>

        {/* Support Message Form */}
        <div className="lg:col-span-7 bg-white rounded-3xl border border-[#BAE6FD] p-6 sm:p-8 shadow-sm space-y-5">
          <h2 className="font-display text-2xl font-bold text-[#0F172A]">
            Send a Message to Support
          </h2>

          {sent ? (
            <div className="bg-sky-50 border border-sky-200 rounded-2xl p-5 text-sm text-sky-900 flex items-center gap-3">
              <CheckCircle2 className="w-6 h-6 text-sky-600 shrink-0" />
              <div>
                <p className="font-bold">Support Ticket Created</p>
                <p className="text-xs mt-0.5">
                  Our Paderu support team has received your inquiry (visible in Admin Complaints/Support).
                </p>
              </div>
            </div>
          ) : (
            <form onSubmit={handleSubmit} className="space-y-4">
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label className="block text-xs font-bold uppercase mb-1">Your Name</label>
                  <input
                    type="text"
                    required
                    value={form.name}
                    onChange={(e) => setForm({ ...form, name: e.target.value })}
                    placeholder="Full Name"
                    className="w-full px-3.5 py-2.5 rounded-xl border border-[#BAE6FD] bg-[#F8FAFC] text-sm"
                  />
                </div>
                <div>
                  <label className="block text-xs font-bold uppercase mb-1">Mobile Number</label>
                  <input
                    type="tel"
                    required
                    value={form.phone}
                    onChange={(e) => setForm({ ...form, phone: e.target.value })}
                    placeholder="+91 98XXX XXXXX"
                    className="w-full px-3.5 py-2.5 rounded-xl border border-[#BAE6FD] bg-[#F8FAFC] text-sm"
                  />
                </div>
              </div>

              <div>
                <label className="block text-xs font-bold uppercase mb-1">Message</label>
                <textarea
                  required
                  rows={4}
                  value={form.message}
                  onChange={(e) => setForm({ ...form, message: e.target.value })}
                  placeholder="How can we help you?"
                  className="w-full p-3.5 rounded-xl border border-[#BAE6FD] bg-[#F8FAFC] text-sm"
                />
              </div>

              <button
                type="submit"
                className="px-6 py-3 rounded-xl bg-[#0F172A] hover:bg-[#1E293B] text-white font-bold text-sm inline-flex items-center gap-2 cursor-pointer"
              >
                <Send className="w-4 h-4 text-[#FBBF24]" />
                Send Message
              </button>
            </form>
          )}
        </div>
      </div>
    </div>
  );
}
