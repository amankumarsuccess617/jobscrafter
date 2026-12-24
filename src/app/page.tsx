'use client';

import { useState } from 'react';
import Link from 'next/link';
import { useRouter } from 'next/navigation';
import {
  Search,
  MapPin,
  ShieldCheck,
  Zap,
  Bell,
  FileText,
  Briefcase,
  ArrowRight,
  Globe,
  CheckCircle2,
  UserPlus,
  Sparkles,
} from 'lucide-react';
import { Navbar } from '@/components/Navbar';
import { Footer } from '@/components/Footer';
import { useStore } from '@/lib/store';

export default function HomePage() {
  const router = useRouter();
  const { user, jobs } = useStore();
  const [query, setQuery] = useState('');
  const [city, setCity] = useState('');

  const handleSearch = (e: React.FormEvent) => {
    e.preventDefault();
    router.push(`/jobs?q=${encodeURIComponent(query)}&city=${encodeURIComponent(city)}`);
  };

  const popular = ['Delivery', 'Sales', 'Telecaller', 'Warehouse', 'Retail'];

  return (
    <div className="min-h-screen bg-[#f5f3fb] flex flex-col">
      <Navbar portal="candidate" />

      {/* 1. Candidate Hero — Matched with Mobile App Royal Purple & Yellow Brand */}
      <section className="relative overflow-hidden bg-[#4b1fa8]">
        <div className="hidden md:block absolute inset-y-0 right-0 w-[55%]">
          <img
            src="/images/hero_candidate.jpg"
            alt="Indian Job Seeker on Jobscrafter"
            className="w-full h-full object-cover object-top"
          />
          <div className="absolute inset-0 bg-gradient-to-r from-[#5822c9] via-[#5822c9]/20 to-transparent" />
        </div>

        <div
          className="hidden md:block absolute inset-y-0 left-0 w-[63%] bg-gradient-to-br from-[#3f1696] via-[#5c23cf] to-[#7c3aed]"
          style={{ clipPath: 'polygon(0 0, 100% 0, 84% 100%, 0% 100%)' }}
        />

        <div
          className="hidden md:block absolute inset-y-0 left-[49%] w-24 bg-[#a78bfa]/30 blur-[1px]"
          style={{ clipPath: 'polygon(65% 0, 100% 0, 35% 100%, 0 100%)' }}
        />

        <div className="relative max-w-6xl mx-auto px-4 sm:px-6 py-10 md:py-14">
          <div className="max-w-xl text-white">
            <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-white/15 text-[11px] font-bold tracking-wide text-[#facc15] mb-3">
              <ShieldCheck className="w-3.5 h-3.5" /> 100% Verified Jobs · Direct Recruiter Connect
            </span>
            <h1 className="text-3xl sm:text-[40px] font-extrabold leading-[1.14] tracking-tight">
              Find the <span className="text-[#facc15]">Right Job</span>
              <br />
              Near You
            </h1>
            <p className="mt-2.5 text-white/90 text-[13.5px] sm:text-[14.5px] leading-relaxed max-w-md">
              Discover verified jobs, build an ATS-ready resume in minutes, and track every
              application live.
            </p>

            {/* Compact White Pill Search Bar */}
            <form
              onSubmit={handleSearch}
              className="mt-5 bg-white p-1.5 rounded-xl shadow-xl flex flex-col sm:flex-row items-stretch sm:items-center gap-1.5 max-w-lg"
            >
              <div className="flex items-center gap-2 flex-1 px-2.5">
                <Search className="w-4 h-4 text-[#6e6b80] shrink-0" />
                <input
                  value={query}
                  onChange={(e) => setQuery(e.target.value)}
                  placeholder="Job title, company, skills..."
                  className="w-full py-2 text-[12.5px] text-[#161326] outline-none"
                />
              </div>
              <div className="hidden sm:block h-6 w-px bg-[#e6e1f2]" />
              <div className="flex items-center gap-1.5 sm:w-36 px-2.5">
                <MapPin className="w-4 h-4 text-[#6b21d6] shrink-0" />
                <input
                  value={city}
                  onChange={(e) => setCity(e.target.value)}
                  placeholder="Your City"
                  className="w-full py-2 text-[12.5px] text-[#161326] outline-none"
                />
              </div>
              <button
                type="submit"
                className="bg-[#6b21d6] hover:bg-[#4c1d95] text-white text-[12.5px] font-semibold px-4 py-2 rounded-lg transition cursor-pointer shrink-0"
              >
                Search Jobs
              </button>
            </form>

            {/* Popular Tags */}
            <div className="mt-3.5 flex flex-wrap items-center gap-1.5 text-[11.5px]">
              <span className="text-white/85 font-semibold">Popular:</span>
              {popular.map((tag) => (
                <Link
                  key={tag}
                  href={`/jobs?q=${encodeURIComponent(tag)}`}
                  className="px-2.5 py-0.5 rounded-full bg-white/15 hover:bg-white/25 text-white font-medium transition"
                >
                  {tag}
                </Link>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* 2. Compact 4-Feature Strip (Same Flow as Mobile App) */}
      <section className="max-w-5xl w-full mx-auto px-4 sm:px-6 -mt-6 relative z-10">
        <div className="bg-white rounded-2xl border border-[#eae6f4] shadow-md py-3.5 px-3 grid grid-cols-2 sm:grid-cols-4 divide-y sm:divide-y-0 sm:divide-x divide-[#f1edf9]">
          {[
            { icon: ShieldCheck, title: 'Verified Jobs', sub: 'Zero fake listings', href: '/jobs' },
            { icon: Zap, title: 'One-Click Apply', sub: 'Direct to HR', href: '/jobs' },
            {
              icon: FileText,
              title: 'ATS Resume',
              sub: '4 Pro templates',
              href: user ? '/resume-builder' : '/login?next=/resume-builder',
            },
            {
              icon: Globe,
              title: 'Public Portfolio',
              sub: 'Shareable link',
              href: user ? '/candidate/portfolio' : '/login?next=/candidate/portfolio',
            },
          ].map((f) => {
            const Icon = f.icon;
            return (
              <Link
                key={f.title}
                href={f.href}
                className="flex flex-col items-center justify-center gap-0.5 py-2 px-3 hover:bg-[#faf8ff] rounded-xl transition text-center"
              >
                <Icon className="w-5 h-5 text-[#6b21d6] mb-1" strokeWidth={2} />
                <span className="text-[12.5px] font-bold text-[#161326]">{f.title}</span>
                <span className="text-[11px] text-[#6e6b80]">{f.sub}</span>
              </Link>
            );
          })}
        </div>
      </section>

      {/* 3. Recommended Live Jobs (Matching Mobile App Card Design) */}
      <section className="max-w-6xl w-full mx-auto px-4 sm:px-6 py-9">
        <div className="flex items-center justify-between mb-4">
          <div>
            <h2 className="text-lg font-extrabold text-[#161326]">Recommended Jobs</h2>
            <p className="text-[12px] text-[#6e6b80]">
              Verified openings hiring right now — sign in to apply with one click
            </p>
          </div>
          <Link
            href="/jobs"
            className="text-[12px] font-bold text-[#6b21d6] hover:underline flex items-center gap-1"
          >
            View All <ArrowRight className="w-3.5 h-3.5" />
          </Link>
        </div>

        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-3.5">
          {jobs
            .filter((j) => j.status === 'Active')
            .slice(0, 6)
            .map((job) => (
              <Link
                key={job.id}
                href={`/jobs/${job.id}`}
                className="bg-white rounded-xl border border-[#eae6f4] p-4 hover:border-[#6b21d6] hover:shadow-md transition flex flex-col justify-between"
              >
                <div className="flex items-start gap-3">
                  <div
                    className="w-10 h-10 rounded-xl flex items-center justify-center text-white font-extrabold text-xs shrink-0"
                    style={{ backgroundColor: job.logoBg }}
                  >
                    {job.logoText}
                  </div>
                  <div className="min-w-0">
                    <h3 className="text-[13.5px] font-bold text-[#161326] truncate">{job.title}</h3>
                    <p className="text-[11.5px] text-[#6e6b80]">{job.company}</p>
                  </div>
                </div>

                <div className="mt-3 pt-2.5 border-t border-[#f3eeff] space-y-1.5">
                  <p className="text-[12.5px] font-extrabold text-[#4c1d95]">{job.salary}</p>
                  <div className="flex items-center justify-between text-[11px] text-[#6e6b80]">
                    <span className="flex items-center gap-1">
                      <MapPin className="w-3 h-3" /> {job.city}
                    </span>
                    <span className="flex items-center gap-1">
                      <Briefcase className="w-3 h-3" /> {job.jobType}
                    </span>
                    <span className="px-2 py-0.5 rounded-full bg-[#dcfce7] text-[#16a34a] font-bold text-[10px]">
                      Hiring Now
                    </span>
                  </div>
                </div>
              </Link>
            ))}
        </div>
      </section>

      {/* 4. Build Your Resume Banner (Same Visual Identity as Mobile App Home) */}
      <section className="max-w-6xl w-full mx-auto px-4 sm:px-6 pb-9">
        <div className="rounded-2xl bg-gradient-to-r from-[#5b1bc4] via-[#6b21d6] to-[#7c3aed] p-6 sm:p-8 text-white grid md:grid-cols-12 gap-6 items-center shadow-lg">
          <div className="md:col-span-8 space-y-2.5">
            <span className="inline-flex items-center gap-1.5 text-[11px] font-bold uppercase tracking-wider text-[#facc15]">
              <Sparkles className="w-3.5 h-3.5" /> Free ATS Resume Studio &amp; Public Portfolio
            </span>
            <h2 className="text-xl sm:text-2xl font-extrabold leading-snug">
              Build a Professional Resume &amp; Shareable Profile in Minutes
            </h2>
            <p className="text-[13px] text-white/85 max-w-xl">
              Choose from 4 unified templates synced between the Jobscrafter Mobile App &amp;
              Website, upload your photo, download crisp A4 PDFs, and share your public portfolio
              link with recruiters.
            </p>
            <div className="pt-2 flex flex-wrap gap-2.5">
              <Link
                href={user ? '/resume-builder' : '/login?next=/resume-builder'}
                className="bg-[#facc15] hover:bg-[#eab308] text-[#161326] font-bold text-[12.5px] px-5 py-2.5 rounded-xl inline-flex items-center gap-1.5 transition"
              >
                Build Your Resume <ArrowRight className="w-4 h-4" />
              </Link>
              <Link
                href="/login?mode=signup"
                className="bg-white/15 hover:bg-white/25 text-white font-semibold text-[12.5px] px-4 py-2.5 rounded-xl transition"
              >
                Create Free Account
              </Link>
            </div>
          </div>

          <div className="md:col-span-4 flex justify-center">
            <div className="bg-white text-[#161326] rounded-xl p-4 w-56 shadow-xl">
              <div className="flex items-center gap-2.5 pb-2.5 border-b border-[#eae6f4]">
                <div className="w-9 h-9 rounded-full bg-[#f3eeff] text-[#5b1bc4] font-extrabold text-xs flex items-center justify-center">
                  JC
                </div>
                <div>
                  <p className="text-[12px] font-extrabold leading-tight">Your ATS Resume</p>
                  <p className="text-[10px] text-[#6b21d6] font-semibold">4 Pro Templates</p>
                </div>
              </div>
              <div className="mt-2.5 space-y-1.5">
                <div className="h-2 rounded bg-[#e9d5ff] w-3/4" />
                <div className="h-2 rounded bg-[#f1edf9] w-full" />
                <div className="h-2 rounded bg-[#f1edf9] w-5/6" />
                <div className="pt-1.5 flex gap-1">
                  <span className="px-2 py-0.5 rounded bg-[#f3eeff] text-[#5b1bc4] text-[9.5px] font-bold">
                    PDF Ready
                  </span>
                  <span className="px-2 py-0.5 rounded bg-[#dcfce7] text-[#15803d] text-[9.5px] font-bold">
                    ATS 95%
                  </span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 5. How It Works — 3 Clean Steps */}
      <section className="max-w-6xl w-full mx-auto px-4 sm:px-6 pb-10">
        <div className="text-center mb-6">
          <h2 className="text-lg font-extrabold text-[#161326]">Get Hired in 3 Simple Steps</h2>
          <p className="text-[12px] text-[#6e6b80] mt-0.5">
            Fast, transparent, and 100% free for job seekers
          </p>
        </div>
        <div className="grid md:grid-cols-3 gap-4">
          {[
            {
              step: '01',
              icon: UserPlus,
              title: 'Create Your Free Account',
              desc: 'Register with Email OTP, upload your profile photo, and enable your shareable public profile.',
            },
            {
              step: '02',
              icon: FileText,
              title: 'Build Your ATS Resume',
              desc: 'Pick from 4 clean templates synced across our Android App and Website.',
            },
            {
              step: '03',
              icon: CheckCircle2,
              title: 'Apply & Get Shortlisted',
              desc: 'Apply with one click and get instant email & live chat updates from verified recruiters.',
            },
          ].map((item) => {
            const Icon = item.icon;
            return (
              <div
                key={item.step}
                className="bg-white rounded-2xl border border-[#eae6f4] p-5 space-y-2"
              >
                <div className="flex items-center justify-between">
                  <div className="w-9 h-9 rounded-xl bg-[#f3eeff] text-[#6b21d6] flex items-center justify-center">
                    <Icon className="w-4.5 h-4.5" />
                  </div>
                  <span className="text-[12px] font-black text-[#d8ccf4]">{item.step}</span>
                </div>
                <h3 className="text-[14px] font-bold text-[#161326]">{item.title}</h3>
                <p className="text-[12px] text-[#6e6b80] leading-relaxed">{item.desc}</p>
              </div>
            );
          })}
        </div>
      </section>

      {/* 6. Employer CTA */}
      <section className="max-w-6xl w-full mx-auto px-4 sm:px-6 pb-10">
        <div className="rounded-2xl bg-white border border-[#eae6f4] p-6 flex flex-col md:flex-row items-center justify-between gap-4">
          <div>
            <span className="text-[11px] font-bold uppercase tracking-wider text-[#6b21d6]">
              For Companies &amp; Recruiters
            </span>
            <h3 className="text-base sm:text-lg font-extrabold text-[#161326] mt-0.5">
              Looking to Hire Verified Talent Faster?
            </h3>
            <p className="text-[#6e6b80] text-[12.5px] mt-0.5">
              Post jobs, auto-shortlist resumes with ATS, and launch your public company landing
              page.
            </p>
          </div>
          <Link
            href="/employer"
            className="bg-[#6b21d6] hover:bg-[#4c1d95] text-white font-bold text-[12.5px] px-5 py-2.5 rounded-xl transition shrink-0"
          >
            Go to Employer Portal →
          </Link>
        </div>
      </section>

      <div className="mt-auto">
        <Footer portal="candidate" />
      </div>
    </div>
  );
}
