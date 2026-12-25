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
