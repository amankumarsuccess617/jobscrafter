'use client';

import { useState } from 'react';
import Link from 'next/link';
import {
  Plus,
  Eye,
  Trash2,
  Download,
  CheckCircle2,
  Star,
  Sparkles,
  X,
} from 'lucide-react';
import { DashboardShell } from '@/components/DashboardShell';
import { useStore } from '@/lib/store';
import { api, getToken } from '@/lib/api';

export default function ManageJobsPage() {
  const { user, jobs, deleteJob } = useStore();
  const [tab, setTab] = useState<'All' | 'Active' | 'Hiring Done' | 'Closed' | 'Draft'>('All');
  const [closingJob, setClosingJob] = useState<{ id: string; title: string } | null>(null);
  const [closeStatus, setCloseStatus] = useState<'Hiring Done' | 'Closed'>('Hiring Done');
  const [rating, setRating] = useState(5);
  const [review, setReview] = useState('');
  const [notice, setNotice] = useState('');

  const u = (user || {}) as unknown as Record<string, unknown>;
  const freeCredits = Number(u.freeJobCredits ?? 2);
  const paidCredits = Number(u.paidJobCredits ?? 0);

  const tabs: Array<typeof tab> = ['All', 'Active', 'Hiring Done', 'Closed', 'Draft'];
  const visible = tab === 'All' ? jobs : jobs.filter((j) => j.status === tab);

  const badge = (status: string) => {
    if (status === 'Active') return 'bg-[#dcfce7] text-[#16a34a]';
    if (status === 'Hiring Done') return 'bg-[#ede9fe] text-[#5b1bc4]';
    if (status === 'Closed' || status === 'Expired') return 'bg-[#fee2e2] text-[#dc2626]';
    return 'bg-[#fef3c7] text-[#d97706]';
  };

  const downloadCsv = async (jobId: string, title: string) => {
    try {
      const token = getToken();
      const res = await fetch(api.getExportCsvUrl(jobId), {
        headers: token ? { Authorization: `Bearer ${token}` } : {},
      });
      if (!res.ok) throw new Error('Could not download CSV');
      const blob = await res.blob();
      const url = URL.createObjectURL(blob);
      const a = document.createElement('a');
      a.href = url;
      a.download = `${title.toLowerCase().replace(/[^a-z0-9]+/g, '-')}-applicants.csv`;
      a.click();
      URL.revokeObjectURL(url);
      setNotice(`Downloaded CSV for "${title}"!`);
      setTimeout(() => setNotice(''), 3000);
    } catch {
      setNotice('Could not export CSV. Please try again.');
    }
  };

  const submitClose = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!closingJob) return;
    try {
      await api.closeJob(closingJob.id, {
        status: closeStatus,
        hiringReview: review,
        hiringRating: rating,
      });
      setNotice(`"${closingJob.title}" marked as ${closeStatus}! Refresh to see updated status.`);
      setClosingJob(null);
      setReview('');
    } catch {
      setNotice('Failed to close vacancy.');
    }
  };

  return (
    <DashboardShell portal="employer">
      <div className="space-y-4">
        {/* Credits Strip */}
        <div className="bg-gradient-to-r from-[#4c1d95] to-[#6b21d6] rounded-2xl p-4 text-white flex flex-wrap items-center justify-between gap-3">
          <div className="flex flex-wrap items-center gap-4 text-[12.5px]">
            <div>
              <p className="text-[10.5px] uppercase tracking-wider text-white/70 font-semibold">
                Free Job Credits
              </p>
              <p className="text-lg font-extrabold text-[#facc15]">{freeCredits} Remaining</p>
            </div>
            <div className="h-8 w-px bg-white/20" />
            <div>
              <p className="text-[10.5px] uppercase tracking-wider text-white/70 font-semibold">
                Paid Boosted Credits
              </p>
              <p className="text-lg font-extrabold">{paidCredits} Remaining</p>
            </div>
          </div>
          <Link
            href="/employer/pricing"
            className="px-4 py-2 rounded-xl bg-[#facc15] text-[#161326] text-[12px] font-bold inline-flex items-center gap-1.5"
          >
            <Sparkles className="w-3.5 h-3.5" /> Upgrade Plan (Starts ₹249)
          </Link>
        </div>

        {notice && (
          <div className="px-3.5 py-2 rounded-xl bg-[#dcfce7] text-[#15803d] text-[12px] font-semibold">
            ✓ {notice}
          </div>
        )}

        <div className="bg-white rounded-2xl border border-[#eae6f4] p-5">
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
            <h1 className="text-lg font-extrabold text-[#161326]">Manage Jobs &amp; CSV Export</h1>
            <Link
              href="/employer/post-job"
              className="bg-[#6b21d6] hover:bg-[#4c1d95] text-white text-[12px] font-semibold px-4 py-2 rounded-xl flex items-center gap-1.5 self-start"
            >
              <Plus className="w-4 h-4" /> Post a Job
            </Link>
          </div>

          <div className="mt-4 flex flex-wrap gap-2">
            {tabs.map((t) => {
              const count = t === 'All' ? jobs.length : jobs.filter((j) => j.status === t).length;
              return (
                <button
                  key={t}
                  type="button"
                  onClick={() => setTab(t)}
                  className={`px-3 py-1 rounded-full text-[11.5px] font-semibold cursor-pointer ${
                    tab === t
                      ? 'bg-[#6b21d6] text-white'
                      : 'bg-[#f7f5fc] text-[#4b4760] hover:bg-[#f3eeff]'
                  }`}
                >
                  {t} ({count})
                </button>
              );
            })}
          </div>

          <div className="mt-4 overflow-x-auto">
            <table className="w-full text-left text-[12.5px]">
              <thead>
                <tr className="border-b border-[#eae6f4] text-[11.5px] text-[#6e6b80]">
                  <th className="py-2.5 pr-4">Job Title</th>
                  <th className="py-2.5 px-3">Visibility</th>
                  <th className="py-2.5 px-3">Applicants</th>
                  <th className="py-2.5 px-3">Status</th>
                  <th className="py-2.5 pl-3 text-right">Actions</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-[#f3eeff]">
                {visible.map((j) => {
                  const isPaid = Boolean((j as unknown as Record<string, unknown>).isPaid);
                  return (
                    <tr key={j.id}>
                      <td className="py-3 pr-4">
                        <p className="font-bold text-[#161326]">{j.title}</p>
                        <p className="text-[11px] text-[#6e6b80]">{j.location}</p>
                      </td>
                      <td className="py-3 px-3">
                        <span
                          className={`px-2 py-0.5 rounded-full text-[10.5px] font-bold ${
                            isPaid
                              ? 'bg-[#fef9c3] text-[#854d0e]'
                              : 'bg-[#f1f5f9] text-[#64748b]'
                          }`}
                        >
                          {isPaid ? 'Paid · High Reach' : 'Free · Standard'}
                        </span>
                      </td>
                      <td className="py-3 px-3 font-semibold">{j.applicationsCount}</td>
                      <td className="py-3 px-3">
                        <span
                          className={`px-2.5 py-0.5 rounded-full text-[10.5px] font-bold ${badge(j.status)}`}
                        >
                          {j.status}
                        </span>
                      </td>
                      <td className="py-3 pl-3">
                        <div className="flex items-center justify-end gap-1.5">
                          <button
                            type="button"
                            onClick={() => downloadCsv(j.id, j.title)}
                            className="px-2.5 py-1 rounded-lg bg-[#ecfdf5] text-[#047857] hover:bg-[#d1fae5] text-[11px] font-bold inline-flex items-center gap-1 cursor-pointer"
                            title="Download Applicants CSV"
                          >
                            <Download className="w-3.5 h-3.5" /> CSV
                          </button>
                          {j.status === 'Active' && (
                            <button
                              type="button"
                              onClick={() => setClosingJob({ id: j.id, title: j.title })}
                              className="px-2.5 py-1 rounded-lg bg-[#f3eeff] text-[#5b1bc4] hover:bg-[#e9d5ff] text-[11px] font-bold inline-flex items-center gap-1 cursor-pointer"
                              title="Close Vacancy / Hiring Done"
                            >
                              <CheckCircle2 className="w-3.5 h-3.5" /> Close
                            </button>
                          )}
                          <Link
                            href="/employer/candidates"
                            className="p-1.5 rounded-lg hover:bg-[#f3eeff] text-[#6b21d6]"
                            title="View Applicants"
                          >
                            <Eye className="w-4 h-4" />
                          </Link>
                          <button
                            type="button"
                            onClick={() => deleteJob(j.id)}
                            className="p-1.5 rounded-lg hover:bg-[#fee2e2] text-[#dc2626] cursor-pointer"
                            title="Delete Job"
                          >
                            <Trash2 className="w-4 h-4" />
                          </button>
                        </div>
                      </td>
                    </tr>
                  );
                })}
              </tbody>
            </table>
          </div>
        </div>
      </div>

      {/* Close Vacancy / Hiring Done + Review Modal */}
      {closingJob && (
        <div className="fixed inset-0 z-50 bg-black/50 flex items-center justify-center p-4">
          <form
            onSubmit={submitClose}
            className="bg-white rounded-2xl max-w-md w-full p-5 shadow-2xl space-y-3.5"
          >
            <div className="flex items-start justify-between">
              <div>
                <h3 className="text-[15px] font-extrabold text-[#161326]">
                  Close Vacancy — {closingJob.title}
                </h3>
                <p className="text-[11.5px] text-[#6e6b80]">
                  Mark hiring status and share your quick hiring review.
                </p>
              </div>
              <button
                type="button"
                onClick={() => setClosingJob(null)}
                className="text-[#6e6b80] cursor-pointer"
              >
                <X className="w-4 h-4" />
              </button>
            </div>

            <div className="grid grid-cols-2 gap-2 text-[12px] font-bold">
              {(['Hiring Done', 'Closed'] as const).map((st) => (
                <button
                  key={st}
                  type="button"
                  onClick={() => setCloseStatus(st)}
                  className={`py-2 rounded-xl border cursor-pointer ${
                    closeStatus === st
                      ? 'border-[#6b21d6] bg-[#f3eeff] text-[#5b1bc4]'
                      : 'border-[#eae6f4] text-[#6e6b80]'
                  }`}
                >
                  {st}
                </button>
              ))}
            </div>

            <div>
              <label className="block text-[11.5px] font-semibold text-[#6e6b80] mb-1">
                Rate Your Jobscrafter Hiring Experience
              </label>
              <div className="flex gap-1.5">
                {[1, 2, 3, 4, 5].map((n) => (
                  <button
                    key={n}
                    type="button"
                    onClick={() => setRating(n)}
                    className="cursor-pointer"
                  >
                    <Star
                      className={`w-6 h-6 ${
                        n <= rating ? 'text-[#f59e0b] fill-current' : 'text-[#d1d5db]'
                      }`}
                    />
                  </button>
                ))}
              </div>
            </div>

            <div>
              <label className="block text-[11.5px] font-semibold text-[#6e6b80] mb-1">
                Hiring Feedback / Review (optional)
              </label>
              <textarea
                rows={3}
                value={review}
                onChange={(e) => setReview(e.target.value)}
                placeholder="e.g. Hired 2 great candidates within 3 days via Jobscrafter!"
                className="w-full px-3 py-2 rounded-lg border border-[#eae6f4] text-[12.5px]"
              />
            </div>

            <button
              type="submit"
              className="w-full py-2.5 rounded-xl bg-[#6b21d6] hover:bg-[#4c1d95] text-white text-[13px] font-bold cursor-pointer"
            >
              Confirm {closeStatus}
            </button>
          </form>
        </div>
      )}
    </DashboardShell>
  );
}
