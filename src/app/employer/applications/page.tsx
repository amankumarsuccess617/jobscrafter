'use client';

import { useEffect, useState } from 'react';
import Link from 'next/link';
import { Search, Calendar } from 'lucide-react';
import { DashboardShell } from '@/components/DashboardShell';
import { api } from '@/lib/api';

interface EmpApp {
  id: string;
  status: string;
  createdAt: string;
  job?: { id: string; title: string; location: string };
  candidate?: { id: string; name: string; email: string; location: string; experience?: string };
}

export default function EmployerApplicationsPage() {
  const [apps, setApps] = useState<EmpApp[]>([]);
  const [tab, setTab] = useState('ALL');
  const [search, setSearch] = useState('');

  const load = async () => {
    try {
      const list = await api.getApplications();
      setApps(list as unknown as EmpApp[]);
    } catch {
      // ignore
    }
  };

  useEffect(() => {
    load();
  }, []);

  const visible = apps.filter((a) => {
    if (tab !== 'ALL' && a.status !== tab) return false;
    const q = search.trim().toLowerCase();
    return (
      !q ||
      `${a.candidate?.name || ''} ${a.job?.title || ''} ${a.candidate?.location || ''}`
        .toLowerCase()
        .includes(q)
    );
  });

  const updateStatus = async (id: string, status: string) => {
    await api.updateApplicationStatus(id, status);
    await load();
  };

  return (
    <DashboardShell portal="employer">
      <div className="space-y-4">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2">
          <div>
            <h1 className="text-[19px] font-bold text-[#17132B]">Applications</h1>
            <p className="text-[12px] text-[#6e6b80]">
              Review applicants across all your jobs, shortlist top talent, or schedule interviews
            </p>
          </div>
          <Link
            href="/employer/interviews"
            className="px-3.5 py-2 rounded-xl bg-[#5B21B6] text-white text-[12px] font-semibold inline-flex items-center gap-1.5 self-start"
          >
            <Calendar className="w-3.5 h-3.5" /> Interviews
          </Link>
        </div>

        <div className="bg-white rounded-2xl border border-[#e8e3f5] p-4 space-y-4">
          <div className="flex flex-wrap items-center justify-between gap-3 border-b border-[#f0ecf9] pb-3">
            <div className="flex flex-wrap gap-1.5 text-[11.5px] font-semibold">
              {['ALL', 'Under Review', 'Shortlisted', 'Interview', 'Hired', 'Rejected'].map((s) => (
                <button
                  key={s}
                  type="button"
                  onClick={() => setTab(s)}
                  className={`px-3 py-1.5 rounded-xl cursor-pointer ${
                    tab === s ? 'bg-[#5B21B6] text-white' : 'bg-[#f6f4fb] text-[#4b4760]'
                  }`}
                >
                  {s === 'ALL' ? `All (${apps.length})` : s}
                </button>
              ))}
            </div>
            <div className="flex items-center gap-2 px-3 py-1.5 rounded-xl border border-[#e8e3f5] bg-[#faf8ff]">
              <Search className="w-3.5 h-3.5 text-[#6e6b80]" />
              <input
                value={search}
                onChange={(e) => setSearch(e.target.value)}
                placeholder="Search candidate or job..."
                className="text-[12px] outline-none bg-transparent w-44"
              />
            </div>
          </div>

          <div className="overflow-x-auto">
            <table className="w-full text-left text-[12px]">
              <thead>
                <tr className="border-b border-[#f0ecf9] text-[#6e6b80]">
                  <th className="py-2 pr-3 font-semibold">Candidate</th>
                  <th className="py-2 px-3 font-semibold">Job Role</th>
                  <th className="py-2 px-3 font-semibold">Experience</th>
                  <th className="py-2 px-3 font-semibold">Applied On</th>
                  <th className="py-2 pl-3 text-right font-semibold">Stage</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-[#f5f2fc]">
                {visible.map((a) => (
                  <tr key={a.id} className="hover:bg-[#faf8ff]">
                    <td className="py-2.5 pr-3">
                      <Link
                        href={`/employer/candidates/${a.candidate?.id || ''}`}
                        className="font-semibold text-[#17132B] hover:text-[#5B21B6]"
                      >
                        {a.candidate?.name || 'Candidate'}
                      </Link>
                      <p className="text-[11px] text-[#6e6b80]">{a.candidate?.location || ''}</p>
                    </td>
                    <td className="py-2.5 px-3 text-[#4b4760] font-medium">{a.job?.title || '-'}</td>
                    <td className="py-2.5 px-3 text-[#6e6b80]">
                      {a.candidate?.experience || 'Fresher'}
                    </td>
                    <td className="py-2.5 px-3 text-[#6e6b80]">
                      {new Date(a.createdAt).toLocaleDateString('en-IN')}
                    </td>
                    <td className="py-2.5 pl-3 text-right">
                      <select
                        value={a.status}
                        onChange={(e) => updateStatus(a.id, e.target.value)}
                        className="px-2.5 py-1 rounded-lg border border-[#e8e3f5] text-[11.5px] font-semibold bg-white"
                      >
                        {['Under Review', 'Shortlisted', 'Interview', 'Hired', 'Rejected'].map((st) => (
                          <option key={st} value={st}>
                            {st}
                          </option>
                        ))}
                      </select>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      </div>
    </DashboardShell>
  );
}
