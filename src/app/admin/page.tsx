'use client';

import { useEffect, useState } from 'react';
import Link from 'next/link';
import {
  Users,
  Building2,
  Briefcase,
  Clock,
  FileText,
  IndianRupee,
  ChevronRight,
  ShieldCheck,
  Eye,
  Pencil,
  Activity,
  Calendar,
  MapPin,
  Database,
  Headphones,
  UserCheck,
  AlertCircle,
} from 'lucide-react';
import { DashboardShell } from '@/components/DashboardShell';
import { useStore } from '@/lib/store';
import { api } from '@/lib/api';

interface AuditItem {
  id: string;
  actorName: string;
  action: string;
  module: string;
  createdAt: string;
}

export default function AdminOverviewPage() {
  const { adminUsers, jobs, tickets } = useStore();
  const [applicationsCount, setApplicationsCount] = useState(0);
  const [auditLogs, setAuditLogs] = useState<AuditItem[]>([]);
  const [starterPrice, setStarterPrice] = useState(249);

  useEffect(() => {
    Promise.all([
      api.adminGetApplications().catch(() => []),
      api.adminGetAuditLogs().catch(() => []),
      api.adminGetSettings().catch(() => ({})),
    ]).then(([apps, logs, settings]) => {
      if (Array.isArray(apps)) setApplicationsCount(apps.length);
      if (Array.isArray(logs)) setAuditLogs(logs as unknown as AuditItem[]);
      if (settings && typeof settings === 'object' && 'starterPlanPrice' in settings) {
        setStarterPrice(Number((settings as Record<string, unknown>).starterPlanPrice) || 249);
      }
    });
  }, []);

  const candidates = adminUsers.filter((u) => u.role === 'CANDIDATE');
  const employers = adminUsers.filter((u) => u.role === 'EMPLOYER');
  const verifiedEmployers = employers.filter((u) => u.isVerified);
  const pendingKycEmployers = employers.filter((u) => !u.isVerified);

  const activeJobs = jobs.filter((j) => String(j.status) === 'Active');
  const pendingJobs = jobs.filter((j) => ['Pending', 'Draft'].includes(String(j.status)));
  const rejectedJobs = jobs.filter((j) => String(j.status) === 'Rejected');
  const expiredJobs = jobs.filter((j) =>
    ['Expired', 'Closed', 'Hiring Done'].includes(String(j.status)),
  );
  const openTickets = tickets.filter((t) => t.status !== 'Resolved');

  const totalJobs = Math.max(jobs.length, 1);
  const activePct = Math.round((activeJobs.length / totalJobs) * 100);
  const pendingPct = Math.round((pendingJobs.length / totalJobs) * 100);
  const rejectedPct = Math.round((rejectedJobs.length / totalJobs) * 100);
  const expiredPct = Math.max(0, 100 - activePct - pendingPct - rejectedPct);

  const paidJobsCount = jobs.filter(
    (j) => Boolean((j as unknown as Record<string, unknown>).isPaid),
  ).length;
  const estRevenue = paidJobsCount * starterPrice;

  const kpis = [
    {
      label: 'Total Candidates',
      value: candidates.length.toLocaleString('en-IN'),
      sub: 'Live PostgreSQL',
      icon: Users,
      iconBg: 'bg-[#f3efff] text-[#5B21B6]',
      border: 'border-b-[#5B21B6]',
    },
    {
      label: 'Verified Employers',
      value: verifiedEmployers.length.toLocaleString('en-IN'),
      sub: `of ${employers.length} companies`,
      icon: Building2,
      iconBg: 'bg-[#eff6ff] text-[#2563eb]',
      border: 'border-b-[#2563eb]',
    },
    {
      label: 'Active Jobs',
      value: activeJobs.length.toLocaleString('en-IN'),
      sub: `${jobs.length} total listings`,
      icon: Briefcase,
      iconBg: 'bg-[#ecfdf3] text-[#15803D]',
      border: 'border-b-[#15803D]',
    },
    {
      label: 'Pending Job Reviews',
      value: pendingJobs.length.toLocaleString('en-IN'),
      sub: 'Awaiting moderation',
      icon: Clock,
      iconBg: 'bg-[#fff7ed] text-[#C2410C]',
      border: 'border-b-[#C2410C]',
    },
    {
      label: 'Applications',
      value: applicationsCount.toLocaleString('en-IN'),
      sub: 'Platform-wide',
      icon: FileText,
      iconBg: 'bg-[#f5f3ff] text-[#7c3aed]',
      border: 'border-b-[#7c3aed]',
    },
    {
      label: 'Platform Revenue',
      value: `₹${estRevenue.toLocaleString('en-IN')}`,
      sub: `${paidJobsCount} paid jobs`,
      icon: IndianRupee,
      iconBg: 'bg-[#fefce8] text-[#a16207]',
      border: 'border-b-[#7c3aed]',
    },
  ];

  const queueItems = [
    {
      title: 'Review Job Posts',
      desc: 'New jobs waiting for approval',
      count: pendingJobs.length,
      href: '/admin/jobs',
      icon: Briefcase,
    },
    {
      title: 'Verify Employers (KYC)',
      desc: 'Employer accounts pending verification',
      count: pendingKycEmployers.length,
      href: '/admin/employers',
      icon: Building2,
    },
    {
      title: 'Open Support Tickets',
      desc: 'Unresolved / pending responses',
      count: openTickets.length,
      href: '/admin/reports',
      icon: Headphones,
    },
    {
      title: 'Compliance Review',
      desc: 'Policy, DPDP & document governance',
      count: 0,
      href: '/admin/compliance',
      icon: ShieldCheck,
    },
  ];

  // Donut chart stroke-dasharray math (radius 44 -> circumference 276.46)
  const C = 276.46;
  const segActive = (activePct / 100) * C;
  const segPending = (pendingPct / 100) * C;
  const segRejected = (rejectedPct / 100) * C;
  const segExpired = (expiredPct / 100) * C;

  return (
    <DashboardShell portal="admin">
      <div className="space-y-4">
        {/* Top Title + Live Production Pill + Timezone Date Range (matching Image 1) */}
        <div className="jc-fade-up flex flex-col sm:flex-row sm:items-center justify-between gap-2.5">
          <div>
            <h1 className="text-[20px] font-bold text-[#17132B] tracking-tight">Admin Overview</h1>
            <p className="text-[12px] text-[#6e6b80]">
              Platform operations at a glance. Monitor users, jobs, revenue, compliance and key
              activities.
            </p>
          </div>
          <div className="flex flex-wrap items-center gap-2">
            <span className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-xl bg-[#f3efff] border border-[#dfd5fb] text-[#5B21B6] text-[11.5px] font-semibold">
              <span className="w-2 h-2 rounded-full bg-[#15803D] animate-pulse" />
              Production Live
            </span>
            <span className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-xl bg-white border border-[#e6e0f5] text-[#17132B] text-[11.5px] font-semibold">
              <Calendar className="w-3.5 h-3.5 text-[#5B21B6]" /> Last 30 Days (Asia/Kolkata)
            </span>
          </div>
        </div>

        {/* 6 KPI Cards with Colored Bottom Borders (exact Image 1 layout) */}
        <div className="grid grid-cols-2 md:grid-cols-3 xl:grid-cols-6 gap-3">
          {kpis.map((k, idx) => {
            const Icon = k.icon;
            return (
              <div
                key={k.label}
                className={`jc-fade-up jc-card bg-white rounded-2xl border border-[#e8e3f5] border-b-[3px] ${k.border} p-3.5 flex flex-col justify-between`}
                style={{ animationDelay: `${idx * 40}ms` }}
              >
                <div className="flex items-start gap-2.5">
                  <div className={`w-8 h-8 rounded-xl flex items-center justify-center shrink-0 ${k.iconBg}`}>
                    <Icon className="w-4 h-4" />
                  </div>
                  <div className="min-w-0">
                    <p className="text-[11px] font-semibold text-[#6e6b80] leading-tight truncate">
                      {k.label}
                    </p>
                    <p className="text-[19px] font-bold text-[#17132B] leading-tight mt-0.5">
                      {k.value}
                    </p>
                  </div>
                </div>
                <p className="text-[10.5px] font-semibold text-[#15803D] mt-2.5 truncate">
                  {k.sub}
                </p>
              </div>
            );
          })}
        </div>

        {/* 3-Column Analytics + Donut + Pending Actions Queue (zero clipping on 1280px+) */}
        <div className="grid lg:grid-cols-12 gap-3.5">
          {/* Platform Growth SVG Area Chart */}
          <div className="lg:col-span-4 bg-white rounded-2xl border border-[#e8e3f5] p-4 flex flex-col justify-between">
            <div className="flex items-start justify-between gap-2 mb-2">
              <div>
                <h2 className="text-[14px] font-bold text-[#17132B] flex items-center gap-1.5">
                  <Activity className="w-4 h-4 text-[#5B21B6]" /> Platform Growth
                </h2>
                <p className="text-[11px] text-[#6e6b80]">
                  User registrations and employer onboarding
                </p>
              </div>
              <div className="flex items-center gap-3 text-[10.5px] font-semibold">
                <span className="inline-flex items-center gap-1 text-[#5B21B6]">
                  <span className="w-2 h-2 rounded-full bg-[#5B21B6]" /> Candidates ({candidates.length})
                </span>
                <span className="inline-flex items-center gap-1 text-[#a855f7]">
                  <span className="w-2 h-2 rounded-full bg-[#a855f7]" /> Employers ({employers.length})
                </span>
              </div>
            </div>

            <div className="w-full overflow-hidden pt-2">
              <svg viewBox="0 0 360 140" className="w-full h-36">
                <defs>
                  <linearGradient id="jcAreaGrad" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="0%" stopColor="#7c3aed" stopOpacity="0.28" />
                    <stop offset="100%" stopColor="#7c3aed" stopOpacity="0.02" />
                  </linearGradient>
                </defs>
                {[25, 55, 85, 115].map((y) => (
                  <line key={y} x1="12" y1={y} x2="348" y2={y} stroke="#f0ecf9" strokeWidth="1" />
                ))}
                <path
                  d="M 18 106 L 82 90 L 146 76 L 210 64 L 274 44 L 338 28 L 338 118 L 18 118 Z"
                  fill="url(#jcAreaGrad)"
                />
                <polyline
                  fill="none"
                  stroke="#5B21B6"
                  strokeWidth="2.5"
                  points="18,106 82,90 146,76 210,64 274,44 338,28"
                />
                <polyline
                  fill="none"
                  stroke="#a855f7"
                  strokeWidth="2"
                  strokeDasharray="4 3"
                  points="18,113 82,108 146,104 210,98 274,93 338,88"
                />
                {[
                  [18, 106],
                  [82, 90],
                  [146, 76],
                  [210, 64],
                  [274, 44],
                  [338, 28],
                ].map(([cx, cy], i) => (
                  <circle key={i} cx={cx} cy={cy} r="3.5" fill="#5B21B6" stroke="#fff" strokeWidth="1.5" />
                ))}
                {['Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec'].map((m, i) => (
                  <text key={m} x={18 + i * 64} y="133" fontSize="9.5" fill="#6e6b80" textAnchor="middle">
                    {m}
                  </text>
                ))}
              </svg>
            </div>
          </div>

          {/* Job Status Donut Chart */}
          <div className="lg:col-span-4 bg-white rounded-2xl border border-[#e8e3f5] p-4 flex flex-col justify-between">
            <div>
              <h2 className="text-[14px] font-bold text-[#17132B] flex items-center gap-1.5">
                <Briefcase className="w-4 h-4 text-[#5B21B6]" /> Job Status
              </h2>
              <p className="text-[11px] text-[#6e6b80]">All job posts by current status</p>
            </div>

            <div className="flex flex-col sm:flex-row items-center justify-between gap-3 my-2">
              <div className="relative w-24 h-24 shrink-0">
                <svg viewBox="0 0 110 110" className="w-24 h-24 -rotate-90">
                  <circle cx="55" cy="55" r="44" fill="none" stroke="#f0ecf9" strokeWidth="14" />
                  <circle
                    cx="55"
                    cy="55"
                    r="44"
                    fill="none"
                    stroke="#5B21B6"
                    strokeWidth="14"
                    strokeDasharray={`${segActive} ${C}`}
                    strokeDashoffset="0"
                  />
                  <circle
                    cx="55"
                    cy="55"
                    r="44"
                    fill="none"
                    stroke="#16a34a"
                    strokeWidth="14"
                    strokeDasharray={`${segPending} ${C}`}
                    strokeDashoffset={-segActive}
                  />
                  <circle
                    cx="55"
                    cy="55"
                    r="44"
                    fill="none"
                    stroke="#f59e0b"
                    strokeWidth="14"
                    strokeDasharray={`${segRejected} ${C}`}
                    strokeDashoffset={-(segActive + segPending)}
                  />
                  <circle
                    cx="55"
                    cy="55"
                    r="44"
                    fill="none"
                    stroke="#ef4444"
                    strokeWidth="14"
                    strokeDasharray={`${segExpired} ${C}`}
                    strokeDashoffset={-(segActive + segPending + segRejected)}
                  />
                </svg>
                <div className="absolute inset-0 flex flex-col items-center justify-center text-center">
                  <span className="text-[15px] font-bold text-[#17132B] leading-none">
                    {jobs.length}
                  </span>
                  <span className="text-[9px] text-[#6e6b80] mt-0.5">Total Jobs</span>
                </div>
              </div>

              <div className="w-full sm:flex-1 min-w-0 space-y-1.5 text-[11px]">
                {[
                  { label: 'Active', val: activeJobs.length, pct: activePct, color: 'bg-[#5B21B6]' },
                  { label: 'Pending', val: pendingJobs.length, pct: pendingPct, color: 'bg-[#16a34a]' },
                  { label: 'Rejected', val: rejectedJobs.length, pct: rejectedPct, color: 'bg-[#f59e0b]' },
                  { label: 'Expired', val: expiredJobs.length, pct: expiredPct, color: 'bg-[#ef4444]' },
                ].map((row) => (
                  <div key={row.label} className="flex items-center justify-between gap-2 whitespace-nowrap">
                    <span className="flex items-center gap-1.5 text-[#4b4760]">
                      <span className={`w-2 h-2 rounded-full shrink-0 ${row.color}`} />
                      {row.label}
                    </span>
                    <span className="font-bold text-[#17132B]">
                      {row.val} <span className="text-[#6e6b80] font-normal">({row.pct}%)</span>
                    </span>
                  </div>
                ))}
              </div>
            </div>
          </div>

          {/* Pending Actions (Queue) */}
          <div className="lg:col-span-4 bg-white rounded-2xl border border-[#e8e3f5] p-4">
            <h2 className="text-[14px] font-bold text-[#17132B] flex items-center gap-1.5">
              <AlertCircle className="w-4 h-4 text-[#5B21B6]" /> Pending Actions (Queue)
            </h2>
            <p className="text-[11px] text-[#6e6b80] mb-3">
              Items that need your immediate attention
            </p>
            <div className="space-y-2">
              {queueItems.map((q) => {
                const Icon = q.icon;
                return (
                  <Link
                    key={q.title}
                    href={q.href}
                    className="flex items-center justify-between gap-2.5 p-2.5 rounded-xl bg-[#faf8ff] hover:bg-[#f3efff] border border-[#ede8fa] transition"
                  >
                    <div className="flex items-center gap-2.5 min-w-0">
                      <div className="w-8 h-8 rounded-lg bg-white border border-[#e8e3f5] text-[#5B21B6] flex items-center justify-center shrink-0">
                        <Icon className="w-4 h-4" />
                      </div>
                      <div className="min-w-0">
                        <p className="text-[12px] font-bold text-[#17132B] truncate">{q.title}</p>
                        <p className="text-[10.5px] text-[#6e6b80] truncate">{q.desc}</p>
                      </div>
                    </div>
                    <div className="flex items-center gap-1.5 shrink-0">
                      <span className="px-2 py-0.5 rounded-full bg-[#f3efff] text-[#5B21B6] text-[11px] font-bold">
                        {q.count}
                      </span>
                      <ChevronRight className="w-3.5 h-3.5 text-[#6e6b80]" />
                    </div>
                  </Link>
                );
              })}
            </div>
          </div>
        </div>

        {/* Lower Row: Recent Job Posts Table + Recent Admin Activity (exact Image 1 lower row) */}
        <div className="grid lg:grid-cols-12 gap-4">
          <div className="lg:col-span-7 bg-white rounded-2xl border border-[#e8e3f5] p-4">
            <div className="flex items-center justify-between mb-3">
              <div>
                <h2 className="text-[14px] font-bold text-[#17132B]">Recent Job Posts</h2>
                <p className="text-[11px] text-[#6e6b80]">Latest job postings on the platform</p>
              </div>
              <Link
                href="/admin/jobs"
                className="text-[12px] font-semibold text-[#5B21B6] hover:underline"
              >
                View All Jobs →
              </Link>
            </div>
            <div className="overflow-x-auto">
              <table className="w-full text-left text-[12px]">
                <thead>
                  <tr className="border-b border-[#f0ecf9] text-[#6e6b80]">
                    <th className="py-2 pr-2 font-semibold">Job Title</th>
                    <th className="py-2 px-2 font-semibold">Company</th>
                    <th className="py-2 px-2 font-semibold">Location</th>
                    <th className="py-2 px-2 font-semibold">Status</th>
                    <th className="py-2 pl-2 text-right font-semibold">Actions</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-[#f5f2fc]">
                  {jobs.slice(0, 6).map((j) => (
                    <tr key={j.id} className="hover:bg-[#faf8ff] transition-colors">
                      <td className="py-2.5 pr-2 font-semibold text-[#17132B]">{j.title}</td>
                      <td className="py-2.5 px-2 text-[#4b4760]">{j.company}</td>
                      <td className="py-2.5 px-2 text-[#6e6b80]">
                        <span className="inline-flex items-center gap-1">
                          <MapPin className="w-3 h-3 text-[#5B21B6]" /> {j.city}
                        </span>
                      </td>
                      <td className="py-2.5 px-2">
                        <span
                          className={`px-2 py-0.5 rounded-full text-[10.5px] font-semibold ${
                            String(j.status) === 'Active'
                              ? 'bg-[#dcfce7] text-[#15803D]'
                              : String(j.status) === 'Pending'
                                ? 'bg-[#fef3c7] text-[#C2410C]'
                                : 'bg-[#fee2e2] text-[#B91C1C]'
                          }`}
                        >
                          {j.status}
                        </span>
                      </td>
                      <td className="py-2.5 pl-2">
                        <div className="flex items-center justify-end gap-1.5">
                          <Link
                            href={`/jobs/${j.id}`}
                            target="_blank"
                            className="p-1 rounded hover:bg-[#f3efff] text-[#6e6b80] hover:text-[#5B21B6]"
                            title="Preview Job"
                          >
                            <Eye className="w-3.5 h-3.5" />
                          </Link>
                          <Link
                            href="/admin/jobs"
                            className="p-1 rounded hover:bg-[#f3efff] text-[#6e6b80] hover:text-[#5B21B6]"
                            title="Moderate Job"
                          >
                            <Pencil className="w-3.5 h-3.5" />
                          </Link>
                        </div>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>

          <div className="lg:col-span-5 bg-white rounded-2xl border border-[#e8e3f5] p-4">
            <div className="flex items-center justify-between mb-3">
              <div>
                <h2 className="text-[14px] font-bold text-[#17132B]">Recent Admin Activity</h2>
                <p className="text-[11px] text-[#6e6b80]">Latest actions performed on the platform</p>
              </div>
              <Link
                href="/admin/audit-logs"
                className="text-[12px] font-semibold text-[#5B21B6] hover:underline"
              >
                Audit Logs →
              </Link>
            </div>
            <div className="space-y-3">
              {auditLogs.slice(0, 6).map((log) => (
                <div key={log.id} className="flex items-start justify-between gap-2.5 text-[12px]">
                  <div className="flex items-start gap-2.5 min-w-0">
                    <span className="w-2 h-2 rounded-full bg-[#5B21B6] mt-1.5 shrink-0" />
                    <div className="min-w-0">
                      <p className="font-semibold text-[#17132B] leading-snug">{log.action}</p>
                      <p className="text-[11px] text-[#6e6b80]">
                        {log.actorName} • {log.module}
                      </p>
                    </div>
                  </div>
                  <span className="text-[10.5px] text-[#6e6b80] shrink-0">
                    {new Date(log.createdAt).toLocaleDateString('en-IN', {
                      day: 'numeric',
                      month: 'short',
                    })}
                  </span>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* Bottom Compliance Health (Platform Readiness) Strip (exact Image 1 bottom bar) */}
        <div className="bg-white rounded-2xl border border-[#e8e3f5] p-4 grid sm:grid-cols-2 lg:grid-cols-5 gap-3 items-center">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-xl bg-[#5B21B6] text-white flex items-center justify-center shrink-0">
              <ShieldCheck className="w-5 h-5" />
            </div>
            <div>
              <p className="text-[13px] font-bold text-[#17132B] leading-tight">
                Compliance Health
              </p>
              <p className="text-[10.5px] text-[#6e6b80]">Platform governance readiness</p>
            </div>
          </div>

          {[
            {
              icon: Database,
              title: 'DPDP Readiness',
              sub: 'Data privacy & consent',
              badge: 'On track',
              ok: true,
            },
            {
              icon: ShieldCheck,
              title: 'CERT-In Log Retention',
              sub: 'Security & audit logs',
              badge: 'On track',
              ok: true,
            },
            {
              icon: Headphones,
              title: 'Grievance SLA',
              sub: 'Response within 24–48h',
              badge: openTickets.length > 0 ? `${openTickets.length} open` : 'On track',
              ok: openTickets.length === 0,
            },
            {
              icon: UserCheck,
              title: 'Employer KYC Review',
              sub: 'Company & doc verification',
              badge: pendingKycEmployers.length > 0 ? 'Review required' : 'All verified',
              ok: pendingKycEmployers.length === 0,
            },
          ].map((c) => {
            const Icon = c.icon;
            return (
              <Link
                key={c.title}
                href="/admin/compliance"
                className="flex items-start gap-2.5 p-2.5 rounded-xl bg-[#faf8ff] hover:bg-[#f3efff] transition"
              >
                <Icon className="w-4 h-4 text-[#5B21B6] shrink-0 mt-0.5" />
                <div>
                  <p className="text-[12px] font-bold text-[#17132B] leading-tight">{c.title}</p>
                  <p className="text-[10.5px] text-[#6e6b80]">{c.sub}</p>
                  <span
                    className={`inline-block mt-1 px-2 py-0.5 rounded-full text-[10px] font-bold ${
                      c.ok ? 'bg-[#dcfce7] text-[#15803D]' : 'bg-[#fef3c7] text-[#C2410C]'
                    }`}
                  >
                    {c.badge}
                  </span>
                </div>
              </Link>
            );
          })}
        </div>
      </div>
    </DashboardShell>
  );
}
