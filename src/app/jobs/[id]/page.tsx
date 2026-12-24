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
  PhoneCall,
  MessageCircle,
  ClipboardList,
  X,
} from 'lucide-react';
import { Navbar } from '@/components/Navbar';
import { Footer } from '@/components/Footer';
import { useStore } from '@/lib/store';
import { api } from '@/lib/api';
import {
  buildHrTelUrl,
  buildHrWhatsAppUrl,
  getJobScreeningQuestions,
  HrJobLike,
} from '@/lib/hrContact';

export default function JobDetailsPage() {
  const { id } = useParams<{ id: string }>();
  const router = useRouter();
  const { user, jobs, applications, savedJobIds, applyToJob, toggleSaveJob } = useStore();
  const [showSuccess, setShowSuccess] = useState(false);
  const [showScreening, setShowScreening] = useState(false);
  const [answers, setAnswers] = useState<string[]>([]);
  const [submitting, setSubmitting] = useState(false);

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

  const jobExt = job as unknown as HrJobLike;
  const screeningQuestions = getJobScreeningQuestions(jobExt);
  const applied = Boolean(user) && applications.some((a) => a.job.id === job.id);
  const saved = Boolean(user) && savedJobIds.includes(job.id);

  const userExt = (user || {}) as unknown as Record<string, unknown>;
  const waUrl = buildHrWhatsAppUrl(jobExt, {
    name: user?.name,
    phone: String(userExt.phone || ''),
    location: String(userExt.location || ''),
    education: String(userExt.education || ''),
    experience: String(userExt.experience || ''),
  });
  const telUrl = buildHrTelUrl(jobExt.hrPhone || jobExt.hrWhatsapp);

  const requireLogin = () => {
    if (!user) {
      router.push(`/login?next=${encodeURIComponent(`/jobs/${job.id}`)}`);
      return false;
    }
    return true;
  };

  const handleApplyClick = async () => {
    if (!requireLogin()) return;
    if (user!.role !== 'CANDIDATE') {
      router.push('/employer/dashboard');
      return;
    }
    if (screeningQuestions.length > 0) {
      setAnswers(screeningQuestions.map(() => ''));
      setShowScreening(true);
      return;
    }
    setSubmitting(true);
    await applyToJob(job);
    setSubmitting(false);
    setShowSuccess(true);
  };

  const handleScreeningSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setSubmitting(true);
    const formatted = screeningQuestions.map((q, i) => ({
      question: q,
      answer: answers[i]?.trim() || 'Yes',
    }));
    try {
      await api.applyJob(job.id, formatted);
    } catch {
      // fallback sync via store
    }
    await applyToJob(job);
    setSubmitting(false);
    setShowScreening(false);
    setShowSuccess(true);
  };

  const handleCallHr = () => {
    if (!requireLogin()) return;
    window.location.href = telUrl;
  };

  const handleWhatsAppHr = () => {
    if (!requireLogin()) return;
    window.open(waUrl, '_blank', 'noopener,noreferrer');
  };

  const handleSave = () => {
    if (!requireLogin()) return;
    toggleSaveJob(job.id);
  };

  return (
    <div className="min-h-screen bg-[#f7f5fc] flex flex-col">
      <Navbar portal="candidate" />

      <div className="max-w-5xl w-full mx-auto px-4 sm:px-6 py-6 flex-1">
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

        {/* Top Header Card */}
        <div className="bg-white rounded-2xl border border-[#eae6f4] p-5 space-y-4">
          <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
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

            <button
              type="button"
              onClick={handleSave}
              className="px-3.5 py-2 rounded-xl border border-[#eae6f4] text-[#4c1d95] hover:bg-[#f3eeff] text-[12px] font-semibold inline-flex items-center gap-1.5 self-start cursor-pointer"
            >
              <Bookmark className="w-3.5 h-3.5" fill={saved ? 'currentColor' : 'none'} />
              {saved ? 'Saved' : 'Save Job'}
            </button>
          </div>

          {/* Direct Action Bar: Apply Now + Call HR + WhatsApp HR */}
          <div className="pt-3.5 border-t border-[#f3eeff] flex flex-wrap items-center gap-2.5">
            <button
              type="button"
              disabled={applied || submitting}
              onClick={handleApplyClick}
              className={`px-5 py-2.5 rounded-xl text-[12.5px] font-bold transition inline-flex items-center justify-center gap-1.5 cursor-pointer ${
                applied
                  ? 'bg-[#16a34a] text-white cursor-default'
                  : 'bg-[#6b21d6] hover:bg-[#4c1d95] text-white'
              }`}
            >
              {!user && <Lock className="w-3.5 h-3.5" />}
              {applied
                ? 'Applied ✓'
                : submitting
                  ? 'Submitting...'
                  : user
                    ? screeningQuestions.length > 0
                      ? 'Answer Questions & Apply'
                      : 'Apply Now'
                    : 'Login to Apply'}
            </button>

            <button
              type="button"
              onClick={handleCallHr}
              className="px-4 py-2.5 rounded-xl bg-[#0d9488] hover:bg-[#0f766e] text-white text-[12.5px] font-bold inline-flex items-center gap-1.5 cursor-pointer transition"
            >
              <PhoneCall className="w-3.5 h-3.5" /> Call HR
            </button>

            <button
              type="button"
              onClick={handleWhatsAppHr}
              className="px-4 py-2.5 rounded-xl bg-[#16a34a] hover:bg-[#15803d] text-white text-[12.5px] font-bold inline-flex items-center gap-1.5 cursor-pointer transition"
            >
              <MessageCircle className="w-3.5 h-3.5" /> WhatsApp HR
            </button>

            {screeningQuestions.length > 0 && !applied && (
              <span className="text-[11px] font-semibold text-[#6b21d6] bg-[#f3eeff] px-2.5 py-1 rounded-full inline-flex items-center gap-1">
                <ClipboardList className="w-3 h-3" /> {screeningQuestions.length} Quick Screening
                Questions
              </span>
            )}
          </div>
        </div>

        {/* Description + Overview */}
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

      {/* Screening Questions Modal (For Experienced / High-Salary Roles like Accountant) */}
      {showScreening && (
        <div className="fixed inset-0 z-50 bg-black/50 flex items-center justify-center p-4">
          <form
            onSubmit={handleScreeningSubmit}
            className="bg-white rounded-2xl max-w-md w-full p-5 shadow-2xl space-y-3.5"
          >
            <div className="flex items-start justify-between gap-2">
              <div>
                <h3 className="text-[15px] font-extrabold text-[#161326]">
                  Quick Screening Questions
                </h3>
                <p className="text-[11.5px] text-[#6e6b80]">
                  Answer these questions for <strong>{job.title}</strong> to boost your shortlist
                  chances.
                </p>
              </div>
              <button
                type="button"
                onClick={() => setShowScreening(false)}
                className="text-[#6e6b80] hover:text-[#161326] cursor-pointer"
              >
                <X className="w-4 h-4" />
              </button>
            </div>

            <div className="space-y-3 max-h-[55vh] overflow-y-auto pr-1">
              {screeningQuestions.map((q, idx) => (
                <div key={idx}>
                  <label className="block text-[12px] font-semibold text-[#161326] mb-1">
                    {idx + 1}. {q}
                  </label>
                  <input
                    required
                    value={answers[idx] || ''}
                    onChange={(e) =>
                      setAnswers((prev) => prev.map((v, i) => (i === idx ? e.target.value : v)))
                    }
                    placeholder="Type your answer..."
                    className="w-full px-3 py-2 rounded-lg border border-[#eae6f4] text-[12.5px] focus:outline-none focus:border-[#6b21d6]"
                  />
                </div>
              ))}
            </div>

            <button
              type="submit"
              disabled={submitting}
              className="w-full py-2.5 rounded-xl bg-[#6b21d6] hover:bg-[#4c1d95] text-white text-[13px] font-bold cursor-pointer"
            >
              {submitting ? 'Submitting...' : 'Submit Application'}
            </button>
          </form>
        </div>
      )}

      {/* Post-Apply Success Modal with Instant Call HR & WhatsApp HR */}
      {showSuccess && (
        <div className="fixed inset-0 z-50 bg-black/45 flex items-center justify-center p-4">
          <div className="bg-white rounded-2xl max-w-sm w-full p-6 text-center shadow-xl">
            <CheckCircle2 className="w-12 h-12 text-[#16a34a] mx-auto mb-3" />
            <h3 className="text-base font-extrabold text-[#161326]">Application Submitted!</h3>
            <p className="text-[12px] text-[#6e6b80] mt-1">
              Applied for <strong>{job.title}</strong> at <strong>{job.company}</strong>. Connect
              with HR directly for faster interview scheduling:
            </p>

            <div className="mt-4 grid grid-cols-2 gap-2.5">
              <button
                type="button"
                onClick={handleCallHr}
                className="py-2.5 rounded-xl bg-[#0d9488] hover:bg-[#0f766e] text-white text-[12px] font-bold inline-flex items-center justify-center gap-1.5 cursor-pointer"
              >
                <PhoneCall className="w-3.5 h-3.5" /> Call HR
              </button>
              <button
                type="button"
                onClick={handleWhatsAppHr}
                className="py-2.5 rounded-xl bg-[#16a34a] hover:bg-[#15803d] text-white text-[12px] font-bold inline-flex items-center justify-center gap-1.5 cursor-pointer"
              >
                <MessageCircle className="w-3.5 h-3.5" /> WhatsApp HR
              </button>
            </div>

            <div className="mt-3 flex gap-2 justify-center">
              <Link
                href="/candidate/applications"
                className="px-4 py-2 rounded-xl bg-[#f3eeff] text-[#5b1bc4] text-[12px] font-semibold"
              >
                Track Application
              </Link>
              <button
                type="button"
                onClick={() => setShowSuccess(false)}
                className="px-4 py-2 rounded-xl border border-[#eae6f4] text-[12px] font-semibold cursor-pointer"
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
