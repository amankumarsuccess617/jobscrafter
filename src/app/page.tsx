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

      {/* 1. Candidate Hero */}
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

        <div className="relative max-w-6xl mx-auto px-4 sm:px-6 py-11 md:py-16">
          <div className="max-w-xl text-white">
            <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-white/15 text-[11px] font-bold tracking-wide text-[#facc15] mb-3">
              <ShieldCheck className="w-3.5 h-3.5" /> 100% Verified Jobs · Zero Consultancy Fees
            </span>
            <h1 className="text-3xl sm:text-[42px] font-extrabold leading-[1.14] tracking-tight">
              Find the <span className="text-[#facc15]">Right Job</span>
              <br />
              Near You
            </h1>
            <p className="mt-2.5 text-white/90 text-[13.5px] sm:text-[14.5px] leading-relaxed max-w-md">
              Connect directly with verified company HR via Call or WhatsApp, build a free ATS
              resume, and land your dream job faster.
            </p>

            {/* Compact Search Bar */}
            <form
              onSubmit={handleSearch}
              className="mt-5 bg-white p-1.5 rounded-xl shadow-xl flex flex-col sm:flex-row items-stretch sm:items-center gap-1.5 max-w-lg"
            >
              <div className="flex items-center gap-2 flex-1 px-2.5">
                <Search className="w-4 h-4 text-[#6e6b80] shrink-0" />
                <input
                  value={query}
                  onChange={(e) => setQuery(e.target.value)}
                  placeholder="Job title, skills, company..."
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

      {/* 2. 4-Feature Trust Strip */}
      <section className="max-w-5xl w-full mx-auto px-4 sm:px-6 -mt-6 relative z-10">
        <div className="bg-white rounded-2xl border border-[#eae6f4] shadow-md py-3.5 px-3 grid grid-cols-2 sm:grid-cols-4 divide-y sm:divide-y-0 sm:divide-x divide-[#f1edf9]">
          {[
            { icon: ShieldCheck, title: 'Verified Jobs', sub: '100% genuine HR', href: '/jobs' },
            {
              icon: PhoneCall,
              title: 'Direct HR Call',
              sub: 'Call or WhatsApp HR',
              href: '/login?mode=signup',
            },
            {
              icon: FileText,
              title: 'ATS Resume',
              sub: '4 Pro templates',
              href: user ? '/resume-builder' : '/login?next=/resume-builder',
            },
            {
              icon: Globe,
              title: 'Public Portfolio',
              sub: 'Shareable profile',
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

      {/* 8. Employer CTA */}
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
