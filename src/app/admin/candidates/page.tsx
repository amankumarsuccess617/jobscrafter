'use client';

import { useState } from 'react';
import { Search, Eye, EyeOff, CheckCircle2, Ban, Trash2, X, Mail, Phone, MapPin } from 'lucide-react';
import { DashboardShell } from '@/components/DashboardShell';
import { useStore } from '@/lib/store';

export default function AdminCandidatesPage() {
  const { adminUsers, toggleVerifyUser, toggleSuspendUser, deleteAdminUser } = useStore();
  const [tab, setTab] = useState<'ALL' | 'VERIFIED' | 'UNVERIFIED' | 'BLOCKED'>('ALL');
  const [search, setSearch] = useState('');
  const [revealPii, setRevealPii] = useState(false);
  const [selectedId, setSelectedId] = useState<string | null>(null);

  const candidates = adminUsers.filter((u) => u.role === 'CANDIDATE');
  const visible = candidates.filter((c) => {
    if (tab === 'VERIFIED' && (!c.isVerified || c.isSuspended)) return false;
    if (tab === 'UNVERIFIED' && (c.isVerified || c.isSuspended)) return false;
    if (tab === 'BLOCKED' && !c.isSuspended) return false;
    const q = search.trim().toLowerCase();
    return !q || `${c.name} ${c.email} ${c.location}`.toLowerCase().includes(q);
  });

  const selected = candidates.find((c) => c.id === selectedId);
  const maskEmail = (e: string) =>
    revealPii ? e : e.replace(/(^.).+(@.+)/, '$1***$2');

  return (
    <DashboardShell portal="admin">
      <div className="space-y-4">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
          <div>
            <h1 className="text-[19px] font-bold text-[#17132B]">Candidates</h1>
            <p className="text-[12px] text-[#6e6b80]">
              Manage and verify job seekers • PII masked by default (DPDP compliance)
            </p>
          </div>
          <button
            type="button"
            onClick={() => setRevealPii((v) => !v)}
            className="px-3.5 py-1.5 rounded-xl bg-white border border-[#e6e0f5] text-[12px] font-semibold text-[#5B21B6] inline-flex items-center gap-1.5 self-start cursor-pointer"
          >
            {revealPii ? <EyeOff className="w-3.5 h-3.5" /> : <Eye className="w-3.5 h-3.5" />}
            {revealPii ? 'Mask PII' : 'Reveal Contact PII'}
          </button>
        </div>

        <div className="bg-white rounded-2xl border border-[#e8e3f5] p-4 space-y-4">
          <div className="flex flex-wrap items-center justify-between gap-3 border-b border-[#f0ecf9] pb-3">
            <div className="flex flex-wrap gap-1.5 text-[12px] font-semibold">
              {(
                [
                  ['ALL', `All (${candidates.length})`],
                  ['VERIFIED', `Verified (${candidates.filter((c) => c.isVerified && !c.isSuspended).length})`],
                  ['UNVERIFIED', `Unverified (${candidates.filter((c) => !c.isVerified && !c.isSuspended).length})`],
                  ['BLOCKED', `Blocked (${candidates.filter((c) => c.isSuspended).length})`],
                ] as const
              ).map(([k, label]) => (
                <button
                  key={k}
                  type="button"
                  onClick={() => setTab(k)}
                  className={`px-3 py-1.5 rounded-xl cursor-pointer transition ${
                    tab === k ? 'bg-[#5B21B6] text-white' : 'bg-[#f6f4fb] text-[#4b4760]'
                  }`}
                >
                  {label}
                </button>
              ))}
            </div>
            <div className="flex items-center gap-2 px-3 py-1.5 rounded-xl border border-[#e8e3f5] bg-[#faf8ff]">
              <Search className="w-3.5 h-3.5 text-[#6e6b80]" />
              <input
                value={search}
                onChange={(e) => setSearch(e.target.value)}
                placeholder="Search by name, email, city..."
                className="text-[12px] outline-none bg-transparent w-48"
              />
            </div>
          </div>

          <div className="overflow-x-auto">
            <table className="w-full text-left text-[12px]">
              <thead>
                <tr className="border-b border-[#f0ecf9] text-[#6e6b80]">
                  <th className="py-2 pr-3 font-semibold">Candidate</th>
                  <th className="py-2 px-3 font-semibold">Contact (PII)</th>
                  <th className="py-2 px-3 font-semibold">Location</th>
                  <th className="py-2 px-3 font-semibold">Status</th>
                  <th className="py-2 pl-3 text-right font-semibold">Action</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-[#f5f2fc]">
                {visible.map((c) => (
                  <tr key={c.id} className="hover:bg-[#faf8ff]">
                    <td className="py-2.5 pr-3">
                      <button
                        type="button"
                        onClick={() => setSelectedId(c.id)}
                        className="font-semibold text-[#17132B] hover:text-[#5B21B6] text-left cursor-pointer"
                      >
                        {c.name}
                      </button>
                    </td>
                    <td className="py-2.5 px-3 text-[#4b4760]">{maskEmail(c.email)}</td>
                    <td className="py-2.5 px-3 text-[#6e6b80]">{c.location}</td>
                    <td className="py-2.5 px-3">
                      <span
                        className={`px-2.5 py-0.5 rounded-full text-[10.5px] font-bold ${
                          c.isSuspended
                            ? 'bg-[#fee2e2] text-[#B91C1C]'
                            : c.isVerified
                              ? 'bg-[#dcfce7] text-[#15803D]'
                              : 'bg-[#fef3c7] text-[#C2410C]'
                        }`}
                      >
                        {c.isSuspended ? 'Blocked' : c.isVerified ? 'Verified' : 'Pending'}
                      </span>
                    </td>
                    <td className="py-2.5 pl-3">
                      <div className="flex items-center justify-end gap-1">
                        <button
                          type="button"
                          onClick={() => setSelectedId(c.id)}
                          className="p-1.5 rounded-lg hover:bg-[#f3efff] text-[#5B21B6] cursor-pointer"
                          title="View Profile Detail"
                        >
                          <Eye className="w-3.5 h-3.5" />
                        </button>
                        <button
                          type="button"
                          onClick={() => toggleVerifyUser(c.id)}
                          className="p-1.5 rounded-lg hover:bg-[#dcfce7] text-[#15803D] cursor-pointer"
                          title="Verify"
                        >
                          <CheckCircle2 className="w-3.5 h-3.5" />
                        </button>
                        <button
                          type="button"
                          onClick={() => toggleSuspendUser(c.id)}
                          className="p-1.5 rounded-lg hover:bg-[#fef3c7] text-[#C2410C] cursor-pointer"
                          title="Block / Unblock"
                        >
                          <Ban className="w-3.5 h-3.5" />
                        </button>
                        <button
                          type="button"
                          onClick={() => deleteAdminUser(c.id)}
                          className="p-1.5 rounded-lg hover:bg-[#fee2e2] text-[#B91C1C] cursor-pointer"
                          title="Delete"
                        >
                          <Trash2 className="w-3.5 h-3.5" />
                        </button>
                      </div>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      </div>

      {/* Screen 03: Candidate Profile Detail Modal */}
      {selected && (
        <div className="fixed inset-0 z-50 bg-black/50 flex items-center justify-center p-4">
          <div className="bg-white rounded-2xl max-w-lg w-full p-5 shadow-2xl space-y-4">
            <div className="flex items-start justify-between">
              <div className="flex items-center gap-3">
                <div className="w-12 h-12 rounded-full bg-[#5B21B6] text-white font-bold flex items-center justify-center">
                  {selected.name.slice(0, 2).toUpperCase()}
                </div>
                <div>
                  <h2 className="text-[16px] font-bold text-[#17132B]">{selected.name}</h2>
                  <p className="text-[11.5px] text-[#6e6b80] flex items-center gap-1">
                    <MapPin className="w-3 h-3" /> {selected.location}
                  </p>
                </div>
              </div>
              <button
                type="button"
                onClick={() => setSelectedId(null)}
                className="p-1 text-[#6e6b80] cursor-pointer"
              >
                <X className="w-4 h-4" />
              </button>
            </div>
            <div className="grid grid-cols-2 gap-3 text-[12px] p-3.5 rounded-xl bg-[#faf8ff] border border-[#eae6f4]">
              <p className="flex items-center gap-1.5 text-[#4b4760]">
                <Mail className="w-3.5 h-3.5 text-[#5B21B6]" /> {selected.email}
              </p>
              <p className="flex items-center gap-1.5 text-[#4b4760]">
                <Phone className="w-3.5 h-3.5 text-[#5B21B6]" />{' '}
                {String((selected as unknown as Record<string, unknown>).phone || 'Not provided')}
              </p>
            </div>
            <div className="flex justify-end gap-2">
              <button
                type="button"
                onClick={() => {
                  toggleVerifyUser(selected.id);
                  setSelectedId(null);
                }}
                className="px-4 py-1.5 rounded-xl bg-[#15803D] text-white text-[12px] font-semibold cursor-pointer"
              >
                {selected.isVerified ? 'Revoke Verification' : 'Verify Candidate'}
              </button>
              <button
                type="button"
                onClick={() => {
                  toggleSuspendUser(selected.id);
                  setSelectedId(null);
                }}
                className="px-4 py-1.5 rounded-xl bg-[#B91C1C] text-white text-[12px] font-semibold cursor-pointer"
              >
                {selected.isSuspended ? 'Restore Account' : 'Block Account'}
              </button>
            </div>
          </div>
        </div>
      )}
    </DashboardShell>
  );
}
