'use client';

import { useState } from 'react';
import Link from 'next/link';
import { useRouter } from 'next/navigation';
import {
  Search,
  MapPin,
  ShieldCheck,
  PhoneCall,
  MessageCircle,
  FileText,
  ArrowRight,
  Globe,
  CheckCircle2,
  UserPlus,
  Sparkles,
  Truck,
  TrendingUp,
  Calculator,
  Headphones,
  Package,
  Laptop,
  Star,
  Award,
  Bell,
} from 'lucide-react';
import { Navbar } from '@/components/Navbar';
import { Footer } from '@/components/Footer';
import { useStore } from '@/lib/store';

const CATEGORIES = [
  {
    title: 'Delivery & Logistics',
    roles: 'Delivery Partner, Rider, Hub Executive',
    salary: '₹12,000 – ₹25,000/mo',
    icon: Truck,
    bg: 'bg-[#f3eeff]',
    color: 'text-[#6b21d6]',
    q: 'Delivery',
  },
  {
    title: 'Sales & Field Marketing',
    roles: 'Field Sales, BDE, Retail Associate',
    salary: '₹14,000 – ₹32,000/mo',
    icon: TrendingUp,
    bg: 'bg-[#ecfdf5]',
    color: 'text-[#047857]',
    q: 'Sales',
  },
  {
    title: 'Accounts & Finance',
    roles: 'Accountant, Tally GST, Billing Executive',
    salary: '₹18,000 – ₹40,000/mo',
    icon: Calculator,
    bg: 'bg-[#eff6ff]',
    color: 'text-[#1d4ed8]',
    q: 'Accountant',
  },
  {
    title: 'Telecalling & Support',
    roles: 'Telecaller, Customer Care, CRM',
    salary: '₹11,000 – ₹22,000/mo',
    icon: Headphones,
    bg: 'bg-[#fffbeb]',
    color: 'text-[#b45309]',
    q: 'Telecaller',
  },
  {
    title: 'Warehouse & Operations',
    roles: 'Warehouse Associate, Inventory, Picker',
    salary: '₹15,000 – ₹28,000/mo',
    icon: Package,
    bg: 'bg-[#fdf2f8]',
    color: 'text-[#be185d]',
    q: 'Warehouse',
  },
  {
    title: 'Back Office & IT',
    roles: 'Team Leader, Data Entry, Software Dev',
    salary: '₹16,000 – ₹45,000/mo',
    icon: Laptop,
    bg: 'bg-[#f0f9ff]',
    color: 'text-[#0369a1]',
    q: 'Back Office',
  },
];

const TESTIMONIALS = [
  {
    name: 'Rahul Kumar',
    role: 'Accountant · Patna',
    img: '/images/onboarding_jobs.jpg',
    quote:
      'Built my ATS resume in 5 minutes and messaged HR directly on WhatsApp. Got my interview scheduled the very next morning!',
  },
  {
    name: 'Priya Sharma',
    role: 'Back Office Team Leader · Gaya',
    img: '/images/onboarding_track.jpg',
    quote:
      'Every job on Jobscrafter is verified with zero consultancy fee. Sharing my public portfolio link impressed the recruiter.',
  },
  {
    name: 'Deepak Verma',
    role: 'Field Sales Executive · Patna',
    img: '/images/avatar_deepak.jpg',
    quote:
      'Direct Call HR and WhatsApp options saved weeks of waiting. I received instant email alerts for every update.',
  },
];

export default function HomePage() {
  const router = useRouter();
  const { user } = useStore();
  const [query, setQuery] = useState('');
  const [city, setCity] = useState('');

  const handleSearch = (e: React.FormEvent) => {
    e.preventDefault();
    router.push(`/jobs?q=${encodeURIComponent(query)}&city=${encodeURIComponent(city)}`);
  };

  const popular = ['Delivery', 'Sales', 'Accountant', 'Telecaller', 'Warehouse'];

  return (
    <div className="min-h-screen bg-[#f5f3fb] flex flex-col">
      <Navbar portal="candidate" />

      {/* 1. Candidate Hero — Exact Brand Reference Design */}
      <section className="relative overflow-hidden bg-gradient-to-br from-[#ffffff] via-[#faf8ff] to-[#f2ebff] pt-6 md:pt-10 pb-20 md:pb-24">
        {/* Sweeping Curved Purple Right & Bottom Waves (exact visual match) */}
        <svg
          viewBox="0 0 1440 520"
          preserveAspectRatio="none"
          className="absolute inset-0 w-full h-full pointer-events-none select-none"
          aria-hidden="true"
        >
          <defs>
            <linearGradient id="heroPurpleMain" x1="0" y1="0" x2="1" y2="1">
              <stop offset="0%" stopColor="#9333ea" />
              <stop offset="55%" stopColor="#6b21d6" />
              <stop offset="100%" stopColor="#5b1bc4" />
            </linearGradient>
            <linearGradient id="heroPurpleSoft" x1="0" y1="0" x2="1" y2="1">
              <stop offset="0%" stopColor="#d8b4fe" stopOpacity="0.45" />
              <stop offset="100%" stopColor="#a855f7" stopOpacity="0.28" />
            </linearGradient>
          </defs>
          {/* Soft lavender ribbon sweeping across bottom-left to right */}
          <path
            d="M 0 385 Q 340 485 720 335 T 1440 215 L 1440 520 L 0 520 Z"
            fill="url(#heroPurpleSoft)"
          />
          {/* Deep vibrant purple right arc behind portrait & 4 pills */}
          <path
            d="M 790 520 C 745 270 910 35 1220 0 L 1440 0 L 1440 520 Z"
            fill="url(#heroPurpleMain)"
          />
          {/* Subtle lower-left lavender swoosh */}
          <path
            d="M 0 435 Q 260 510 560 445 T 1180 495 L 1440 440 L 1440 520 L 0 520 Z"
            fill="#a855f7"
            fillOpacity="0.22"
          />
        </svg>

        <div className="relative z-10 max-w-6xl mx-auto px-4 sm:px-6">
          <div className="grid lg:grid-cols-12 gap-6 lg:gap-4 items-center">
            {/* Left Copy & CTAs */}
            <div className="lg:col-span-5 jc-fade-up space-y-4 text-center lg:text-left">
              <span className="inline-flex items-center px-3.5 py-1.5 rounded-full bg-[#efe8ff] text-[#5B21B6] text-[12px] font-bold">
                India&apos;s Trusted Job Platform
              </span>

              <h1 className="text-[32px] sm:text-[42px] lg:text-[44px] font-extrabold leading-[1.12] tracking-tight text-[#17132B]">
                Find the Right Job,
                <span className="block text-[#5B21B6] mt-0.5 relative inline-block">
                  Build Your Career
                  {/* Curved golden-yellow accent underline */}
                  <svg
                    viewBox="0 0 260 18"
                    className="w-48 sm:w-56 h-3.5 mt-0.5 mx-auto lg:mx-0 lg:ml-14"
                    fill="none"
                  >
                    <path
                      d="M 4 13 Q 130 2 256 12"
                      stroke="#facc15"
                      strokeWidth="5"
                      strokeLinecap="round"
                    />
                  </svg>
                </span>
              </h1>

              <p className="text-[13.5px] sm:text-[14.5px] text-[#353147] leading-relaxed max-w-md mx-auto lg:mx-0">
                Discover verified job opportunities, apply easily, connect with HR and create a
                professional resume for free.
              </p>

              <div className="flex flex-wrap items-center justify-center lg:justify-start gap-3 pt-1">
                <Link
                  href="/jobs"
                  className="jc-btn px-6 py-2.5 rounded-xl bg-[#5B21B6] hover:bg-[#4c1d95] text-white text-[13.5px] font-bold inline-flex items-center gap-2 shadow-md shadow-[#5B21B6]/25"
                >
                  <Search className="w-4 h-4" /> Find Jobs
                </Link>
                <Link
                  href={user ? '/resume-builder' : '/login?next=/resume-builder'}
                  className="px-6 py-2.5 rounded-xl bg-white hover:bg-[#faf8ff] text-[#5B21B6] border border-[#5B21B6]/50 text-[13.5px] font-bold inline-flex items-center gap-2 transition"
                >
                  <FileText className="w-4 h-4" /> Build Resume
                </Link>
              </div>

              <div className="flex justify-center lg:justify-start pt-1">
                <a
                  href="https://play.google.com/store/apps/details?id=com.jobscrafter.jobscrafter"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2.5 bg-[#12101F] hover:bg-[#1f1b33] text-white border border-[#2E1065]/25 rounded-xl px-4 py-2 transition shadow-md"
                  aria-label="Download Jobscrafter on Google Play"
                >
                  <svg viewBox="0 0 24 24" className="w-5 h-5 shrink-0" aria-hidden="true">
                    <path fill="#4285F4" d="M3.609 1.814L13.792 12 3.61 22.186a1.76 1.76 0 0 1-.61-1.335V3.149c0-.517.224-.995.609-1.335z" />
                    <path fill="#34A853" d="M17.207 8.585L13.792 12l3.415 3.415 3.854-2.192c.786-.447.786-1.584 0-2.03l-3.854-2.608z" />
                    <path fill="#FBBC05" d="M3.61 22.186L13.792 12l3.415 3.415-11.58 6.587c-.688.391-1.515.32-2.017-.184z" />
                    <path fill="#EA4335" d="M3.609 1.814c.503-.504 1.33-.575 2.018-.184l11.58 6.955L13.792 12 3.609 1.814z" />
                  </svg>
                  <span className="flex flex-col leading-none text-left">
                    <span className="text-[8.5px] uppercase tracking-wider text-white/75 font-semibold">
                      Get it on
                    </span>
                    <span className="text-[13px] font-extrabold text-white tracking-tight mt-0.5">
                      Google Play
                    </span>
                  </span>
                </a>
              </div>
            </div>

            {/* Center Cutout Portrait with Playful Purple Sparks */}
            <div className="lg:col-span-4 relative flex justify-center items-end self-end -mb-14 md:-mb-20">
              {/* 3 Playful purple spark strokes near her head */}
              <svg
                viewBox="0 0 60 60"
                className="hidden sm:block absolute top-6 left-2 lg:-left-2 w-12 h-12 text-[#5B21B6]"
                fill="none"
              >
                <path d="M12 36 L26 42" stroke="currentColor" strokeWidth="4.5" strokeLinecap="round" />
                <path d="M22 20 L34 32" stroke="currentColor" strokeWidth="4.5" strokeLinecap="round" />
                <path d="M38 10 L42 26" stroke="currentColor" strokeWidth="4.5" strokeLinecap="round" />
              </svg>
              <img
                src="/images/hero_girl.png?v=2"
                alt="Happy Indian Job Seeker on Jobscrafter"
                className="relative z-10 w-[290px] sm:w-[345px] lg:w-[390px] max-w-full h-auto object-contain drop-shadow-[0_14px_26px_rgba(46,16,101,0.16)]"
              />
            </div>

            {/* Right 4 Impactful Glassmorphic Feature Cards */}
            <div className="lg:col-span-3 space-y-2.5 mt-14 lg:mt-0 relative z-10">
              {[
                {
                  icon: ShieldCheck,
                  title: '100% Verified Jobs',
                  sub: 'KYC-checked employers • Zero fees',
                  iconBg: 'bg-gradient-to-br from-emerald-500 to-teal-600 shadow-emerald-500/35',
                  hoverBorder: 'hover:border-emerald-300',
                  tagColor: 'text-emerald-700 bg-emerald-50',
                  href: '/jobs',
                },
                {
                  icon: FileText,
                  title: 'Free ATS Resume Builder',
                  sub: 'Recruiter-ready PDF in 2 mins',
                  iconBg: 'bg-gradient-to-br from-violet-600 to-indigo-600 shadow-violet-600/35',
                  hoverBorder: 'hover:border-violet-300',
                  tagColor: 'text-violet-700 bg-violet-50',
                  href: user ? '/resume-builder' : '/login?next=/resume-builder',
                },
                {
                  icon: PhoneCall,
                  title: 'Direct HR Call & WhatsApp',
                  sub: 'Connect directly with hiring HRs',
                  iconBg: 'bg-gradient-to-br from-amber-500 to-orange-500 shadow-amber-500/35',
                  hoverBorder: 'hover:border-amber-300',
                  tagColor: 'text-amber-700 bg-amber-50',
                  href: '/jobs',
                },
                {
                  icon: Bell,
                  title: 'Instant Job Alerts',
                  sub: 'Real-time updates on new openings',
                  iconBg: 'bg-gradient-to-br from-rose-500 to-pink-600 shadow-rose-500/35',
                  hoverBorder: 'hover:border-rose-300',
                  tagColor: 'text-rose-700 bg-rose-50',
                  href: user ? '/candidate/alerts' : '/login?mode=signup',
                },
              ].map((card, idx) => {
                const Icon = card.icon;
                return (
                  <Link
                    key={card.title}
                    href={card.href}
                    className={`group jc-fade-up flex items-center gap-3 bg-white/95 backdrop-blur-md rounded-2xl px-3.5 py-2.5 shadow-[0_14px_30px_-10px_rgba(24,8,64,0.38)] border border-white/90 ${card.hoverBorder} hover:-translate-y-0.5 hover:shadow-[0_18px_36px_-10px_rgba(24,8,64,0.48)] transition-all duration-200`}
                    style={{ animationDelay: `${idx * 70}ms` }}
                  >
                    <span
                      className={`w-10 h-10 rounded-xl ${card.iconBg} text-white flex items-center justify-center shrink-0 shadow-md group-hover:scale-105 transition-transform`}
                    >
                      <Icon className="w-5 h-5" />
                    </span>
                    <div className="min-w-0 flex-1">
                      <p className="text-[12.5px] font-extrabold text-[#161326] leading-tight truncate">
                        {card.title}
                      </p>
                      <p className="text-[10.5px] font-medium text-[#5c5773] leading-snug mt-0.5 truncate">
                        {card.sub}
                      </p>
                    </div>
                    <ArrowRight className="w-3.5 h-3.5 text-[#9a94b0] group-hover:text-[#5B21B6] group-hover:translate-x-0.5 transition-all shrink-0" />
                  </Link>
                );
              })}
            </div>
          </div>
        </div>
      </section>

      {/* 2. Floating Bottom Search Bar Overlapping Hero Wave */}
      <section className="max-w-5xl w-full mx-auto px-4 sm:px-6 -mt-10 relative z-20">
        <form
          onSubmit={handleSearch}
          className="bg-white rounded-2xl border border-[#e8e3f5] shadow-[0_18px_40px_-14px_rgba(46,16,101,0.22)] p-2.5 sm:p-3 flex flex-col sm:flex-row items-stretch sm:items-center gap-2.5"
        >
          <div className="flex items-center gap-2.5 flex-1 px-3 py-2 rounded-xl border border-[#eae6f4] sm:border-0">
            <Search className="w-4 h-4 text-[#6e6b80] shrink-0" />
            <input
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              placeholder="Search job title, role or company"
              className="w-full text-[13px] text-[#17132B] placeholder:text-[#6e6b80] outline-none bg-transparent"
            />
          </div>
          <div className="hidden sm:block h-7 w-px bg-[#e8e3f5]" />
          <div className="flex items-center gap-2.5 sm:w-64 px-3 py-2 rounded-xl border border-[#eae6f4] sm:border-0">
            <MapPin className="w-4 h-4 text-[#5B21B6] shrink-0" />
            <input
              value={city}
              onChange={(e) => setCity(e.target.value)}
              placeholder="Enter location (e.g. Patna, Delhi)"
              className="w-full text-[13px] text-[#17132B] placeholder:text-[#6e6b80] outline-none bg-transparent"
            />
          </div>
          <button
            type="submit"
            className="jc-btn bg-[#5B21B6] hover:bg-[#4c1d95] text-white text-[13px] font-bold px-6 py-3 rounded-xl transition cursor-pointer shrink-0"
          >
            Search Jobs
          </button>
        </form>

        <div className="mt-3 flex flex-wrap items-center justify-center gap-1.5 text-[11.5px]">
          <span className="text-[#6e6b80] font-semibold">Popular searches:</span>
          {popular.map((tag) => (
            <Link
              key={tag}
              href={`/jobs?q=${encodeURIComponent(tag)}`}
              className="px-2.5 py-0.5 rounded-full bg-white border border-[#eae6f4] hover:border-[#5B21B6] text-[#4b4760] hover:text-[#5B21B6] font-medium transition"
            >
              {tag}
            </Link>
          ))}
        </div>
      </section>

      {/* Spacer before next section */}
      <section className="max-w-5xl w-full mx-auto px-4 sm:px-6 mt-4">
        <div className="hidden" />
      </section>

      {/* 3. Explore Career Categories (Clean Visual Grid — NO unauthenticated recommended jobs) */}
      <section className="max-w-6xl w-full mx-auto px-4 sm:px-6 py-10">
        <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-2 mb-5">
          <div>
            <span className="text-[11px] font-bold uppercase tracking-wider text-[#6b21d6]">
              Explore Opportunities
            </span>
            <h2 className="text-xl font-extrabold text-[#161326] mt-0.5">
              Popular Job Categories Hiring Now
            </h2>
          </div>
          <Link
            href="/login?mode=signup"
            className="text-[12.5px] font-bold text-[#6b21d6] hover:underline inline-flex items-center gap-1"
          >
            Sign Up for Personalized Recommendations <ArrowRight className="w-3.5 h-3.5" />
          </Link>
        </div>

        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-4">
          {CATEGORIES.map((cat) => {
            const Icon = cat.icon;
            return (
              <Link
                key={cat.title}
                href={`/jobs?q=${encodeURIComponent(cat.q)}`}
                className="bg-white rounded-2xl border border-[#eae6f4] p-4.5 hover:border-[#6b21d6] hover:shadow-md transition flex items-start gap-3.5"
              >
                <div
                  className={`w-11 h-11 rounded-xl ${cat.bg} ${cat.color} flex items-center justify-center shrink-0`}
                >
                  <Icon className="w-5 h-5" />
                </div>
                <div className="min-w-0">
                  <h3 className="text-[14px] font-bold text-[#161326]">{cat.title}</h3>
                  <p className="text-[11.5px] text-[#6e6b80] mt-0.5 truncate">{cat.roles}</p>
                  <p className="text-[12px] font-extrabold text-[#4c1d95] mt-2">{cat.salary}</p>
                </div>
              </Link>
            );
          })}
        </div>
      </section>

      {/* 4. Direct Call & WhatsApp HR Visual Showcase */}
      <section className="max-w-6xl w-full mx-auto px-4 sm:px-6 pb-10">
        <div className="bg-white rounded-2xl border border-[#eae6f4] p-6 sm:p-8 grid md:grid-cols-12 gap-7 items-center">
          <div className="md:col-span-5 relative flex justify-center">
            <div className="relative w-64 h-64 rounded-3xl overflow-hidden border-4 border-[#f3eeff] shadow-lg">
              <img
                src="/images/onboarding_jobs.jpg"
                alt="Direct HR Connect on Jobscrafter"
                className="w-full h-full object-cover"
              />
            </div>
            <div className="absolute -bottom-3 left-4 sm:left-8 bg-[#16a34a] text-white px-3.5 py-2 rounded-xl shadow-lg flex items-center gap-2 text-[11.5px] font-bold">
              <MessageCircle className="w-4 h-4" /> Direct WhatsApp to HR
            </div>
            <div className="absolute top-3 right-2 sm:right-6 bg-[#0d9488] text-white px-3 py-1.5 rounded-xl shadow-lg flex items-center gap-1.5 text-[11px] font-bold">
              <PhoneCall className="w-3.5 h-3.5" /> 1-Tap Call HR
            </div>
          </div>

          <div className="md:col-span-7 space-y-3">
            <span className="inline-flex items-center gap-1.5 text-[11px] font-bold uppercase tracking-wider text-[#6b21d6]">
              <Award className="w-3.5 h-3.5" /> Faster Interviews, Zero Middlemen
            </span>
            <h2 className="text-xl sm:text-2xl font-extrabold text-[#161326] leading-snug">
              Talk to Verified Company HR Directly via Call or WhatsApp
            </h2>
            <p className="text-[13px] text-[#4b4760] leading-relaxed">
              No more waiting weeks for replies. Once you sign in and apply, Jobscrafter lets you
              call HR directly or send a clean, pre-filled WhatsApp application with your name,
              qualification, experience, and mobile number in one tap.
            </p>
            <ul className="grid sm:grid-cols-2 gap-2 pt-1 text-[12px] text-[#161326] font-semibold">
              {[
                'Pre-filled WhatsApp HR message',
                'Smart screening for high-salary roles',
                'Real-time Email & Chat alerts',
                '100% Free for all job seekers',
              ].map((pt) => (
                <li key={pt} className="flex items-center gap-2">
                  <CheckCircle2 className="w-4 h-4 text-[#16a34a] shrink-0" />
                  <span>{pt}</span>
                </li>
              ))}
            </ul>
            <div className="pt-2">
              <Link
                href={user ? '/candidate/dashboard' : '/login?mode=signup'}
                className="inline-flex items-center gap-1.5 px-5 py-2.5 rounded-xl bg-[#6b21d6] hover:bg-[#4c1d95] text-white text-[12.5px] font-bold transition"
              >
                {user ? 'Open My Dashboard' : 'Register Free to Unlock Jobs'}{' '}
                <ArrowRight className="w-4 h-4" />
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* 5. ATS Resume Studio & Public Portfolio Banner */}
      <section className="max-w-6xl w-full mx-auto px-4 sm:px-6 pb-10">
        <div className="rounded-2xl bg-gradient-to-r from-[#5b1bc4] via-[#6b21d6] to-[#7c3aed] p-6 sm:p-8 text-white grid md:grid-cols-12 gap-6 items-center shadow-lg">
          <div className="md:col-span-8 space-y-2.5">
            <span className="inline-flex items-center gap-1.5 text-[11px] font-bold uppercase tracking-wider text-[#facc15]">
              <Sparkles className="w-3.5 h-3.5" /> Free ATS Resume Studio &amp; Public Portfolio
            </span>
            <h2 className="text-xl sm:text-2xl font-extrabold leading-snug">
              Build a Professional Resume &amp; Shareable Landing Page in Minutes
            </h2>
            <p className="text-[13px] text-white/85 max-w-xl">
              Choose from 4 unified templates synced between the Jobscrafter Android App &amp;
              Website, upload your profile photo, download A4 PDFs, and share your personal{' '}
              <strong>jobscrafter.in/u/your-name</strong> link.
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
                <img
                  src="/images/onboarding_track.jpg"
                  alt="Candidate Resume"
                  className="w-10 h-10 rounded-full object-cover border border-[#e9d5ff]"
                />
                <div>
                  <p className="text-[12px] font-extrabold leading-tight">ATS Pro Resume</p>
                  <p className="text-[10px] text-[#6b21d6] font-semibold">4 Unified Templates</p>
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

      {/* 6. How It Works — 3 Simple Steps */}
      <section className="max-w-6xl w-full mx-auto px-4 sm:px-6 pb-10">
        <div className="text-center mb-6">
          <h2 className="text-xl font-extrabold text-[#161326]">Get Hired in 3 Simple Steps</h2>
          <p className="text-[12.5px] text-[#6e6b80] mt-0.5">
            Sign up once to unlock personalized job recommendations in your dashboard
          </p>
        </div>
        <div className="grid md:grid-cols-3 gap-4">
          {[
            {
              step: '01',
              icon: UserPlus,
              title: 'Register & Complete Profile',
              desc: 'Verify with Email OTP, add your photo, and enable your public shareable portfolio.',
            },
            {
              step: '02',
              icon: FileText,
              title: 'Build ATS Resume',
              desc: 'Use our 4 unified templates across Web & Mobile App to stand out to employers.',
            },
            {
              step: '03',
              icon: CheckCircle2,
              title: 'Apply, Call or WhatsApp HR',
              desc: 'See personalized job recommendations in your dashboard and connect with HR directly.',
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

      {/* 7. Candidate Success Stories */}
      <section className="max-w-6xl w-full mx-auto px-4 sm:px-6 pb-10">
        <div className="text-center mb-6">
          <h2 className="text-xl font-extrabold text-[#161326]">Trusted by Job Seekers</h2>
          <p className="text-[12.5px] text-[#6e6b80] mt-0.5">
            Real candidates hired faster through Jobscrafter
          </p>
        </div>
        <div className="grid md:grid-cols-3 gap-4">
          {TESTIMONIALS.map((t) => (
            <div
              key={t.name}
              className="bg-white rounded-2xl border border-[#eae6f4] p-5 flex flex-col justify-between gap-3"
            >
              <div className="flex gap-0.5 text-[#f59e0b]">
                {[1, 2, 3, 4, 5].map((n) => (
                  <Star key={n} className="w-3.5 h-3.5 fill-current" />
                ))}
              </div>
              <p className="text-[12.5px] text-[#4b4760] leading-relaxed">&ldquo;{t.quote}&rdquo;</p>
              <div className="flex items-center gap-3 pt-2 border-t border-[#f3eeff]">
                <img
                  src={t.img}
                  alt={t.name}
                  className="w-10 h-10 rounded-full object-cover border border-[#eae6f4]"
                />
                <div>
                  <p className="text-[13px] font-bold text-[#161326]">{t.name}</p>
                  <p className="text-[11px] text-[#6e6b80]">{t.role}</p>
                </div>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* 8. Download Mobile App (Google Play Store Banner) */}
      <section className="max-w-6xl w-full mx-auto px-4 sm:px-6 pb-8">
        <div className="rounded-2xl bg-gradient-to-r from-[#2E1065] via-[#4C1D95] to-[#6D28D9] p-6 sm:p-8 text-white flex flex-col md:flex-row items-center justify-between gap-6 shadow-[0_18px_38px_-14px_rgba(46,16,101,0.38)]">
          <div className="space-y-2 text-center md:text-left">
            <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-white/15 text-[#facc15] text-[11px] font-bold uppercase tracking-wider">
              Jobscrafter Android App
            </span>
            <h3 className="text-xl sm:text-2xl font-extrabold tracking-tight">
              Apply to Verified Jobs Faster on Your Phone
            </h3>
            <p className="text-white/80 text-[13px] max-w-xl leading-relaxed">
              Get instant job alerts, one-tap HR call &amp; WhatsApp connect, and our free ATS
              resume builder right from the Jobscrafter mobile app.
            </p>
          </div>
          <a
            href="https://play.google.com/store/apps/details?id=com.jobscrafter.jobscrafter"
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-3 bg-black hover:bg-[#111827] border-2 border-white/25 hover:border-[#facc15] rounded-2xl px-5 py-3 transition shadow-xl shrink-0"
            aria-label="Download Jobscrafter App on Google Play"
          >
            <svg viewBox="0 0 24 24" className="w-8 h-8 shrink-0" aria-hidden="true">
              <path fill="#4285F4" d="M3.609 1.814L13.792 12 3.61 22.186a1.76 1.76 0 0 1-.61-1.335V3.149c0-.517.224-.995.609-1.335z" />
              <path fill="#34A853" d="M17.207 8.585L13.792 12l3.415 3.415 3.854-2.192c.786-.447.786-1.584 0-2.03l-3.854-2.608z" />
              <path fill="#FBBC05" d="M3.61 22.186L13.792 12l3.415 3.415-11.58 6.587c-.688.391-1.515.32-2.017-.184z" />
              <path fill="#EA4335" d="M3.609 1.814c.503-.504 1.33-.575 2.018-.184l11.58 6.955L13.792 12 3.609 1.814z" />
            </svg>
            <span className="flex flex-col leading-none text-left">
              <span className="text-[10px] uppercase tracking-wider text-white/80 font-semibold">
                Get it on
              </span>
              <span className="text-[18px] font-extrabold text-white tracking-tight mt-0.5">
                Google Play
              </span>
            </span>
          </a>
        </div>
      </section>

      {/* 9. Employer CTA */}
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
              Post jobs, add screening questions, auto-shortlist resumes, and launch your public
              company page.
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
