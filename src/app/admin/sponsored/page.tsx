'use client';

import { Sparkles, CheckCircle2 } from 'lucide-react';
import { DashboardShell } from '@/components/DashboardShell';
import { useStore } from '@/lib/store';
import { api } from '@/lib/api';

export default function AdminSponsoredJobsPage() {
  const { jobs } = useStore();

  const toggleBoost = async (id: string, nextPaid: boolean) => {
    await api.adminModerateJob(id, { isPaid: nextPaid, isFeatured: nextPaid });
    window.location.reload();
  };

  return (
    <DashboardShell portal="admin">
      <div className="space-y-4">
        <div>
          <h1 className="text-[19px] font-bold text-[#17132B] flex items-center gap-2">
            <Sparkles className="w-5 h-5 text-[#5B21B6]" /> Sponsored &amp; Boosted Jobs
          </h1>
          <p className="text-[12px] text-[#6e6b80]">
            Manage featured &amp; high-visibility promoted job listings (clearly labelled for job seekers)
          </p>
        </div>

        <div className="bg-white rounded-2xl border border-[#e8e3f5] p-4 overflow-x-auto">
          <table className="w-full text-left text-[12px]">
            <thead>
              <tr className="border-b border-[#f0ecf9] text-[#6e6b80]">
                <th className="py-2 pr-3 font-semibold">Job Title</th>
                <th className="py-2 px-3 font-semibold">Company</th>
                <th className="py-2 px-3 font-semibold">Location</th>
                <th className="py-2 px-3 font-semibold">Placement</th>
                <th className="py-2 pl-3 text-right font-semibold">Boost Action</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-[#f5f2fc]">
              {jobs.map((j) => {
                const ext = j as unknown as Record<string, unknown>;
                const boosted = Boolean(ext.isPaid || ext.isFeatured);
                return (
                  <tr key={j.id} className="hover:bg-[#faf8ff]">
                    <td className="py-2.5 pr-3 font-semibold text-[#17132B]">{j.title}</td>
                    <td className="py-2.5 px-3 text-[#4b4760]">{j.company}</td>
                    <td className="py-2.5 px-3 text-[#6e6b80]">{j.location}</td>
                    <td className="py-2.5 px-3">
                      <span
                        className={`px-2.5 py-0.5 rounded-full text-[10.5px] font-bold ${
                          boosted ? 'bg-[#f3efff] text-[#5B21B6]' : 'bg-[#f1f5f9] text-[#64748b]'
                        }`}
                      >
                        {boosted ? 'Sponsored (5x Visibility)' : 'Standard Organic'}
                      </span>
                    </td>
                    <td className="py-2.5 pl-3 text-right">
                      <button
                        type="button"
                        onClick={() => toggleBoost(j.id, !boosted)}
                        className={`px-3 py-1 rounded-lg text-[11.5px] font-semibold inline-flex items-center gap-1 cursor-pointer ${
                          boosted
                            ? 'bg-[#dcfce7] text-[#15803D]'
                            : 'bg-[#5B21B6] text-white hover:bg-[#4c1d95]'
                        }`}
                      >
                        <CheckCircle2 className="w-3.5 h-3.5" />
                        {boosted ? 'Sponsored Active' : 'Promote Job'}
                      </button>
                    </td>
                  </tr>
                );
              })}
            </tbody>
          </table>
        </div>
      </div>
    </DashboardShell>
  );
}
