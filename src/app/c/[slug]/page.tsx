'use client';

import { useEffect, useState } from 'react';
import Link from 'next/link';
import { useParams } from 'next/navigation';
import {
  MapPin,
  Globe,
  Building2,
  Users,
  CheckCircle2,
  Briefcase,
  Wallet,
  Share2,
  Check,
  Lock,
  Star,
} from 'lucide-react';
import { Navbar } from '@/components/Navbar';
import { Footer } from '@/components/Footer';
import { api } from '@/lib/api';

interface PublicJob {
  id: string;
  title: string;
  salary: string;
  location: string;
  jobType: string;
  experience: string;
}

interface PublicCompany {
  id: string;
  name: string;
  companyName?: string;
  companySlug?: string;
  companySize?: string;
  companyIndustry?: string;
  companyWebsite?: string;
  companyAbout?: string;
  avatarUrl?: string;
  location?: string;
  isVerified?: boolean;
  avgRating?: number;
  reviewCount?: number;
  companyReviews?: Array<{
    id: string;
    rating: number;
    review?: string;
    candidate?: { name: string; roleTitle?: string };
  }>;
  postedJobs?: PublicJob[];
}

export default function PublicCompanyLandingPage() {
  const { slug } = useParams<{ slug: string }>();
  const [company, setCompany] = useState<PublicCompany | null>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');
  const [copied, setCopied] = useState(false);

  useEffect(() => {
    if (!slug) return;
    api
      .getPublicCompany(slug)
      .then((res) => setCompany(res as unknown as PublicCompany))
      .catch((err) => setError(err instanceof Error ? err.message : 'Company page is private'))
      .finally(() => setLoading(false));
  }, [slug]);

  const sharePage = () => {
    navigator.clipboard.writeText(window.location.href);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  if (loading) {
    return (
      <div className="min-h-screen bg-[#f7f5fc]">
        <Navbar />
        <div className="max-w-4xl mx-auto py-20 text-center text-[13px] text-[#6e6b80]">
          Loading company profile...
        </div>
      </div>
    );
  }

  if (error || !company) {
    return (
      <div className="min-h-screen bg-[#f7f5fc]">
        <Navbar />
        <div className="max-w-md mx-auto mt-20 bg-white rounded-2xl border border-[#eae6f4] p-7 text-center">
          <Lock className="w-10 h-10 text-[#6b21d6] mx-auto mb-3" />
          <h1 className="text-base font-extrabold text-[#161326]">Company Profile Unavailable</h1>
          <p className="text-[12.5px] text-[#6e6b80] mt-1.5">
            This company landing page is currently disabled or does not exist.
          </p>
          <Link
            href="/jobs"
            className="inline-block mt-4 px-4 py-2 rounded-xl bg-[#6b21d6] text-white text-[12.5px] font-semibold"
          >
            Browse Open Jobs
          </Link>
        </div>
      </div>
    );
  }

  const title = company.companyName || company.name;
  const jobs = company.postedJobs || [];

  return (
    <div className="min-h-screen bg-[#f7f5fc]">
      <Navbar />

      {/* Hero Landing Banner */}
      <section className="bg-gradient-to-r from-[#3b1278] via-[#5b1bc4] to-[#6b21d6] text-white">
        <div className="max-w-5xl mx-auto px-4 sm:px-6 py-10 flex flex-col md:flex-row md:items-center justify-between gap-5">
          <div className="flex items-center gap-4">
            {company.avatarUrl ? (
              <img
                src={company.avatarUrl}
                alt={title}
                className="w-16 h-16 rounded-2xl object-cover bg-white border-2 border-white/30"
              />
            ) : (
              <div className="w-16 h-16 rounded-2xl bg-white/15 flex items-center justify-center text-white">
                <Building2 className="w-8 h-8" />
              </div>
            )}
            <div>
              <div className="flex items-center gap-2 flex-wrap">
                <h1 className="text-2xl font-extrabold">{title}</h1>
                {company.isVerified && (
                  <span className="inline-flex items-center gap-1 text-[11px] font-bold bg-[#16a34a] text-white px-2.5 py-0.5 rounded-full">
                    <CheckCircle2 className="w-3 h-3" /> Verified Employer
                  </span>
                )}
              </div>
              <p className="text-[13px] text-white/85 mt-1">
                {company.companyIndustry || 'Verified Hiring Partner'}
              </p>
              <div className="flex flex-wrap items-center gap-4 mt-2 text-[12px] text-white/80">
                {company.location && (
                  <span className="flex items-center gap-1">
                    <MapPin className="w-3.5 h-3.5" /> {company.location}
                  </span>
                )}
                {company.companySize && (
                  <span className="flex items-center gap-1">
                    <Users className="w-3.5 h-3.5" /> {company.companySize}
                  </span>
                )}
                {company.companyWebsite && (
                  <a
                    href={
                      company.companyWebsite.startsWith('http')
                        ? company.companyWebsite
                        : `https://${company.companyWebsite}`
                    }
                    target="_blank"
                    rel="noreferrer"
                    className="flex items-center gap-1 underline hover:text-[#facc15]"
                  >
                    <Globe className="w-3.5 h-3.5" /> {company.companyWebsite}
                  </a>
                )}
              </div>
            </div>
          </div>

          <button
            type="button"
            onClick={sharePage}
            className="px-4 py-2 rounded-xl bg-white text-[#4c1d95] text-[12.5px] font-bold inline-flex items-center gap-1.5 self-start cursor-pointer"
          >
            {copied ? <Check className="w-4 h-4" /> : <Share2 className="w-4 h-4" />}
            {copied ? 'Link Copied!' : 'Share Company Page'}
          </button>
        </div>
      </section>

      {/* About + Open Positions */}
      <div className="max-w-5xl mx-auto px-4 sm:px-6 py-7 grid md:grid-cols-12 gap-5">
        <div className="md:col-span-4 space-y-4">
          <div className="bg-white rounded-2xl border border-[#eae6f4] p-5">
            <h2 className="text-[14px] font-extrabold text-[#161326] mb-2">About {title}</h2>
            <p className="text-[12.5px] text-[#4b4760] leading-relaxed">
              {company.companyAbout || `${title} is actively hiring verified candidates on Jobscrafter.`}
            </p>
          </div>

          <div className="bg-white rounded-2xl border border-[#eae6f4] p-5">
            <p className="text-[11px] font-bold uppercase tracking-wider text-[#6b21d6]">
              Hiring Stats &amp; Rating
            </p>
            <div className="flex items-center justify-between mt-2">
              <div>
                <p className="text-2xl font-extrabold text-[#161326]">{jobs.length}</p>
                <p className="text-[11.5px] text-[#6e6b80]">Active Openings</p>
              </div>
              <div className="text-right">
                <p className="text-xl font-extrabold text-[#b45309] inline-flex items-center gap-1">
                  <Star className="w-4 h-4 fill-current" />
                  {company.avgRating ? company.avgRating.toFixed(1) : 'New'}
                </p>
                <p className="text-[11.5px] text-[#6e6b80]">
                  {company.reviewCount || 0} Hired Reviews
                </p>
              </div>
            </div>
          </div>

          {company.companyReviews && company.companyReviews.length > 0 && (
            <div className="bg-white rounded-2xl border border-[#eae6f4] p-5 space-y-2.5">
              <h3 className="text-[13.5px] font-extrabold text-[#161326]">
                Verified Hired Candidate Reviews
              </h3>
              {company.companyReviews.map((r) => (
                <div key={r.id} className="pt-2 border-t border-[#f3eeff] text-[12px]">
                  <div className="flex items-center justify-between">
                    <span className="font-bold text-[#161326]">
                      {r.candidate?.name || 'Verified Hire'}
                    </span>
                    <span className="text-[#f59e0b] font-bold">★ {r.rating}/5</span>
                  </div>
                  {r.review && <p className="text-[#4b4760] mt-0.5">{r.review}</p>}
                </div>
              ))}
            </div>
          )}
        </div>

        <div className="md:col-span-8">
          <div className="bg-white rounded-2xl border border-[#eae6f4] p-5">
            <h2 className="text-[15px] font-extrabold text-[#161326] mb-3.5">
              Open Positions at {title} ({jobs.length})
            </h2>
            {jobs.length === 0 ? (
              <p className="text-[12.5px] text-[#6e6b80] py-6 text-center">
                No active openings at the moment. Check back soon!
              </p>
            ) : (
              <div className="space-y-3">
                {jobs.map((job) => (
                  <div
                    key={job.id}
                    className="p-4 rounded-xl border border-[#eae6f4] hover:border-[#6b21d6] transition flex flex-col sm:flex-row sm:items-center justify-between gap-3"
                  >
                    <div>
                      <h3 className="text-[14px] font-bold text-[#161326]">{job.title}</h3>
                      <div className="flex flex-wrap items-center gap-3 mt-1 text-[12px] text-[#6e6b80]">
                        <span className="flex items-center gap-1 text-[#161326] font-semibold">
                          <Wallet className="w-3.5 h-3.5 text-[#6b21d6]" /> {job.salary}
                        </span>
                        <span className="flex items-center gap-1">
                          <Briefcase className="w-3.5 h-3.5" /> {job.jobType}
                        </span>
                        <span className="flex items-center gap-1">
                          <MapPin className="w-3.5 h-3.5" /> {job.location}
                        </span>
                      </div>
                    </div>
                    <Link
                      href={`/jobs/${job.id}`}
                      className="px-4 py-2 rounded-xl bg-[#6b21d6] hover:bg-[#4c1d95] text-white text-[12px] font-semibold text-center shrink-0"
                    >
                      View & Apply
                    </Link>
                  </div>
                ))}
              </div>
            )}
          </div>
        </div>
      </div>
      <Footer portal="employer" />
    </div>
  );
}
