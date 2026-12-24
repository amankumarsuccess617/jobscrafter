'use client';

import Link from 'next/link';
import {
  Users,
  ShieldCheck,
  TrendingUp,
  ArrowRight,
  CheckCircle2,
  Globe,
  Sparkles,
} from 'lucide-react';
import { Navbar } from '@/components/Navbar';
import { Footer } from '@/components/Footer';
import { useStore } from '@/lib/store';

export default function EmployerHomePage() {
  const { user } = useStore();
  const isEmployer = user?.role === 'EMPLOYER';

  return (
    <div className="min-h-screen bg-[#f5f3fb] flex flex-col">
      <Navbar portal="employer" />

      {/* 1. Employer Hero */}
      <section className="relative overflow-hidden bg-[#3f1696]">
        <div className="hidden md:block absolute inset-y-0 right-0 w-[55%]">
          <img
            src="/images/hero_employer.jpg"
            alt="Employer Hiring Manager"
            className="w-full h-full object-cover object-top"
          />
          <div className="absolute inset-0 bg-gradient-to-r from-[#4c1d95] via-[#4c1d95]/20 to-transparent" />
        </div>

        <div
          className="hidden md:block absolute inset-y-0 left-0 w-[63%] bg-gradient-to-br from-[#34117e] via-[#4f1db8] to-[#7c3aed]"
          style={{ clipPath: 'polygon(0 0, 100% 0, 84% 100%, 0% 100%)' }}
        />

        <div
          className="hidden md:block absolute inset-y-0 left-[49%] w-24 bg-[#a78bfa]/30"
          style={{ clipPath: 'polygon(65% 0, 100% 0, 35% 100%, 0 100%)' }}
        />

        <div className="relative max-w-6xl mx-auto px-4 sm:px-6 py-10 md:py-14">
          <div className="max-w-xl text-white">
            <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-white/15 text-[11px] font-bold text-[#facc15] mb-3">
              <Sparkles className="w-3.5 h-3.5" /> Built-in ATS Shortlisting &amp; Public Company Page
            </span>
            <h1 className="text-3xl sm:text-[40px] font-extrabold leading-[1.14] tracking-tight">
              Hire the <span className="text-[#facc15]">Right Talent</span>
              <br />
              Faster with Jobscrafter
            </h1>
            <p className="mt-2.5 text-white/90 text-[13.5px] sm:text-[14.5px] leading-relaxed max-w-md">
              Post verified jobs, rank applicants automatically with ATS matching, and share your
              branded company landing page.
            </p>

            <div className="mt-5 flex flex-wrap gap-2.5">
              <Link
                href={isEmployer ? '/employer/post-job' : '/login?role=employer&mode=signup'}
                className="bg-[#facc15] text-[#161326] hover:bg-[#eab308] font-bold text-[12.5px] px-5 py-2.5 rounded-xl flex items-center gap-1.5 shadow transition"
              >
                Post a Job Now <ArrowRight className="w-4 h-4" />
              </Link>
              <Link
                href={isEmployer ? '/employer/dashboard' : '/login?role=employer'}
                className="border border-white/75 hover:bg-white/15 text-white font-semibold text-[12.5px] px-5 py-2.5 rounded-xl transition"
              >
                {isEmployer ? 'Open Employer Dashboard' : 'Employer Login'}
              </Link>
            </div>

            <div className="mt-7 grid grid-cols-3 gap-4 max-w-md pt-4 border-t border-white/20">
              {[
                { icon: Users, top: '10,000+', sub: 'Active Job Seekers' },
                { icon: ShieldCheck, top: 'Verified', sub: 'Profiles & Resumes' },
                { icon: TrendingUp, top: '3x Faster', sub: 'ATS Shortlisting' },
              ].map((s) => {
                const Icon = s.icon;
                return (
                  <div key={s.sub} className="flex items-center gap-2">
                    <Icon className="w-5 h-5 text-[#facc15] shrink-0" />
                    <div>
                      <p className="text-[13px] font-extrabold leading-tight">{s.top}</p>
                      <p className="text-[10.5px] text-white/80">{s.sub}</p>
                    </div>
                  </div>
                );
              })}
            </div>
          </div>
        </div>
      </section>

      {/* Why Hire Section */}
      <section className="max-w-6xl w-full mx-auto px-4 sm:px-6 py-10">
        <div className="grid md:grid-cols-3 gap-4">
          {[
            {
              icon: CheckCircle2,
              title: 'Post Jobs in 2 Minutes',
              desc: 'Publish openings instantly and reach verified local candidates across the Website & Android App.',
            },
            {
              icon: Sparkles,
              title: 'Smart ATS Auto-Shortlisting',
              desc: 'Score resumes automatically, schedule interviews, and send instant email + live chat alerts.',
            },
            {
              icon: Globe,
              title: 'Public Company Landing Page',
              desc: 'Get your own shareable jobscrafter.in/c/your-company page with Enable/Disable privacy control.',
            },
          ].map((item) => {
            const Icon = item.icon;
            return (
              <div
                key={item.title}
                className="bg-white rounded-2xl border border-[#eae6f4] p-5 space-y-2 shadow-xs"
              >
                <Icon className="w-5.5 h-5.5 text-[#6b21d6]" />
                <h3 className="text-[14px] font-bold text-[#161326]">{item.title}</h3>
                <p className="text-[12px] text-[#6e6b80] leading-relaxed">{item.desc}</p>
              </div>
            );
          })}
        </div>

        <div className="mt-7 flex flex-wrap justify-center gap-3">
          <Link
            href={isEmployer ? '/employer/dashboard' : '/login?role=employer&mode=signup'}
            className="bg-[#6b21d6] hover:bg-[#4c1d95] text-white font-semibold text-[12.5px] px-6 py-2.5 rounded-xl transition"
          >
            {isEmployer ? 'Open Employer Dashboard' : 'Get Started Free'}
          </Link>
          <Link
            href="/employer/pricing"
            className="border border-[#6b21d6] text-[#6b21d6] hover:bg-[#f3eeff] font-semibold text-[12.5px] px-6 py-2.5 rounded-xl transition"
          >
            View Hiring Plans
          </Link>
        </div>
      </section>

      <div className="mt-auto">
        <Footer portal="employer" />
      </div>
    </div>
  );
}
