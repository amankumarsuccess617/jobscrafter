'use client';

import { useEffect, useState } from 'react';
import Link from 'next/link';
import {
  Users,
  Building2,
  Briefcase,
  Megaphone,
  Flag,
  CheckCircle2,
  ArrowRight,
  Mail,
  ShieldCheck,
  Sparkles,
  IndianRupee,
  MousePointerClick,
} from 'lucide-react';
import { DashboardShell } from '@/components/DashboardShell';
import { useStore } from '@/lib/store';
import { api } from '@/lib/api';

export default function AdminDashboardPage() {
  const { adminUsers, jobs, tickets, toggleVerifyUser } = useStore();
  const [adStats, setAdStats] = useState({ count: 0, clicks: 0 });
  const [sendingReminders, setSendingReminders] = useState(false);
  const [notice, setNotice] = useState('');

  useEffect(() => {
    api
      .adminGetAds()
      .then((list) => {
        const clicks = list.reduce((sum, a) => sum + Number(a.clicks || 0), 0);
        setAdStats({ count: list.length, clicks });
      })
      .catch(() => {});
  }, []);

  const candidatesCount = adminUsers.filter((u) => u.role === 'CANDIDATE').length;
  const employersCount = adminUsers.filter((u) => u.role === 'EMPLOYER').length;
  const verifiedUsers = adminUsers.filter((u) => u.isVerified).length;
  const openTickets = tickets.filter((t) => t.status !== 'Resolved').length;
  const activeJobs = jobs.filter((j) => j.status === 'Active').length;
  const paidJobs = jobs.filter((j) => Boolean((j as unknown as Record<string, unknown>).isPaid)).length;

  const sendReminders = async () => {
    setSendingReminders(true);
    setNotice('');
    try {
      const res = await api.adminSendReminders();
      setNotice(
        `Reminders sent! No-Job Employers: ${res.noJobRemindersSent} · Upgrade Alerts: ${res.upgradeRemindersSent}`,
      );
      setTimeout(() => setNotice(''), 4000);
    } catch {
      setNotice('Could not send reminders right now.');
    } finally {
      setSendingReminders(false);
    }
  };

  const kpis = [
    {
      label: 'Total Candidates',
      value: candidatesCount,
      sub: `${verifiedUsers} verified accounts`,
      icon: Users,
      gradient: 'from-[#6b21d6] to-[#7c3aed]',
      tint: 'bg-[#f4f0ff] text-[#6b21d6]',
    },
    {
      label: 'Registered Employers',
      value: employersCount,
      sub: '2 free job credits each',
      icon: Building2,
      gradient: 'from-[#2563eb] to-[#3b82f6]',
      tint: 'bg-[#eff6ff] text-[#2563eb]',
    },
    {
      label: 'Active Live Jobs',
      value: activeJobs,
      sub: `${paidJobs} paid boosted · ${Math.max(0, activeJobs - paidJobs)} free`,
      icon: Briefcase,
      gradient: 'from-[#059669] to-[#10b981]',
      tint: 'bg-[#ecfdf5] text-[#059669]',
    },
    {
      label: 'Banner Ads & Clicks',
      value: `${adStats.count} / ${adStats.clicks}`,
      sub: 'Active campaigns / clicks',
      icon: MousePointerClick,
      gradient: 'from-[#d97706] to-[#f59e0b]',
      tint: 'bg-[#fffbeb] text-[#d97706]',
    },
  ];

  const maxBar = Math.max(candidatesCount, employersCount, activeJobs, adStats.count, 1);
  const bars = [
    { label: 'Candidates', val: candidatesCount, color: 'bg-[#6b21d6]' },
    { label: 'Employers', val: employersCount, color: 'bg-[#2563eb]' },
    { label: 'Active Jobs', val: activeJobs, color: 'bg-[#10b981]' },
    { label: 'Live Ads', val: adStats.count, color: 'bg-[#f59e0b]' },
  ];

  return (
    <DashboardShell portal="admin">
      <div className="space-y-4 jc-fade-up">
        {/* Compact Executive Header + Quick Actions */}
        <div className="bg-white rounded-2xl border border-[#eae6f4] p-4 flex flex-col lg:flex-row lg:items-center justify-between gap-3">
          <div>
            <div className="flex items-center gap-2">
              <h1 className="text-[17px] font-extrabold text-[#161326] tracking-tight">
                Admin Command Center
              </h1>
              <span className="inline-flex items-center gap-1.5 px-2 py-0.5 rounded-full bg-[#ecfdf5] text-[#15803d] text-[10px] font-bold">
                <span className="w-1.5 h-1.5 rounded-full bg-[#16a34a] animate-pulse" />
                Live PostgreSQL
              </span>
            </div>
            <p className="text-[11.5px] text-[#6e6b80] mt-0.5">
              Real-time platform metrics, verifications, banner ads &amp; employer automation
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-2">
            <Link
              href="/admin/ads"
              className="px-3 py-1.5 rounded-xl bg-[#6b21d6] hover:bg-[#4c1d95] text-white text-[11.5px] font-bold inline-flex items-center gap-1.5 transition"
            >
              <Megaphone className="w-3.5 h-3.5" /> + New Banner Ad
            </Link>
            <button
              type="button"
              disabled={sendingReminders}
              onClick={sendReminders}
              className="px-3 py-1.5 rounded-xl bg-[#f3eeff] hover:bg-[#e9d5ff] text-[#5b1bc4] text-[11.5px] font-bold inline-flex items-center gap-1.5 transition cursor-pointer"
            >
              <Mail className="w-3.5 h-3.5" />
              {sendingReminders ? 'Sending...' : 'Send Reminders'}
            </button>
            <Link
              href="/admin/reports"
              className={`px-3 py-1.5 rounded-xl text-[11.5px] font-bold inline-flex items-center gap-1.5 ${
                openTickets > 0
                  ? 'bg-[#fee2e2] text-[#dc2626]'
                  : 'bg-[#ecfdf5] text-[#15803d]'
              }`}
            >
              <Flag className="w-3.5 h-3.5" /> {openTickets} Open Tickets
            </Link>
          </div>
        </div>

        {notice && (
          <div className="px-3.5 py-2 rounded-xl bg-[#dcfce7] border border-[#bbf7d0] text-[#15803d] text-[12px] font-semibold">
            ✓ {notice}
          </div>
        )}

        {/* 4 Compact Animated KPI Cards (100% Real Data) */}
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-3">
          {kpis.map((k) => {
            const Icon = k.icon;
            return (
              <div
                key={k.label}
                className="jc-card bg-white rounded-2xl border border-[#eae6f4] p-3.5 flex flex-col justify-between"
              >
                <div className="flex items-center justify-between">
                  <span className="text-[11px] font-semibold text-[#6e6b80]">{k.label}</span>
                  <div
                    className={`w-8 h-8 rounded-xl bg-gradient-to-br ${k.gradient} text-white flex items-center justify-center shadow-xs`}
                  >
                    <Icon className="w-4 h-4" />
                  </div>
                </div>
                <div className="mt-2.5">
                  <p className="text-2xl font-black text-[#161326] tracking-tight leading-none">
                    {k.value}
                  </p>
                  <p className="text-[10.5px] text-[#6e6b80] mt-1 font-medium">{k.sub}</p>
                </div>
              </div>
            );
          })}
        </div>

        {/* Main 12-Col Compact Grid */}
        <div className="grid lg:grid-cols-12 gap-4 items-start">
          {/* Left 7 cols: Compact Recent Accounts & Verification */}
          <div className="lg:col-span-7 bg-white rounded-2xl border border-[#eae6f4] p-4">
            <div className="flex items-center justify-between pb-2.5 mb-1 border-b border-[#f3eeff]">
              <div>
                <h2 className="text-[13.5px] font-extrabold text-[#161326]">
                  Recent Accounts &amp; Verification
                </h2>
                <p className="text-[11px] text-[#6e6b80]">
                  Latest registered candidates &amp; employers
                </p>
              </div>
              <Link
                href="/admin/users"
                className="text-[11.5px] font-bold text-[#6b21d6] hover:underline inline-flex items-center gap-1"
              >
                Manage All <ArrowRight className="w-3 h-3" />
              </Link>
            </div>

            <div className="divide-y divide-[#f5f3fb]">
              {adminUsers.slice(0, 7).map((u) => {
                const display = u.companyName || u.name;
                const initials = display
                  .split(' ')
                  .map((w) => w[0])
                  .join('')
                  .slice(0, 2)
                  .toUpperCase();
                return (
                  <div
                    key={u.id}
                    className="py-2.5 flex items-center justify-between gap-2.5 hover:bg-[#faf8ff] -mx-2 px-2 rounded-xl transition"
                  >
                    <div className="flex items-center gap-2.5 min-w-0">
                      <div className="w-8 h-8 rounded-full bg-[#f3eeff] text-[#5b1bc4] text-[11px] font-extrabold flex items-center justify-center shrink-0">
                        {initials}
                      </div>
                      <div className="min-w-0">
                        <p className="text-[12.5px] font-bold text-[#161326] flex items-center gap-1 truncate">
                          <span className="truncate">{display}</span>
                          {u.isVerified && (
                            <CheckCircle2 className="w-3.5 h-3.5 text-[#16a34a] shrink-0" />
                          )}
                        </p>
                        <p className="text-[11px] text-[#6e6b80] truncate">
                          <span className="font-semibold text-[#5b1bc4]">{u.role}</span> · {u.email}
                        </p>
                      </div>
                    </div>

                    <button
                      type="button"
                      onClick={() => toggleVerifyUser(u.id)}
                      className={`px-2.5 py-1 rounded-lg text-[11px] font-bold shrink-0 cursor-pointer transition ${
                        u.isVerified
                          ? 'bg-[#ecfdf5] text-[#15803d] hover:bg-[#dcfce7]'
                          : 'bg-[#6b21d6] text-white hover:bg-[#4c1d95]'
                      }`}
                    >
                      {u.isVerified ? 'Verified ✓' : 'Verify'}
                    </button>
                  </div>
                );
              })}
            </div>
          </div>

          {/* Right 5 cols: Analytics + Quick Operations + Support Status (Zero Blank Void!) */}
          <div className="lg:col-span-5 space-y-4">
            {/* Compact Visual Bar Analytics */}
            <div className="bg-white rounded-2xl border border-[#eae6f4] p-4">
              <div className="flex items-center justify-between mb-3">
                <h2 className="text-[13.5px] font-extrabold text-[#161326]">
                  Live Platform Overview
                </h2>
                <Sparkles className="w-4 h-4 text-[#6b21d6]" />
              </div>
              <div className="space-y-2.5">
                {bars.map((b) => {
                  const pct = Math.max(10, Math.round((b.val / maxBar) * 100));
                  return (
                    <div key={b.label} className="space-y-1">
                      <div className="flex justify-between text-[11px] font-semibold">
                        <span className="text-[#4b4760]">{b.label}</span>
                        <span className="text-[#161326] font-extrabold">{b.val}</span>
                      </div>
                      <div className="h-2 rounded-full bg-[#f3eeff] overflow-hidden">
                        <div
                          className={`h-full rounded-full ${b.color} transition-all duration-700`}
                          style={{ width: `${pct}%` }}
                        />
                      </div>
                    </div>
                  );
                })}
              </div>
            </div>

            {/* Quick Admin Controls */}
            <div className="bg-white rounded-2xl border border-[#eae6f4] p-4">
              <h2 className="text-[13.5px] font-extrabold text-[#161326] mb-2.5">
                Quick Admin Controls
              </h2>
              <div className="grid grid-cols-2 gap-2">
                {[
                  { href: '/admin/ads', icon: Megaphone, label: 'Banner Ads', sub: 'App & Web' },
                  { href: '/admin/settings', icon: IndianRupee, label: 'Plan Rates', sub: 'Starts ₹249' },
                  { href: '/admin/jobs', icon: ShieldCheck, label: 'Jobs Queue', sub: `${activeJobs} active` },
                  { href: '/admin/users', icon: Users, label: 'All Users', sub: `${adminUsers.length} total` },
                ].map((q) => {
                  const Icon = q.icon;
                  return (
                    <Link
                      key={q.label}
                      href={q.href}
                      className="jc-card p-2.5 rounded-xl border border-[#eae6f4] hover:border-[#6b21d6] bg-[#faf8ff] flex items-center gap-2.5"
                    >
                      <div className="w-8 h-8 rounded-lg bg-white text-[#6b21d6] flex items-center justify-center border border-[#eae6f4] shrink-0">
                        <Icon className="w-4 h-4" />
                      </div>
                      <div className="min-w-0">
                        <p className="text-[12px] font-bold text-[#161326] truncate">{q.label}</p>
                        <p className="text-[10px] text-[#6e6b80] truncate">{q.sub}</p>
                      </div>
                    </Link>
                  );
                })}
              </div>
            </div>

            {/* Compact Support & Reports Card */}
            <div className="bg-white rounded-2xl border border-[#eae6f4] p-4">
              <div className="flex items-center justify-between mb-2">
                <h2 className="text-[13.5px] font-extrabold text-[#161326]">Support &amp; Reports</h2>
                <Link
                  href="/admin/reports"
                  className="text-[11px] font-bold text-[#6b21d6] hover:underline"
                >
                  View All
                </Link>
              </div>
              {tickets.length === 0 ? (
                <div className="p-3 rounded-xl bg-[#ecfdf5] border border-[#bbf7d0] flex items-center gap-2.5">
                  <CheckCircle2 className="w-5 h-5 text-[#16a34a] shrink-0" />
                  <div>
                    <p className="text-[12px] font-bold text-[#15803d]">All Clear — 0 Open Tickets</p>
                    <p className="text-[10.5px] text-[#166534]">
                      No pending user complaints or job reports right now.
                    </p>
                  </div>
                </div>
              ) : (
                <div className="space-y-2">
                  {tickets.slice(0, 3).map((t) => (
                    <div
                      key={t.id}
                      className="p-2.5 rounded-xl bg-[#f7f5fc] border border-[#eae6f4] text-[11.5px]"
                    >
                      <div className="flex justify-between font-bold text-[#161326]">
                        <span className="truncate">{t.subject}</span>
                        <span className="text-[10px] text-[#6b21d6] shrink-0 ml-2">{t.status}</span>
                      </div>
                      <p className="text-[10.5px] text-[#6e6b80] truncate">{t.userEmail}</p>
                    </div>
                  ))}
                </div>
              )}
            </div>
          </div>
        </div>
      </div>
    </DashboardShell>
  );
}
