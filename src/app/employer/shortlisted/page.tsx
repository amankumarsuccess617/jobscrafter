'use client';

import { useEffect, useState } from 'react';
import Link from 'next/link';
import { Star, MessageSquare, Calendar } from 'lucide-react';
import { DashboardShell } from '@/components/DashboardShell';
import { api } from '@/lib/api';

interface ShortlistedRow {
  id: string;
  status: string;
  createdAt: string;
  job?: { id: string; title: string };
  candidate?: { id: string; name: string; location: string; experience?: string };
}

export default function EmployerShortlistedPage() {
  const [rows, setRows] = useState<ShortlistedRow[]>([]);

  useEffect(() => {
    api
      .getApplications()
      .then((list) => {
        const all = list as unknown as ShortlistedRow[];
        setRows(all.filter((a) => a.status === 'Shortlisted' || a.status === 'Interview'));
      })
      .catch(() => {});
  }, []);

  return (
    <DashboardShell portal="employer">
      <div className="space-y-4">
        <div>
          <h1 className="text-[19px] font-bold text-[#17132B] flex items-center gap-2">
            <Star className="w-5 h-5 text-[#5B21B6]" /> Shortlisted Candidates ({rows.length})
          </h1>
          <p className="text-[12px] text-[#6e6b80]">
            Candidates shortlisted for interviews or final hiring decisions
          </p>
        </div>

        <div className="bg-white rounded-2xl border border-[#e8e3f5] p-4 overflow-x-auto">
          {rows.length === 0 ? (
            <p className="py-10 text-center text-[12.5px] text-[#6e6b80]">
              No candidates shortlisted yet. Review applicants in Applications to shortlist!
            </p>
          ) : (
            <table className="w-full text-left text-[12px]">
              <thead>
                <tr className="border-b border-[#f0ecf9] text-[#6e6b80]">
                  <th className="py-2 pr-3 font-semibold">Candidate</th>
                  <th className="py-2 px-3 font-semibold">Job Title</th>
                  <th className="py-2 px-3 font-semibold">Location</th>
                  <th className="py-2 px-3 font-semibold">Stage</th>
                  <th className="py-2 pl-3 text-right font-semibold">Actions</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-[#f5f2fc]">
                {rows.map((r) => (
                  <tr key={r.id} className="hover:bg-[#faf8ff]">
                    <td className="py-2.5 pr-3 font-semibold text-[#17132B]">
                      {r.candidate?.name || 'Candidate'}
                    </td>
                    <td className="py-2.5 px-3 text-[#4b4760]">{r.job?.title || '-'}</td>
                    <td className="py-2.5 px-3 text-[#6e6b80]">{r.candidate?.location || '-'}</td>
                    <td className="py-2.5 px-3">
                      <span className="px-2.5 py-0.5 rounded-full bg-[#dcfce7] text-[#15803D] text-[10.5px] font-bold">
                        {r.status}
                      </span>
                    </td>
                    <td className="py-2.5 pl-3">
                      <div className="flex items-center justify-end gap-1.5">
                        <Link
                          href="/employer/interviews"
                          className="px-2.5 py-1 rounded-lg bg-[#f3efff] text-[#5B21B6] text-[11px] font-semibold inline-flex items-center gap-1"
                        >
                          <Calendar className="w-3 h-3" /> Interview
                        </Link>
                        <Link
                          href="/employer/messages"
                          className="px-2.5 py-1 rounded-lg border border-[#e8e3f5] text-[#17132B] text-[11px] font-semibold inline-flex items-center gap-1"
                        >
                          <MessageSquare className="w-3 h-3" /> Chat
                        </Link>
                      </div>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          )}
        </div>
      </div>
    </DashboardShell>
  );
}
