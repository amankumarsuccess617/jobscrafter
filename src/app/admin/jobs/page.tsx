'use client';

import { CheckCircle2, PauseCircle, Trash2 } from 'lucide-react';
import { DashboardShell } from '@/components/DashboardShell';
import { useStore } from '@/lib/store';

export default function AdminJobsPage() {
  const { jobs, moderateJob, deleteJob } = useStore();

  return (
    <DashboardShell portal="admin">
      <div className="jc-fade-up bg-white rounded-2xl border border-[#eae6f4] p-5">
        <div className="flex items-center justify-between gap-3">
          <div>
            <h1 className="text-[18px] font-extrabold text-[#161326] tracking-tight">Job Moderation</h1>
            <p className="text-[12px] text-[#6e6b80] mt-0.5">
              Approve new employer listings, pause expired posts, or remove spam jobs
            </p>
          </div>
          <span className="px-2.5 py-1 rounded-full bg-[#f3eeff] text-[#6b21d6] text-[11.5px] font-bold">
            {jobs.length} Listings
          </span>
        </div>

        <div className="mt-5 overflow-x-auto">
          <table className="w-full text-left text-[12.5px]">
            <thead>
              <tr className="border-b border-[#eae6f4] text-[#6e6b80]">
                <th className="py-2.5 pr-3">Job & Company</th>
                <th className="py-2.5 px-3">Salary</th>
                <th className="py-2.5 px-3">Status</th>
                <th className="py-2.5 pl-3 text-right">Moderation</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-[#f3eeff]">
              {jobs.map((j) => (
                <tr key={j.id} className="hover:bg-[#faf8ff] transition-colors">
                  <td className="py-2.5 pr-3">
                    <p className="font-bold text-[#161326] text-[12.5px]">{j.title}</p>
                    <p className="text-[11px] text-[#6e6b80]">
                      {j.company} • {j.location}
                    </p>
                  </td>
                  <td className="py-3 px-3 font-semibold">{j.salary}</td>
                  <td className="py-3 px-3">
                    <span
                      className={`px-2.5 py-0.5 rounded-full text-[11px] font-bold ${
                        j.status === 'Active'
                          ? 'bg-[#dcfce7] text-[#16a34a]'
                          : j.status === 'Expired'
                            ? 'bg-[#fee2e2] text-[#dc2626]'
                            : 'bg-[#fef3c7] text-[#d97706]'
                      }`}
                    >
                      {j.status}
                    </span>
                  </td>
                  <td className="py-3 pl-3">
                    <div className="flex items-center justify-end gap-1.5">
                      <button
                        type="button"
                        onClick={() => moderateJob(j.id, 'Active')}
                        className="px-2.5 py-1 rounded-lg bg-[#dcfce7] text-[#16a34a] text-[11.5px] font-semibold flex items-center gap-1 cursor-pointer"
                      >
                        <CheckCircle2 className="w-3.5 h-3.5" /> Approve
                      </button>
                      <button
                        type="button"
                        onClick={() => moderateJob(j.id, 'Expired')}
                        className="px-2.5 py-1 rounded-lg bg-[#fef3c7] text-[#d97706] text-[11.5px] font-semibold flex items-center gap-1 cursor-pointer"
                      >
                        <PauseCircle className="w-3.5 h-3.5" /> Pause
                      </button>
                      <button
                        type="button"
                        onClick={() => deleteJob(j.id)}
                        className="p-1.5 rounded-lg hover:bg-[#fee2e2] text-[#dc2626] cursor-pointer"
                        title="Delete"
                      >
                        <Trash2 className="w-4 h-4" />
                      </button>
                    </div>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </DashboardShell>
  );
}
