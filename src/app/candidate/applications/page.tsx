'use client';

import { useState } from 'react';
import Link from 'next/link';
import { Star, X } from 'lucide-react';
import { DashboardShell } from '@/components/DashboardShell';
import { useStore } from '@/lib/store';
import { api } from '@/lib/api';

export default function CandidateApplicationsPage() {
  const { applications } = useStore();
  const [filter, setFilter] = useState<'All' | 'Shortlisted' | 'Interview' | 'Hired' | 'Rejected'>(
    'All',
  );
  const [ratingApp, setRatingApp] = useState<{ id: string; company: string; title: string } | null>(
    null,
  );
  const [stars, setStars] = useState(5);
  const [review, setReview] = useState('');
  const [notice, setNotice] = useState('');

  const tabs: Array<typeof filter> = ['All', 'Shortlisted', 'Interview', 'Hired', 'Rejected'];
  const visible =
    filter === 'All' ? applications : applications.filter((a) => a.status === filter);

  const badgeStyle = (status: string) => {
    if (status === 'Hired') return 'bg-[#ede9fe] text-[#5b1bc4]';
    if (status === 'Shortlisted') return 'bg-[#dcfce7] text-[#16a34a]';
    if (status === 'Interview') return 'bg-[#dbeafe] text-[#2563eb]';
    if (status === 'Rejected') return 'bg-[#fee2e2] text-[#dc2626]';
    return 'bg-[#fef3c7] text-[#d97706]';
  };

  const submitRating = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!ratingApp) return;
    try {
      await api.rateCompany(ratingApp.id, stars, review);
      setNotice(`Thank you! Your ${stars}★ rating for ${ratingApp.company} is now live.`);
      setRatingApp(null);
      setReview('');
    } catch (err) {
      setNotice(err instanceof Error ? err.message : 'Could not submit rating');
    }
  };

  return (
    <DashboardShell portal="candidate">
      <div className="bg-white rounded-2xl border border-[#eae6f4] p-5">
        <h1 className="text-lg font-extrabold text-[#161326]">My Applications</h1>

        {notice && (
          <div className="mt-3 px-3.5 py-2 rounded-xl bg-[#dcfce7] text-[#15803d] text-[12px] font-semibold">
            ✓ {notice}
          </div>
        )}

        <div className="mt-4 flex flex-wrap gap-2">
          {tabs.map((t) => {
            const count =
              t === 'All'
                ? applications.length
                : applications.filter((a) => a.status === t).length;
            return (
              <button
                key={t}
                type="button"
                onClick={() => setFilter(t)}
                className={`px-3 py-1 rounded-full text-[11.5px] font-semibold cursor-pointer transition ${
                  filter === t
                    ? 'bg-[#6b21d6] text-white'
                    : 'bg-[#f7f5fc] text-[#4b4760] hover:bg-[#f3eeff]'
                }`}
              >
                {t} ({count})
              </button>
            );
          })}
        </div>

        <div className="mt-4 space-y-3">
          {visible.length === 0 ? (
            <p className="text-[12.5px] text-[#6e6b80] py-8 text-center">
              No applications in this category yet.
            </p>
          ) : (
            visible.map((app) => (
              <div
                key={app.id}
                className="p-4 rounded-xl border border-[#eae6f4] hover:border-[#6b21d6] transition flex flex-col sm:flex-row sm:items-center justify-between gap-3"
              >
                <Link href={`/jobs/${app.job.id}`} className="flex items-center gap-3.5">
                  <div
                    className="w-11 h-11 rounded-xl flex items-center justify-center text-white font-extrabold text-xs shrink-0"
                    style={{ backgroundColor: app.job.logoBg }}
                  >
                    {app.job.logoText}
                  </div>
                  <div>
                    <p className="text-[14px] font-bold text-[#161326]">{app.job.title}</p>
                    <p className="text-[12px] text-[#6e6b80]">{app.job.company}</p>
                    <p className="text-[11px] text-[#6e6b80] mt-0.5">
                      Applied on: {app.appliedOn}
                    </p>
                  </div>
                </Link>

                <div className="flex items-center gap-2 self-end sm:self-center">
                  {String(app.status) === 'Hired' && (
                    <button
                      type="button"
                      onClick={() =>
                        setRatingApp({
                          id: app.id,
                          company: app.job.company,
                          title: app.job.title,
                        })
                      }
                      className="px-3 py-1.5 rounded-xl bg-[#facc15] hover:bg-[#eab308] text-[#161326] text-[11.5px] font-bold inline-flex items-center gap-1 cursor-pointer"
                    >
                      <Star className="w-3.5 h-3.5 fill-current" /> Rate Company
                    </button>
                  )}
                  <span
                    className={`px-3 py-1 rounded-full text-[11.5px] font-bold shrink-0 ${badgeStyle(
                      app.status,
                    )}`}
                  >
                    {app.status}
                  </span>
                </div>
              </div>
            ))
          )}
        </div>
      </div>

      {/* Hired Candidate Company Rating Modal */}
      {ratingApp && (
        <div className="fixed inset-0 z-50 bg-black/50 flex items-center justify-center p-4">
          <form
            onSubmit={submitRating}
            className="bg-white rounded-2xl max-w-md w-full p-5 shadow-2xl space-y-3.5"
          >
            <div className="flex items-start justify-between">
              <div>
                <h3 className="text-[15px] font-extrabold text-[#161326]">
                  Rate {ratingApp.company}
                </h3>
                <p className="text-[11.5px] text-[#6e6b80]">
                  Congratulations on being hired as <strong>{ratingApp.title}</strong>! Share your
                  verified company rating.
                </p>
              </div>
              <button
                type="button"
                onClick={() => setRatingApp(null)}
                className="text-[#6e6b80] cursor-pointer"
              >
                <X className="w-4 h-4" />
              </button>
            </div>

            <div className="flex gap-1.5">
              {[1, 2, 3, 4, 5].map((n) => (
                <button
                  key={n}
                  type="button"
                  onClick={() => setStars(n)}
                  className="cursor-pointer"
                >
                  <Star
                    className={`w-7 h-7 ${
                      n <= stars ? 'text-[#f59e0b] fill-current' : 'text-[#d1d5db]'
                    }`}
                  />
                </button>
              ))}
            </div>

            <textarea
              rows={3}
              value={review}
              onChange={(e) => setReview(e.target.value)}
              placeholder="How was the interview, onboarding, and work culture?"
              className="w-full px-3 py-2 rounded-lg border border-[#eae6f4] text-[12.5px]"
            />

            <button
              type="submit"
              className="w-full py-2.5 rounded-xl bg-[#6b21d6] hover:bg-[#4c1d95] text-white text-[13px] font-bold cursor-pointer"
            >
              Submit Verified Rating
            </button>
          </form>
        </div>
      )}
    </DashboardShell>
  );
}
