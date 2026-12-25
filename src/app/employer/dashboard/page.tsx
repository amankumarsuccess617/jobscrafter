'use client';

import { useEffect, useState } from 'react';
import Link from 'next/link';
import {
  Briefcase,
  Users,
  CheckCircle2,
  UserCheck,
  Plus,
  Clock,
  Tag,
  AlertTriangle,
  BadgeCheck,
} from 'lucide-react';
import { DashboardShell } from '@/components/DashboardShell';
import { useStore } from '@/lib/store';
import { api } from '@/lib/api';

interface ActiveOffer {
  id: string;
  title: string;
  discountPercent: number;
  extraJobCredits: number;
  expiresAt: string;
  createdBy: string;
}

function formatCountdown(expiresAt: string, nowMs: number) {
  const diff = Math.max(0, new Date(expiresAt).getTime() - nowMs);
  if (diff <= 0) return 'EXPIRED';
  const h = Math.floor(diff / 3600000);
  const m = Math.floor((diff % 3600000) / 60000);
  const s = Math.floor((diff % 60000) / 1000);
  return `${String(h).padStart(2, '0')}h : ${String(m).padStart(2, '0')}m : ${String(s).padStart(2, '0')}s`;
}

export default function EmployerDashboardPage() {
  const { user, company, jobs, candidates, shortlistedIds } = useStore();
  const [offers, setOffers] = useState<ActiveOffer[]>([]);
  const [nowMs, setNowMs] = useState(Date.now());
  const [claimMsg, setClaimMsg] = useState('');

  const userExt = (user || {}) as unknown as Record<string, unknown>;
  const isVerified = Boolean(userExt.isVerified);
  const accountStatus = String(userExt.accountStatus || 'ACTIVE');

  useEffect(() => {
    api
      .getEmployerOffers()
      .then((list) => setOffers(list as unknown as ActiveOffer[]))
      .catch(() => {});
    const timer = setInterval(() => setNowMs(Date.now()), 1000);
    return () => clearInterval(timer);
  }, []);

  const liveOffers = offers.filter((o) => new Date(o.expiresAt).getTime() > nowMs);

  const claimOffer = async (id: string) => {
    try {
      const res = await api.claimEmployerOffer(id);
      setClaimMsg(
        `Offer claimed! +${res.creditsAdded} extra job credits added (${res.discountPercent}% discount unlocked).`,
      );
      setOffers((prev) => prev.filter((o) => o.id !== id));
    } catch (err) {
      setClaimMsg(err instanceof Error ? err.message : 'Offer expired or unavailable');
    }
  };

  const stats = [
    {
      label: 'Active Jobs',
      value: jobs.length,
      icon: Briefcase,
      cardBg: 'bg-[#f4f0ff] border-[#e6dcff]',
      iconColor: 'text-[#6b21d6]',
    },
    {
      label: 'Candidates',
      value: candidates.length,
      icon: Users,
      cardBg: 'bg-[#f0f7ff] border-[#dbeafe]',
      iconColor: 'text-[#2563eb]',
    },
    {
      label: 'Shortlisted',
      value: shortlistedIds.length,
      icon: CheckCircle2,
      cardBg: 'bg-[#ecfdf3] border-[#d1fadf]',
      iconColor: 'text-[#16a34a]',
    },
    {
      label: 'Free / Paid Credits',
      value: `${Number(userExt.freeJobCredits ?? 2)} / ${Number(userExt.paidJobCredits ?? 0)}`,
      icon: UserCheck,
      cardBg: 'bg-[#fffbeb] border-[#fef0c7]',
      iconColor: 'text-[#d97706]',
    },
  ];

  return (
    <DashboardShell portal="employer">
      <div className="space-y-4">
        {/* Re-Verification or Account Restriction Alert */}
        {accountStatus === 'REVERIFICATION_REQUIRED' && (
          <div className="jc-fade-up rounded-2xl bg-[#fef2f2] border border-[#fecaca] p-4 flex flex-col sm:flex-row sm:items-center justify-between gap-3">
            <div className="flex items-start gap-2.5 text-[#b91c1c]">
              <AlertTriangle className="w-5 h-5 shrink-0 mt-0.5" />
              <div>
                <p className="text-[13px] font-bold">
                  Duplicate Company Profile Detected — Re-Verification Required
                </p>
                <p className="text-[11.5px] mt-0.5">
                  Upload valid company KYC documents (GST / CIN / MSME / NGO) within 48 hours or
                  your company profile will be automatically suspended.
                </p>
              </div>
            </div>
            <Link
              href="/employer/company-profile"
              className="px-3.5 py-2 rounded-xl bg-[#dc2626] text-white text-[12px] font-semibold shrink-0 text-center"
            >
              Upload KYC Now
            </Link>
          </div>
        )}

        {/* Live Timed Sales Offers Banner */}
        {liveOffers.map((o) => (
          <div
            key={o.id}
            className="jc-fade-up rounded-2xl bg-gradient-to-r from-[#4c1d95] via-[#6b21d6] to-[#7c3aed] p-4 text-white flex flex-col sm:flex-row sm:items-center justify-between gap-3 shadow-md"
          >
            <div>
              <div className="flex items-center gap-2 text-[11px] font-bold text-[#fde047]">
                <Tag className="w-3.5 h-3.5" /> LIMITED-TIME SALES OFFER
                <span className="inline-flex items-center gap-1 px-2 py-0.5 rounded-full bg-black/25 text-white">
                  <Clock className="w-3 h-3 text-[#fde047]" /> {formatCountdown(o.expiresAt, nowMs)}
                </span>
              </div>
              <p className="text-[14.5px] font-bold mt-1">{o.title}</p>
              <p className="text-[12px] text-white/85">
                Get <strong>{o.discountPercent}% OFF</strong> +{' '}
                <strong>{o.extraJobCredits} Extra Job Post Credits</strong> — expires automatically
                when timer hits zero!
              </p>
            </div>
            <button
              type="button"
              onClick={() => claimOffer(o.id)}
              className="px-4 py-2 rounded-xl bg-[#facc15] hover:bg-[#eab308] text-[#161326] text-[12px] font-bold shrink-0 cursor-pointer"
            >
              Claim Offer Now
            </button>
          </div>
        ))}

        {claimMsg && (
          <div className="px-3.5 py-2 rounded-xl bg-[#dcfce7] text-[#15803d] text-[12px] font-semibold">
            ✓ {claimMsg}
          </div>
        )}

        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
          <div>
            <h1 className="text-[19px] font-bold text-[#161326] flex items-center gap-1.5">
              {company.name}
              {isVerified && (
                <span className="inline-flex items-center gap-1 px-2 py-0.5 rounded-full bg-[#e0f2fe] text-[#0284c7] text-[11px] font-bold">
                  <BadgeCheck className="w-3.5 h-3.5" /> Verified
                </span>
              )}
            </h1>
            <p className="text-[12.5px] text-[#6e6b80]">
              Employer Hiring Console • Status: <strong>{accountStatus}</strong>
            </p>
          </div>
          <Link
            href="/employer/post-job"
            className="jc-btn bg-[#6b21d6] hover:bg-[#4c1d95] text-white text-[12.5px] font-semibold px-4 py-2 rounded-xl flex items-center gap-1.5 self-start"
          >
            <Plus className="w-4 h-4" /> Post a Job
          </Link>
        </div>

        {/* 4 Real-Data Stat Cards */}
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-3.5">
          {stats.map((s) => {
            const Icon = s.icon;
            return (
              <div
                key={s.label}
                className={`jc-card rounded-2xl border p-4 flex flex-col justify-between ${s.cardBg}`}
              >
                <Icon className={`w-5 h-5 ${s.iconColor}`} />
                <div className="mt-3">
                  <p className="text-2xl font-bold text-[#161326] leading-none">{s.value}</p>
                  <p className="text-[12px] font-medium text-[#4b4760] mt-1">{s.label}</p>
                </div>
              </div>
            );
          })}
        </div>

        {/* Recent Applications */}
        <div className="bg-white rounded-2xl border border-[#eae6f4] p-5">
          <div className="flex items-center justify-between mb-3.5">
            <h2 className="text-[14.5px] font-bold text-[#161326]">Recent Candidates</h2>
            <Link
              href="/employer/candidates"
              className="text-[12px] font-semibold text-[#6b21d6] hover:underline"
            >
              View All
            </Link>
          </div>

          <div className="divide-y divide-[#f3eeff]">
            {candidates.slice(0, 6).map((c) => (
              <div key={c.id} className="py-2.5 flex items-center justify-between gap-3">
                <div className="flex items-center gap-3">
                  <div className="w-9 h-9 rounded-full bg-[#f3eeff] text-[#6b21d6] font-bold text-[12px] flex items-center justify-center">
                    {c.name.slice(0, 2).toUpperCase()}
                  </div>
                  <div>
                    <p className="text-[13px] font-semibold text-[#161326]">{c.name}</p>
                    <p className="text-[11.5px] text-[#6e6b80]">
                      {c.role} • {c.timeAgo}
                    </p>
                  </div>
                </div>
                <Link
                  href={`/employer/candidates/${c.id}`}
                  className="px-3 py-1 rounded-lg border border-[#eae6f4] hover:border-[#6b21d6] text-[12px] font-semibold text-[#161326]"
                >
                  View
                </Link>
              </div>
            ))}
          </div>
        </div>
      </div>
    </DashboardShell>
  );
}
