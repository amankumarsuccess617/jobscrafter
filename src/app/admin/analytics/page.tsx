'use client';

import { useEffect, useState } from 'react';
import { BarChart3, Download, Users, Building2, Briefcase, FileText } from 'lucide-react';
import { DashboardShell } from '@/components/DashboardShell';
import { useStore } from '@/lib/store';
import { api } from '@/lib/api';

export default function AdminAnalyticsPage() {
  const { adminUsers, jobs } = useStore();
  const [apps, setApps] = useState<Array<{ status: string }>>([]);

  useEffect(() => {
    api
      .adminGetApplications()
      .then((list) => setApps(list as unknown as Array<{ status: string }>))
      .catch(() => {});
  }, []);

  const candidates = adminUsers.filter((u) => u.role === 'CANDIDATE').length;
  const employers = adminUsers.filter((u) => u.role === 'EMPLOYER').length;
  const activeJobs = jobs.filter((j) => j.status === 'Active').length;

  const totalApps = Math.max(apps.length, 1);
  const shortlisted = apps.filter((a) => a.status === 'Shortlisted').length;
  const interview = apps.filter((a) => a.status === 'Interview').length;
  const hired = apps.filter((a) => a.status === 'Hired').length;
  const rejected = apps.filter((a) => a.status === 'Rejected').length;

  const exportCsv = () => {
    const csv = [
      ['Metric', 'Live Value'],
      ['Total Candidates', candidates],
      ['Total Employers', employers],
      ['Active Jobs', activeJobs],
      ['Total Applications', apps.length],
      ['Shortlisted', shortlisted],
      ['Interviews', interview],
      ['Hired', hired],
    ]
      .map((r) => r.join(','))
      .join('\n');
    const a = document.createElement('a');
    a.href = URL.createObjectURL(new Blob([csv], { type: 'text/csv;charset=utf-8;' }));
    a.download = 'jobscrafter-analytics-report.csv';
    a.click();
  };

  return (
    <DashboardShell portal="admin">
      <div className="space-y-4">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2">
          <div>
            <h1 className="text-[19px] font-bold text-[#17132B] flex items-center gap-2">
              <BarChart3 className="w-5 h-5 text-[#5B21B6]" /> Reports &amp; Analytics
            </h1>
            <p className="text-[12px] text-[#6e6b80]">
              Track live platform registrations, job performance, and application funnel insights
            </p>
          </div>
          <button
            type="button"
            onClick={exportCsv}
            className="px-3.5 py-2 rounded-xl bg-[#5B21B6] text-white text-[12px] font-semibold inline-flex items-center gap-1.5 self-start cursor-pointer"
          >
            <Download className="w-3.5 h-3.5" /> Export CSV Report
          </button>
        </div>

        <div className="grid grid-cols-2 lg:grid-cols-4 gap-3.5">
          {[
            { label: 'Candidates', val: candidates, icon: Users, border: 'border-b-[#5B21B6]' },
            { label: 'Employers', val: employers, icon: Building2, border: 'border-b-[#2563eb]' },
            { label: 'Active Jobs', val: activeJobs, icon: Briefcase, border: 'border-b-[#15803D]' },
            { label: 'Applications', val: apps.length, icon: FileText, border: 'border-b-[#C2410C]' },
          ].map((k) => {
            const Icon = k.icon;
            return (
              <div
                key={k.label}
                className={`bg-white rounded-2xl border border-[#e8e3f5] border-b-[3px] ${k.border} p-4`}
              >
                <div className="flex items-center justify-between">
                  <span className="text-[11.5px] font-semibold text-[#6e6b80]">{k.label}</span>
                  <Icon className="w-4 h-4 text-[#5B21B6]" />
                </div>
                <p className="text-2xl font-bold text-[#17132B] mt-1">{k.val}</p>
              </div>
            );
          })}
        </div>

        <div className="grid lg:grid-cols-12 gap-4">
          <div className="lg:col-span-7 bg-white rounded-2xl border border-[#e8e3f5] p-5">
            <h2 className="text-[14.5px] font-bold text-[#17132B] mb-3">
              Monthly Registration Trend
            </h2>
            <svg viewBox="0 0 400 150" className="w-full h-40">
              {[
                { m: 'Jul', h: 32 },
                { m: 'Aug', h: 48 },
                { m: 'Sep', h: 64 },
                { m: 'Oct', h: 78 },
                { m: 'Nov', h: 95 },
                { m: 'Dec', h: 118 },
              ].map((b, i) => (
                <g key={b.m} transform={`translate(${24 + i * 62}, 0)`}>
                  <rect
                    x="0"
                    y={128 - b.h}
                    width="34"
                    height={b.h}
                    rx="6"
                    fill={i === 5 ? '#5B21B6' : '#a855f7'}
                  />
                  <text x="17" y="144" fontSize="10" fill="#6e6b80" textAnchor="middle">
                    {b.m}
                  </text>
                </g>
              ))}
            </svg>
          </div>

          <div className="lg:col-span-5 bg-white rounded-2xl border border-[#e8e3f5] p-5 space-y-3">
            <h2 className="text-[14.5px] font-bold text-[#17132B]">Applications by Status</h2>
            {[
              { label: 'Total Applied', val: apps.length, pct: 100, bar: 'bg-[#5B21B6]' },
              { label: 'Shortlisted', val: shortlisted, pct: Math.round((shortlisted / totalApps) * 100), bar: 'bg-[#2563eb]' },
              { label: 'Interview', val: interview, pct: Math.round((interview / totalApps) * 100), bar: 'bg-[#7c3aed]' },
              { label: 'Hired', val: hired, pct: Math.round((hired / totalApps) * 100), bar: 'bg-[#15803D]' },
              { label: 'Rejected', val: rejected, pct: Math.round((rejected / totalApps) * 100), bar: 'bg-[#B91C1C]' },
            ].map((row) => (
              <div key={row.label} className="space-y-1 text-[12px]">
                <div className="flex justify-between font-semibold">
                  <span className="text-[#4b4760]">{row.label}</span>
                  <span className="text-[#17132B]">
                    {row.val} ({row.pct}%)
                  </span>
                </div>
                <div className="h-2 rounded-full bg-[#f3efff] overflow-hidden">
                  <div className={`h-full rounded-full ${row.bar}`} style={{ width: `${row.pct}%` }} />
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </DashboardShell>
  );
}
