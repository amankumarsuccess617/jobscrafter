'use client';

import { useEffect, useState } from 'react';
import { IndianRupee, ShieldCheck, CheckCircle2, LifeBuoy, Sparkles } from 'lucide-react';
import { DashboardShell } from '@/components/DashboardShell';
import { useStore } from '@/lib/store';
import { api } from '@/lib/api';

export default function AdminReportsPage() {
  const { tickets, resolveTicket, adminUsers, jobs } = useStore();
  const [starterPrice, setStarterPrice] = useState(249);
  const [growthPrice, setGrowthPrice] = useState(699);
  const [enterprisePrice, setEnterprisePrice] = useState(1499);

  useEffect(() => {
    api
      .adminGetSettings()
      .then((s) => {
        if (s.starterPlanPrice) setStarterPrice(Number(s.starterPlanPrice));
        if (s.growthPlanPrice) setGrowthPrice(Number(s.growthPlanPrice));
        if (s.enterprisePlanPrice) setEnterprisePrice(Number(s.enterprisePlanPrice));
      })
      .catch(() => {});
  }, []);

  const employers = adminUsers.filter((u) => u.role === 'EMPLOYER');
  const activeJobs = jobs.filter((j) => j.status === 'Active').length;
  const pausedJobs = jobs.length - activeJobs;

  const planCards = [
    {
      name: 'Starter Plan',
      price: `₹${starterPrice}`,
      desc: '5 Paid High-Visibility Job Posts',
      accent: 'from-[#6b21d6] to-[#8b5cf6]',
    },
    {
      name: 'Growth Plan',
      price: `₹${growthPrice}`,
      desc: '15 Paid Jobs + Priority ATS Ranking',
      accent: 'from-[#0284c7] to-[#38bdf8]',
    },
    {
      name: 'Enterprise Plan',
      price: `₹${enterprisePrice}`,
      desc: '50 Paid Jobs + Dedicated Hiring Boost',
      accent: 'from-[#059669] to-[#34d399]',
    },
  ];

  return (
    <DashboardShell portal="admin">
      <div className="space-y-4">
        <div className="jc-fade-up flex flex-col sm:flex-row sm:items-center justify-between gap-2 bg-white rounded-2xl border border-[#eae6f4] px-5 py-4">
          <div>
            <h1 className="text-[18px] font-extrabold text-[#161326] tracking-tight">
              Reports, Plans &amp; Support Tickets
            </h1>
            <p className="text-[12px] text-[#6e6b80] mt-0.5">
              Live employer plan tiers, paid vs free job breakdown, and user support queue
            </p>
          </div>
          <div className="flex items-center gap-2 text-[11.5px] font-bold">
            <span className="px-2.5 py-1 rounded-full bg-[#f3eeff] text-[#6b21d6]">
              {employers.length} Employers
            </span>
            <span className="px-2.5 py-1 rounded-full bg-[#dcfce7] text-[#15803d]">
              {activeJobs} Active • {pausedJobs} Closed/Paused
            </span>
          </div>
        </div>

        {/* Live Configured Pricing Tiers */}
        <div className="jc-fade-up grid sm:grid-cols-3 gap-3.5" style={{ animationDelay: '60ms' }}>
          {planCards.map((p) => (
            <div
              key={p.name}
              className="jc-card bg-white rounded-2xl border border-[#eae6f4] p-4 relative overflow-hidden"
            >
              <div className={`h-1 w-full bg-gradient-to-r ${p.accent} absolute top-0 left-0`} />
              <div className="flex items-center justify-between">
                <p className="text-[11.5px] font-bold uppercase tracking-wider text-[#6e6b80]">
                  {p.name}
                </p>
                <IndianRupee className="w-4 h-4 text-[#6b21d6]" />
              </div>
              <p className="text-2xl font-extrabold text-[#161326] mt-1.5">{p.price}</p>
              <p className="text-[11.5px] text-[#4b4760] mt-1">{p.desc}</p>
            </div>
          ))}
        </div>

        {/* Support Tickets */}
        <div
          className="jc-fade-up bg-white rounded-2xl border border-[#eae6f4] p-5"
          style={{ animationDelay: '120ms' }}
        >
          <div className="flex items-center justify-between mb-3.5">
            <h2 className="text-[14.5px] font-extrabold text-[#161326] flex items-center gap-1.5">
              <LifeBuoy className="w-4 h-4 text-[#6b21d6]" /> Support Tickets &amp; Job Reports
            </h2>
            <span className="text-[11.5px] font-semibold text-[#6e6b80]">
              {tickets.length} Total
            </span>
          </div>

          {tickets.length === 0 ? (
            <div className="py-10 text-center rounded-xl bg-[#faf8ff] border border-dashed border-[#dfd6f5]">
              <div className="w-10 h-10 rounded-full bg-[#dcfce7] text-[#15803d] mx-auto flex items-center justify-center mb-2">
                <CheckCircle2 className="w-5 h-5" />
              </div>
              <p className="text-[13.5px] font-bold text-[#161326]">All Clear — No Support Tickets</p>
              <p className="text-[11.5px] text-[#6e6b80] mt-0.5 max-w-sm mx-auto">
                No candidate or employer has reported an issue yet. Incoming tickets will appear here in real time.
              </p>
            </div>
          ) : (
            <div className="space-y-2.5">
              {tickets.map((t) => (
                <div
                  key={t.id}
                  className="p-3.5 rounded-xl border border-[#eae6f4] hover:border-[#d5c6f7] transition flex flex-col sm:flex-row sm:items-center justify-between gap-3"
                >
                  <div>
                    <div className="flex items-center gap-2">
                      <span className="px-2 py-0.5 rounded-md bg-[#f3eeff] text-[#6b21d6] text-[10.5px] font-bold">
                        {t.category}
                      </span>
                      <p className="text-[13px] font-bold text-[#161326]">{t.subject}</p>
                    </div>
                    <p className="text-[12px] text-[#4b4760] mt-1">{t.message}</p>
                    <p className="text-[11px] text-[#6e6b80] mt-1">
                      From: {t.userEmail} • {t.createdAt}
                    </p>
                  </div>

                  <div className="flex items-center gap-2 shrink-0">
                    <select
                      value={t.status}
                      onChange={(e) =>
                        resolveTicket(
                          t.id,
                          e.target.value as 'Open' | 'In Progress' | 'Resolved',
                        )
                      }
                      className="px-3 py-1.5 rounded-lg border border-[#eae6f4] text-[12px] font-semibold bg-white outline-none focus:border-[#6b21d6]"
                    >
                      <option value="Open">Open</option>
                      <option value="In Progress">In Progress</option>
                      <option value="Resolved">Resolved</option>
                    </select>
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>

        <div className="jc-fade-up flex items-center gap-2 px-4 py-2.5 rounded-xl bg-[#f3eeff] text-[#4c1d95] text-[11.5px] font-semibold">
          <ShieldCheck className="w-4 h-4 shrink-0" />
          <Sparkles className="w-3.5 h-3.5 shrink-0" />
          Want to update ₹{starterPrice} / ₹{growthPrice} / ₹{enterprisePrice} plan prices? Go to Plans &amp; Settings in the sidebar.
        </div>
      </div>
    </DashboardShell>
  );
}
