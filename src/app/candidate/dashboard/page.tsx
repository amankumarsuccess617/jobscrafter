'use client';

import { useEffect, useState } from 'react';
import Link from 'next/link';
import {
  FileText,
  CheckCircle2,
  Calendar,
  Bookmark,
  MapPin,
  Briefcase,
  ArrowRight,
  Globe,
  MessageSquare,
  Sparkles,
} from 'lucide-react';
import { DashboardShell } from '@/components/DashboardShell';
import { useStore } from '@/lib/store';
import { api } from '@/lib/api';

interface LiveAd {
  id: string;
  title: string;
  sponsor: string;
  subtitle: string;
  ctaText: string;
  targetUrl: string;
  placement: string;
  bgTheme: string;
  ratingText?: string;
}

export default function CandidateDashboardPage() {
  const { user, jobs, applications, savedJobIds } = useStore();
  const [ads, setAds] = useState<LiveAd[]>([]);

  useEffect(() => {
    api
      .getAds()
      .then((res) => setAds(res as unknown as LiveAd[]))
      .catch(() => {});
  }, []);

  const topAd = ads.find((a) => a.placement === 'TOP_BANNER');
  const feedAd = ads.find((a) => a.placement === 'FEED_INLINE');
  const shortlisted = applications.filter((a) => a.status === 'Shortlisted').length;
  const interview = applications.filter((a) => a.status === 'Interview').length;
  const firstName = (user?.name || 'Candidate').split(' ')[0];

  const stats = [
    {
      label: 'Applied Jobs',
      value: applications.length,
      icon: FileText,
      cardBg: 'bg-[#f4f0ff] border-[#e6dcff]',
      iconColor: 'text-[#6b21d6]',
    },
    {
      label: 'Shortlisted',
      value: shortlisted,
      icon: CheckCircle2,
      cardBg: 'bg-[#ecfdf3] border-[#d1fadf]',
      iconColor: 'text-[#16a34a]',
    },
    {
      label: 'Interviews',
      value: interview,
      icon: Calendar,
      cardBg: 'bg-[#fffbeb] border-[#fef0c7]',
      iconColor: 'text-[#d97706]',
    },
    {
      label: 'Saved Jobs',
      value: savedJobIds.length,
      icon: Bookmark,
      cardBg: 'bg-[#f0f7ff] border-[#dbeafe]',
      iconColor: 'text-[#2563eb]',
    },
  ];

  return (
    <DashboardShell portal="candidate">
      <div className="space-y-4">
        {/* Compact Greeting Header matching Mobile App */}
        <div className="flex flex-wrap items-center justify-between gap-3">
          <div>
            <h1 className="text-lg font-extrabold text-[#161326]">Hi, {firstName}</h1>
            <p className="text-[12px] text-[#6e6b80]">Find your next verified job</p>
          </div>
          <Link
            href="/jobs"
            className="px-4 py-2 rounded-xl bg-[#6b21d6] hover:bg-[#4c1d95] text-white text-[12px] font-semibold inline-flex items-center gap-1.5"
          >
            Browse Jobs <ArrowRight className="w-3.5 h-3.5" />
          </Link>
        </div>

        {/* 4 Real Live KPI Cards (Zero fake offsets) */}
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-3">
          {stats.map((s) => {
            const Icon = s.icon;
            return (
              <div
                key={s.label}
                className={`rounded-2xl border p-3.5 flex flex-col justify-between ${s.cardBg}`}
              >
                <Icon className={`w-4.5 h-4.5 ${s.iconColor}`} />
                <div className="mt-2.5">
                  <p className="text-xl font-extrabold text-[#161326] leading-none">{s.value}</p>
                  <p className="text-[11.5px] font-medium text-[#4b4760] mt-1">{s.label}</p>
                </div>
              </div>
            );
          })}
        </div>

        {/* Mobile-App Style Build Your Resume + Quick Actions */}
        <div className="grid md:grid-cols-12 gap-3.5">
          <Link
            href="/resume-builder"
            className="md:col-span-7 rounded-2xl bg-gradient-to-r from-[#5b1bc4] to-[#7c3aed] p-4.5 text-white flex items-center justify-between gap-4 hover:shadow-md transition"
          >
            <div>
              <span className="inline-flex items-center gap-1 text-[10.5px] font-bold uppercase tracking-wider text-[#facc15]">
                <Sparkles className="w-3 h-3" /> ATS Resume Studio
              </span>
              <h2 className="text-[15px] font-extrabold mt-0.5">Build Your Resume</h2>
              <p className="text-[11.5px] text-white/85 mt-0.5">
                4 unified templates with photo upload &amp; PDF download.
              </p>
            </div>
            <div className="w-9 h-9 rounded-full bg-white/15 flex items-center justify-center shrink-0">
              <ArrowRight className="w-4 h-4" />
            </div>
          </Link>

          <div className="md:col-span-5 grid grid-cols-2 gap-2.5">
            {[
              { href: '/candidate/portfolio', icon: Globe, label: 'Public Profile' },
              { href: '/candidate/messages', icon: MessageSquare, label: 'Messages' },
              { href: '/candidate/saved-jobs', icon: Bookmark, label: 'Saved Jobs' },
              { href: '/candidate/applications', icon: FileText, label: 'Applications' },
            ].map((q) => {
              const Icon = q.icon;
              return (
                <Link
                  key={q.label}
                  href={q.href}
                  className="bg-white rounded-xl border border-[#eae6f4] hover:border-[#6b21d6] p-3 flex flex-col items-center justify-center gap-1.5 text-center transition"
                >
                  <Icon className="w-4.5 h-4.5 text-[#6b21d6]" />
                  <span className="text-[11.5px] font-bold text-[#161326]">{q.label}</span>
                </Link>
              );
            })}
          </div>
        </div>

        {/* Live Admin Top Banner Ad */}
        {topAd && (
          <a
            href={topAd.targetUrl}
            target="_blank"
            rel="noreferrer"
            onClick={() => api.clickAd(topAd.id).catch(() => {})}
            className="block rounded-2xl border border-[#bae6fd] bg-gradient-to-r from-[#e0f2fe] via-[#ecfeff] to-[#d1fae5] p-4 flex flex-col sm:flex-row sm:items-center justify-between gap-3 hover:shadow-md transition"
          >
            <div>
              <span className="inline-block px-2 py-0.5 rounded bg-black/15 text-[#0f172a] text-[10px] font-bold mb-1">
                Ad · {topAd.sponsor}
              </span>
              <p className="text-[13.5px] font-extrabold text-[#0f172a]">{topAd.title}</p>
              <p className="text-[11.5px] text-[#334155]">{topAd.subtitle}</p>
            </div>
            <span className="px-4 py-2 rounded-xl bg-[#4f46e5] text-white text-[12px] font-bold shrink-0 self-start sm:self-center">
              {topAd.ctaText}
            </span>
          </a>
        )}

        {/* Live Recommended Jobs */}
        <div className="bg-white rounded-2xl border border-[#eae6f4] p-4.5">
          <div className="flex items-center justify-between mb-3.5">
            <h2 className="text-[14.5px] font-extrabold text-[#161326]">Recommended Jobs</h2>
            <Link
              href="/jobs"
              className="text-[12px] font-semibold text-[#6b21d6] hover:underline"
            >
              View All
            </Link>
          </div>

          <div className="space-y-2.5">
            {jobs
              .filter((j) => j.status === 'Active')
              .slice(0, 5)
              .map((job, idx) => (
                <div key={job.id} className="space-y-2.5">
                  <div className="p-3 rounded-xl border border-[#eae6f4] hover:border-[#6b21d6] transition flex flex-col sm:flex-row sm:items-center justify-between gap-3">
                    <div className="flex items-center gap-3">
                      <div
                        className="w-10 h-10 rounded-xl flex items-center justify-center text-white font-extrabold text-xs shrink-0"
                        style={{ backgroundColor: job.logoBg }}
                      >
                        {job.logoText}
                      </div>
                      <div>
                        <p className="text-[13.5px] font-bold text-[#161326]">{job.title}</p>
                        <p className="text-[11.5px] text-[#6e6b80]">{job.company}</p>
                        <div className="flex flex-wrap items-center gap-3 mt-1 text-[11px] text-[#6e6b80]">
                          <span className="font-bold text-[#161326]">{job.salary}</span>
                          <span className="flex items-center gap-1">
                            <MapPin className="w-3 h-3" /> {job.city}
                          </span>
                          <span className="flex items-center gap-1">
                            <Briefcase className="w-3 h-3" /> {job.jobType}
                          </span>
                        </div>
                      </div>
                    </div>
                    <Link
                      href={`/jobs/${job.id}`}
                      className="bg-[#6b21d6] hover:bg-[#4c1d95] text-white text-[12px] font-semibold px-4 py-1.5 rounded-lg text-center shrink-0"
                    >
                      Apply Now
                    </Link>
                  </div>
                  {idx === 0 && feedAd && (
                    <a
                      href={feedAd.targetUrl}
                      target="_blank"
                      rel="noreferrer"
                      onClick={() => api.clickAd(feedAd.id).catch(() => {})}
                      className="block p-3.5 rounded-xl border border-[#ddd6fe] bg-[#faf8ff] hover:border-[#6b21d6] transition flex flex-col sm:flex-row sm:items-center justify-between gap-3"
                    >
                      <div>
                        <span className="text-[10.5px] font-bold text-[#6b21d6]">
                          {feedAd.sponsor}
                        </span>
                        <p className="text-[13.5px] font-extrabold text-[#161326]">
                          {feedAd.title}
                        </p>
                        <p className="text-[11.5px] text-[#6e6b80]">{feedAd.subtitle}</p>
                        {feedAd.ratingText && (
                          <p className="text-[11px] font-semibold text-[#b45309] mt-1">
                            ★ {feedAd.ratingText}
                          </p>
                        )}
                      </div>
                      <span className="px-4 py-2 rounded-xl bg-[#5b1bc4] text-white text-[12px] font-bold shrink-0 self-start sm:self-center">
                        {feedAd.ctaText}
                      </span>
                    </a>
                  )}
                </div>
              ))}
          </div>
        </div>
      </div>
    </DashboardShell>
  );
}
