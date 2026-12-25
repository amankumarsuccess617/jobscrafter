'use client';

import { useEffect, useState } from 'react';
import { BarChart3 } from 'lucide-react';
import { DashboardShell } from '@/components/DashboardShell';
import { useStore } from '@/lib/store';
import { api } from '@/lib/api';

export default function EmployerReportsPage() {
  const { jobs } = useStore();
  const [stats, setStats] = useState({ totalJobs: 0, applications: 0, shortlisted: 0, hired: 0 });

  useEffect(() => {
    api
      .employerStats()
      .then((s) => setStats(s))
      .catch(() => {});
  }, []);

  const totalApps = Math.max(stats.applications, 1);
  const shortPct = Math.round((stats.shortlisted / totalApps) * 100);
  const hiredPct = Math.round((stats.hired / totalApps) * 100);

  return (
    <DashboardShell portal="employer">
      <div className="space-y-4">
        <div>
          <h1 className="text-[19px] font-bold text-[#17132B] flex items-center gap-2">
            <BarChart3 className="w-5 h-5 text-[#5B21B6]" /> Reports &amp; Hiring Insights
          </h1>
          <p className="text-[12px] text-[#6e6b80]">
            Track your live job performance, conversion funnel, and hiring metrics
          </p>
        </div>

        <div className="grid grid-cols-2 lg:grid-cols-4 gap-3.5">
          {[
            { label: 'Jobs Posted', val: stats.totalJobs || jobs.length, color: 'border-b-[#5B21B6]' },
            { label: 'Total Applications', val: stats.applications, color: 'border-b-[#2563eb]' },
            { label: 'Shortlisted', val: stats.shortlisted, color: 'border-b-[#15803D]' },
            { label: 'Hired', val: stats.hired, color: 'border-b-[#C2410C]' },
          ].map((k) => (
            <div
              key={k.label}
              className={`bg-white rounded-2xl border border-[#e8e3f5] border-b-[3px] ${k.color} p-4`}
            >
              <p className="text-[11.5px] font-semibold text-[#6e6b80]">{k.label}</p>
              <p className="text-2xl font-bold text-[#17132B] mt-1">{k.val}</p>
            </div>
          ))}
        </div>

        <div className="bg-white rounded-2xl border border-[#e8e3f5] p-5 space-y-3">
          <h2 className="text-[14.5px] font-bold text-[#17132B]">Hiring Conversion Funnel</h2>
          {[
            { label: 'Applications Received', val: stats.applications, pct: 100, bar: 'bg-[#5B21B6]' },
            { label: 'Shortlisted Candidates', val: stats.shortlisted, pct: shortPct, bar: 'bg-[#2563eb]' },
            { label: 'Final Hires', val: stats.hired, pct: hiredPct, bar: 'bg-[#15803D]' },
          ].map((row) => (
            <div key={row.label} className="space-y-1 text-[12px]">
              <div className="flex justify-between font-semibold">
                <span className="text-[#4b4760]">{row.label}</span>
                <span className="text-[#17132B]">
                  {row.val} ({row.pct}%)
                </span>
              </div>
              <div className="h-2.5 rounded-full bg-[#f3efff] overflow-hidden">
                <div className={`h-full rounded-full ${row.bar}`} style={{ width: `${row.pct}%` }} />
              </div>
            </div>
          ))}
        </div>
      </div>
    </DashboardShell>
  );
}
