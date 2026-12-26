'use client';

import Link from 'next/link';
import { Mail, MapPin, ShieldCheck, Globe } from 'lucide-react';
import { useStore } from '@/lib/store';

export function Footer({ portal = 'candidate' }: { portal?: 'candidate' | 'employer' }) {
  const { user } = useStore();

  return (
    <footer className="bg-[#1b0c3b] text-white border-t border-white/10">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 py-10 grid sm:grid-cols-2 lg:grid-cols-4 gap-8 text-[12.5px]">
        {/* Brand */}
        <div className="space-y-3">
          <Link href={portal === 'employer' ? '/employer' : '/'} className="inline-block bg-white px-3 py-1.5 rounded-xl">
            <img src="/images/logo.png" alt="Jobscrafter" className="h-5.5 w-auto object-contain" />
          </Link>
          <p className="text-white/70 leading-relaxed text-[12px]">
            India&apos;s verified hiring &amp; career platform connecting skilled job seekers with
            trusted employers across Bihar &amp; India.
          </p>
          <div className="inline-flex items-center gap-1.5 text-[11px] font-semibold text-[#facc15]">
            <ShieldCheck className="w-3.5 h-3.5" /> 100% Verified Jobs · Zero Fees
          </div>
          <div className="pt-1">
            <a
              href="https://play.google.com/store/apps/details?id=com.jobscrafter.jobscrafter"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2.5 bg-black hover:bg-[#111827] border border-white/25 hover:border-[#facc15] rounded-xl px-3.5 py-2 transition shadow-md"
              aria-label="Get Jobscrafter on Google Play"
            >
              <svg viewBox="0 0 24 24" className="w-6 h-6 shrink-0" aria-hidden="true">
                <path fill="#4285F4" d="M3.609 1.814L13.792 12 3.61 22.186a1.76 1.76 0 0 1-.61-1.335V3.149c0-.517.224-.995.609-1.335z" />
                <path fill="#34A853" d="M17.207 8.585L13.792 12l3.415 3.415 3.854-2.192c.786-.447.786-1.584 0-2.03l-3.854-2.608z" />
                <path fill="#FBBC05" d="M3.61 22.186L13.792 12l3.415 3.415-11.58 6.587c-.688.391-1.515.32-2.017-.184z" />
                <path fill="#EA4335" d="M3.609 1.814c.503-.504 1.33-.575 2.018-.184l11.58 6.955L13.792 12 3.609 1.814z" />
              </svg>
              <span className="flex flex-col leading-none text-left">
                <span className="text-[9px] uppercase tracking-wider text-white/80 font-semibold">
                  Get it on
                </span>
                <span className="text-[14px] font-extrabold text-white tracking-tight mt-0.5">
                  Google Play
                </span>
              </span>
            </a>
          </div>
        </div>

        {/* For Candidates */}
        <div>
          <h4 className="text-[12px] font-extrabold uppercase tracking-wider text-white/95 mb-3">
            For Job Seekers
          </h4>
          <ul className="space-y-2 text-white/70">
            <li>
              <Link href="/jobs" className="hover:text-[#facc15] transition">
                Browse Verified Jobs
              </Link>
            </li>
            <li>
              <Link
                href={user ? '/resume-builder' : '/login?next=/resume-builder'}
                className="hover:text-[#facc15] transition"
              >
                Free ATS Resume Builder
              </Link>
            </li>
            <li>
              <Link
                href={user ? '/candidate/portfolio' : '/login?next=/candidate/portfolio'}
                className="hover:text-[#facc15] transition"
              >
                Public Shareable Portfolio
              </Link>
            </li>
            <li>
              <Link href="/blog" className="hover:text-[#facc15] transition">
                Career Blog &amp; Guides
              </Link>
            </li>
            <li>
              <Link href="/login?mode=signup" className="hover:text-[#facc15] transition">
                Candidate Sign Up
              </Link>
            </li>
          </ul>
        </div>

        {/* For Employers */}
        <div>
          <h4 className="text-[12px] font-extrabold uppercase tracking-wider text-white/95 mb-3">
            For Employers
          </h4>
          <ul className="space-y-2 text-white/70">
            <li>
              <Link href="/employer" className="hover:text-[#facc15] transition">
                Employer Home
              </Link>
            </li>
            <li>
              <Link
                href={user?.role === 'EMPLOYER' ? '/employer/post-job' : '/login?role=employer&mode=signup'}
                className="hover:text-[#facc15] transition"
              >
                Post a Job
              </Link>
            </li>
            <li>
              <Link href="/employer/pricing" className="hover:text-[#facc15] transition">
                Hiring Plans &amp; Pricing
              </Link>
            </li>
            <li>
              <Link href="/login?role=employer" className="hover:text-[#facc15] transition">
                Employer Login
              </Link>
            </li>
          </ul>
        </div>

        {/* Contact */}
        <div>
          <h4 className="text-[12px] font-extrabold uppercase tracking-wider text-white/95 mb-3">
            Contact &amp; Support
          </h4>
          <ul className="space-y-2.5 text-white/70 text-[12px]">
            <li className="flex items-center gap-2">
              <Mail className="w-3.5 h-3.5 text-[#facc15] shrink-0" />
              <span>support@jobscrafter.in</span>
            </li>
            <li className="flex items-center gap-2">
              <Globe className="w-3.5 h-3.5 text-[#facc15] shrink-0" />
              <span>https://jobscrafter.in</span>
            </li>
            <li className="flex items-center gap-2">
              <MapPin className="w-3.5 h-3.5 text-[#facc15] shrink-0" />
              <span>Patna, Bihar, India</span>
            </li>
          </ul>
        </div>
      </div>

      <div className="border-t border-white/10">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 py-4 flex flex-col md:flex-row items-center justify-between gap-2 text-[11.5px] text-white/65">
          <div className="flex flex-wrap items-center justify-center gap-2">
            <p>© {new Date().getFullYear()} Jobscrafter. All rights reserved.</p>
            <span className="text-white/35">•</span>
            <span className="px-2.5 py-0.5 rounded-full bg-white/10 text-[#facc15] text-[11px] font-semibold">
              Product of Dleaftech
            </span>
          </div>
          <div className="flex flex-wrap items-center justify-center gap-x-4 gap-y-1.5">
            <Link href="/blog" className="hover:text-[#facc15] transition">
              Blog
            </Link>
            <Link href="/sitemap.xml" className="hover:text-[#facc15] transition">
              Sitemap
            </Link>
            <Link href="/privacy-policy" className="hover:text-[#facc15] transition">
              Privacy Policy
            </Link>
            <Link href="/refund-policy" className="hover:text-[#facc15] transition">
              Refund Policy
            </Link>
            <Link href="/account-deletion" className="hover:text-[#facc15] transition">
              Account Deletion Policy
            </Link>
            <Link href="/data-protection" className="hover:text-[#facc15] transition">
              Data Protection Policy
            </Link>
          </div>
        </div>
      </div>
    </footer>
  );
}
