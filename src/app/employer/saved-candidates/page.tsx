'use client';

import { useState } from 'react';
import Link from 'next/link';
import { Bookmark, Eye, Trash2, Search } from 'lucide-react';
import { DashboardShell } from '@/components/DashboardShell';
import { useStore } from '@/lib/store';

export default function EmployerSavedCandidatesPage() {
  const { candidates, shortlistedIds, toggleShortlist } = useStore();
  const [search, setSearch] = useState('');

  const saved = candidates.filter((c) => {
    const q = search.trim().toLowerCase();
    return (
      shortlistedIds.includes(c.id) &&
      (!q || `${c.name} ${c.role} ${c.location}`.toLowerCase().includes(q))
    );
  });

  return (
    <DashboardShell portal="employer">
      <div className="space-y-4">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2">
          <div>
            <h1 className="text-[19px] font-bold text-[#17132B] flex items-center gap-2">
              <Bookmark className="w-5 h-5 text-[#5B21B6]" /> Saved Candidates ({saved.length})
            </h1>
            <p className="text-[12px] text-[#6e6b80]">
              Candidates bookmarked &amp; saved for future hiring pipelines
            </p>
          </div>
          <div className="flex items-center gap-2 px-3 py-1.5 rounded-xl border border-[#e8e3f5] bg-white">
            <Search className="w-3.5 h-3.5 text-[#6e6b80]" />
            <input
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              placeholder="Search saved candidate..."
              className="text-[12px] outline-none bg-transparent w-44"
            />
          </div>
        </div>

        <div className="bg-white rounded-2xl border border-[#e8e3f5] p-4 overflow-x-auto">
          {saved.length === 0 ? (
            <div className="py-10 text-center text-[12.5px] text-[#6e6b80] space-y-2">
              <p>No saved candidates yet.</p>
              <Link
                href="/employer/candidates"
                className="inline-block px-4 py-1.5 rounded-xl bg-[#5B21B6] text-white text-[12px] font-semibold"
              >
                Browse Candidate Search →
              </Link>
            </div>
          ) : (
            <table className="w-full text-left text-[12px]">
              <thead>
                <tr className="border-b border-[#f0ecf9] text-[#6e6b80]">
                  <th className="py-2 pr-3 font-semibold">Candidate</th>
                  <th className="py-2 px-3 font-semibold">Designation</th>
                  <th className="py-2 px-3 font-semibold">Experience</th>
                  <th className="py-2 px-3 font-semibold">Location</th>
                  <th className="py-2 pl-3 text-right font-semibold">Actions</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-[#f5f2fc]">
                {saved.map((c) => (
                  <tr key={c.id} className="hover:bg-[#faf8ff]">
                    <td className="py-2.5 pr-3 font-semibold text-[#17132B]">{c.name}</td>
                    <td className="py-2.5 px-3 text-[#4b4760]">{c.role}</td>
                    <td className="py-2.5 px-3 text-[#6e6b80]">{c.experience}</td>
                    <td className="py-2.5 px-3 text-[#6e6b80]">{c.location}</td>
                    <td className="py-2.5 pl-3">
                      <div className="flex items-center justify-end gap-1.5">
                        <Link
                          href={`/employer/candidates/${c.id}`}
                          className="px-2.5 py-1 rounded-lg bg-[#f3efff] text-[#5B21B6] text-[11px] font-semibold inline-flex items-center gap-1"
                        >
                          <Eye className="w-3 h-3" /> Profile
                        </Link>
                        <button
                          type="button"
                          onClick={() => toggleShortlist(c.id)}
                          className="p-1.5 rounded-lg text-[#B91C1C] hover:bg-[#fee2e2] cursor-pointer"
                          title="Remove"
                        >
                          <Trash2 className="w-3.5 h-3.5" />
                        </button>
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
