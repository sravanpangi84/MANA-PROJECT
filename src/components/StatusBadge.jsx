import React from 'react';

const STYLES = {
  Requested: 'bg-amber-100 text-amber-900 border-amber-300',
  'Rider Assigned': 'bg-sky-100 text-sky-900 border-sky-300',
  Arriving: 'bg-indigo-100 text-indigo-900 border-indigo-300',
  'In Progress': 'bg-orange-100 text-orange-900 border-orange-300',
  Completed: 'bg-[#0F172A] text-amber-300 border-slate-700',
  Cancelled: 'bg-rose-100 text-rose-800 border-rose-200',
  Scheduled: 'bg-violet-100 text-violet-800 border-violet-200',
  Approved: 'bg-sky-100 text-sky-900 border-sky-300',
  Pending: 'bg-amber-100 text-amber-800 border-amber-200',
  Rejected: 'bg-rose-100 text-rose-800 border-rose-200',
  Active: 'bg-sky-100 text-sky-900 border-sky-300',
  Open: 'bg-amber-100 text-amber-800 border-amber-200',
  Resolved: 'bg-sky-100 text-sky-900 border-sky-300',
};

export function StatusBadge({ status }) {
  const cls = STYLES[status] || 'bg-slate-100 text-slate-800 border-slate-200';
  return (
    <span
      className={`inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-semibold border ${cls}`}
    >
      {status}
    </span>
  );
}
