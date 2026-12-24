'use client';

import { useState } from 'react';
import Link from 'next/link';
import { useParams, useRouter } from 'next/navigation';
import {
  MapPin,
  Briefcase,
  Wallet,
  Bookmark,
  CheckCircle2,
  ChevronRight,
  Lock,
  Building2,
} from 'lucide-react';
import { Navbar } from '@/components/Navbar';
import { Footer } from '@/components/Footer';
import { useStore } from '@/lib/store';

export default function JobDetailsPage() {
  const { id } = useParams<{ id: string }>();
  const router = useRouter();
  const { user, jobs, applications, savedJobIds, applyToJob, toggleSaveJob } = useStore();
  const [showSuccess, setShowSuccess] = useState(false);

  const job = jobs.find((j) => j.id === id) || jobs[0];

  if (!job) {
    return (
      <div className="min-h-screen bg-[#f7f5fc]">
        <Navbar portal="candidate" />
        <div className="max-w-4xl mx-auto px-4 py-16 text-center text-[13px] text-[#6e6b80]">
          Loading job details...
        </div>
      </div>
    );
  }

  const applied = Boolean(user) && applications.some((a) => a.job.id === job.id);
  const saved = Boolean(user) && savedJobIds.includes(job.id);

  const handleApply = async () => {
    if (!user) {
      router.push(`/login?next=${encodeURIComponent(`/jobs/${job.id}`)}`);
      return;
    }
    if (user.role !== 'CANDIDATE') {
      router.push('/employer/dashboard');
      return;
    }
    await applyToJob(job);
    setShowSuccess(true);
  };

  const handleSave = () => {
    if (!user) {
      router.push(`/login?next=${encodeURIComponent(`/jobs/${job.id}`)}`);
      return;
    }
    toggleSaveJob(job.id);
  };

  return (
    <div className="min-h-screen bg-[#f7f5fc]">
      <Navbar portal="candidate" />

      <div className="max-w-5xl mx-auto px-4 sm:px-6 py-6">
        <div className="flex items-center gap-1.5 text-[11.5px] text-[#6e6b80] mb-3.5">
          <Link href="/" className="hover:text-[#6b21d6]">
            Home
          </Link>
          <ChevronRight className="w-3.5 h-3.5" />
          <Link href="/jobs" className="hover:text-[#6b21d6]">
            Find Jobs
          </Link>
          <ChevronRight className="w-3.5 h-3.5" />
          <span className="text-[#161326] font-medium truncate">{job.title}</span>
        </div>

        <div className="bg-white rounded-2xl border border-[#eae6f4] p-5 flex flex-col md:flex-row md:items-center justify-between gap-4">
          <div className="flex items-start gap-3.5">
            <div
              className="w-14 h-14 rounded-xl flex items-center justify-center text-white font-extrabold text-sm shrink-0"
              style={{ backgroundColor: job.logoBg }}
            >
              {job.logoText}
            </div>
            <div>
              <h1 className="text-lg font-extrabold text-[#161326]">{job.title}</h1>
              <p className="text-[13px] text-[#6e6b80] flex items-center gap-1.5">
                <Building2 className="w-3.5 h-3.5" /> {job.company}
              </p>
              <div className="flex flex-wrap items-center gap-3.5 mt-2 text-[12px] text-[#4b4760]">
                <span className="flex items-center gap-1 font-semibold text-[#161326]">
                  <Wallet className="w-3.5 h-3.5 text-[#6b21d6]" /> {job.salary}
                </span>
                <span className="flex items-center gap-1">
                  <Briefcase className="w-3.5 h-3.5 text-[#6e6b80]" /> {job.jobType}
                </span>
                <span className="flex items-center gap-1">
                  <MapPin className="w-3.5 h-3.5 text-[#6e6b80]" /> {job.location}
                </span>
              </div>
            </div>
          </div>

          <div className="flex sm:flex-row flex-col gap-2 shrink-0">
            <button
              type="button"
              disabled={applied}
              onClick={handleApply}
              className={`px-5 py-2.5 rounded-xl text-[12.5px] font-semibold transition inline-flex items-center justify-center gap-1.5 cursor-pointer ${
                applied
                  ? 'bg-[#16a34a] text-white cursor-default'
                  : 'bg-[#6b21d6] hover:bg-[#4c1d95] text-white'
              }`}
            >
              {!user && <Lock className="w-3.5 h-3.5" />}
              {applied ? 'Applied ✓' : user ? 'Apply Now' : 'Login to Apply'}
            </button>
            <button
              type="button"
              onClick={handleSave}
              className="px-4 py-2.5 rounded-xl border border-[#6b21d6] text-[#6b21d6] hover:bg-[#f3eeff] text-[12.5px] font-semibold flex items-center justify-center gap-1.5 cursor-pointer"
            >
              <Bookmark className="w-3.5 h-3.5" fill={saved ? 'currentColor' : 'none'} />
              {saved ? 'Saved' : 'Save Job'}
            </button>
          </div>
        </div>

        <div className="mt-4 grid md:grid-cols-12 gap-4">
          <div className="md:col-span-8 space-y-4">
            <div className="bg-white rounded-2xl border border-[#eae6f4] p-5">
              <h2 className="text-[14px] font-extrabold text-[#161326] mb-2.5">Job Description</h2>
              <ul className="space-y-1.5 text-[12.5px] text-[#4b4760] list-disc pl-5">
                {job.description.map((d, i) => (
                  <li key={i}>{d}</li>
                ))}
              </ul>
            </div>

            <div className="bg-white rounded-2xl border border-[#eae6f4] p-5">
              <h2 className="text-[14px] font-extrabold text-[#161326] mb-2.5">Requirements</h2>
              <ul className="space-y-1.5 text-[12.5px] text-[#4b4760] list-disc pl-5">
                {job.requirements.map((r, i) => (
                  <li key={i}>{r}</li>
                ))}
              </ul>
            </div>
          </div>

          <aside className="md:col-span-4 bg-white rounded-2xl border border-[#eae6f4] p-5 self-start">
            <h2 className="text-[14px] font-extrabold text-[#161326] mb-2.5">Job Overview</h2>
            <dl className="divide-y divide-[#f3eeff] text-[12px]">
              {[
                ['Posted', job.posted],
                ['Experience', job.experience],
                ['Job Type', job.jobType],
                ['Location', job.location],
                ['Salary', job.salary],
              ].map(([k, v]) => (
                <div key={k} className="py-2 flex justify-between gap-2">
                  <dt className="text-[#6e6b80]">{k}</dt>
                  <dd className="font-semibold text-[#161326] text-right">{v}</dd>
                </div>
              ))}
            </dl>
          </aside>
        </div>
      </div>

      {showSuccess && (
        <div className="fixed inset-0 z-50 bg-black/45 flex items-center justify-center p-4">
          <div className="bg-white rounded-2xl max-w-sm w-full p-6 text-center shadow-xl">
            <CheckCircle2 className="w-12 h-12 text-[#16a34a] mx-auto mb-3" />
            <h3 className="text-base font-extrabold text-[#161326]">Application Submitted!</h3>
            <p className="text-[12.5px] text-[#6e6b80] mt-1.5">
              Your application for <strong>{job.title}</strong> at <strong>{job.company}</strong>{' '}
              has been sent.
            </p>
            <div className="mt-5 flex gap-2.5 justify-center">
              <Link
                href="/candidate/applications"
                className="px-4 py-2 rounded-xl bg-[#6b21d6] text-white text-[12.5px] font-semibold"
              >
                Track Application
              </Link>
              <button
                type="button"
                onClick={() => setShowSuccess(false)}
                className="px-4 py-2 rounded-xl border border-[#eae6f4] text-[12.5px] font-semibold cursor-pointer"
              >
                Close
              </button>
            </div>
          </div>
        </div>
      )}
      <Footer portal="candidate" />
    </div>
  );
}
