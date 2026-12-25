'use client';

import { useState } from 'react';
import { Search, BadgeCheck, Eye, X, Building2, FileCheck2 } from 'lucide-react';
import { DashboardShell } from '@/components/DashboardShell';
import { useStore } from '@/lib/store';
import { api } from '@/lib/api';

export default function AdminEmployersPage() {
  const { adminUsers, jobs } = useStore();
  const [tab, setTab] = useState<'ALL' | 'VERIFIED' | 'PENDING' | 'RESTRICTED'>('ALL');
  const [search, setSearch] = useState('');
  const [selectedId, setSelectedId] = useState<string | null>(null);
  const [notice, setNotice] = useState('');

  const employers = adminUsers.filter((u) => u.role === 'EMPLOYER');
  const visible = employers.filter((e) => {
    const ext = e as unknown as Record<string, unknown>;
    const st = String(ext.accountStatus || (e.isSuspended ? 'SUSPENDED' : 'ACTIVE'));
    if (tab === 'VERIFIED' && !e.isVerified) return false;
    if (tab === 'PENDING' && e.isVerified) return false;
    if (tab === 'RESTRICTED' && st === 'ACTIVE') return false;
    const q = search.trim().toLowerCase();
    return (
      !q ||
      `${e.companyName || ''} ${e.name} ${e.email} ${String(ext.kycDocNumber || '')}`
        .toLowerCase()
        .includes(q)
    );
  });

  const selected = employers.find((e) => e.id === selectedId);
  const selExt = (selected || {}) as unknown as Record<string, unknown>;

  const updateStatus = async (id: string, status: string, isVerified?: boolean) => {
    await api.adminSetCompanyStatus(id, status, isVerified);
    setNotice(`Employer status updated to ${status}`);
    window.location.reload();
  };

  return (
    <DashboardShell portal="admin">
      <div className="space-y-4">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
          <div>
            <h1 className="text-[19px] font-bold text-[#17132B]">Employers &amp; KYC Verification</h1>
            <p className="text-[12px] text-[#6e6b80]">
              Verify Proprietorship / Private Limited / LLP / NGO documents and manage company status
            </p>
          </div>
          <button
            type="button"
            onClick={async () => {
              const res = await api.adminEnforceReverification();
              setNotice(`Auto-suspended ${res.suspendedCount} overdue duplicate company account(s).`);
            }}
            className="px-3.5 py-1.5 rounded-xl bg-[#fef3c7] text-[#C2410C] text-[12px] font-semibold cursor-pointer self-start"
          >
            Enforce Duplicate Auto-Suspend
          </button>
        </div>

        {notice && (
          <div className="px-3.5 py-2 rounded-xl bg-[#dcfce7] text-[#15803D] text-[12px] font-semibold">
            ✓ {notice}
          </div>
        )}

        <div className="bg-white rounded-2xl border border-[#e8e3f5] p-4 space-y-4">
          <div className="flex flex-wrap items-center justify-between gap-3 border-b border-[#f0ecf9] pb-3">
            <div className="flex flex-wrap gap-1.5 text-[12px] font-semibold">
              {(
                [
                  ['ALL', `All (${employers.length})`],
                  ['VERIFIED', `Verified (${employers.filter((e) => e.isVerified).length})`],
                  ['PENDING', `Pending KYC (${employers.filter((e) => !e.isVerified).length})`],
                  ['RESTRICTED', 'Suspended / Banned'],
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
                placeholder="Search company, email, GSTIN..."
                className="text-[12px] outline-none bg-transparent w-48"
              />
            </div>
          </div>

          <div className="overflow-x-auto">
            <table className="w-full text-left text-[12px]">
              <thead>
                <tr className="border-b border-[#f0ecf9] text-[#6e6b80]">
                  <th className="py-2 pr-3 font-semibold">Company &amp; Entity</th>
                  <th className="py-2 px-3 font-semibold">KYC Document</th>
                  <th className="py-2 px-3 font-semibold">Jobs</th>
                  <th className="py-2 px-3 font-semibold">Status</th>
                  <th className="py-2 pl-3 text-right font-semibold">Review</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-[#f5f2fc]">
                {visible.map((e) => {
                  const ext = e as unknown as Record<string, unknown>;
                  const empJobs = jobs.filter((j) => j.company === (e.companyName || e.name)).length;
                  const status = String(ext.accountStatus || (e.isSuspended ? 'SUSPENDED' : 'ACTIVE'));
                  return (
                    <tr key={e.id} className="hover:bg-[#faf8ff]">
                      <td className="py-2.5 pr-3">
                        <p className="font-semibold text-[#17132B] flex items-center gap-1">
                          {e.companyName || e.name}
                          {e.isVerified && <BadgeCheck className="w-3.5 h-3.5 text-[#0284c7]" />}
                        </p>
                        <p className="text-[11px] text-[#6e6b80]">
                          {String(ext.companyType || 'Unverified Entity')} • {e.email}
                        </p>
                      </td>
                      <td className="py-2.5 px-3 text-[#4b4760]">
                        {ext.kycDocNumber ? (
                          <span>
                            {String(ext.kycDocType || 'KYC')}: <strong>{String(ext.kycDocNumber)}</strong>
                          </span>
                        ) : (
                          <span className="text-[#9ca3af]">Not uploaded</span>
                        )}
                      </td>
                      <td className="py-2.5 px-3 font-semibold">{empJobs}</td>
                      <td className="py-2.5 px-3">
                        <select
                          value={status}
                          onChange={(ev) => updateStatus(e.id, ev.target.value)}
                          className="px-2 py-1 rounded-lg border border-[#e8e3f5] text-[11px] font-semibold bg-white"
                        >
                          <option value="ACTIVE">ACTIVE</option>
                          <option value="INACTIVE">INACTIVE</option>
                          <option value="SUSPENDED">SUSPENDED</option>
                          <option value="BANNED">BANNED</option>
                          <option value="REVERIFICATION_REQUIRED">REVERIFY</option>
                        </select>
                      </td>
                      <td className="py-2.5 pl-3 text-right">
                        <button
                          type="button"
                          onClick={() => setSelectedId(e.id)}
                          className="px-3 py-1 rounded-lg bg-[#f3efff] text-[#5B21B6] text-[11.5px] font-semibold inline-flex items-center gap-1 cursor-pointer"
                        >
                          <Eye className="w-3.5 h-3.5" /> Inspect KYC
                        </button>
                      </td>
                    </tr>
                  );
                })}
              </tbody>
            </table>
          </div>
        </div>
      </div>

      {/* Screen 05: Employer Detail & Verification Modal */}
      {selected && (
        <div className="fixed inset-0 z-50 bg-black/50 flex items-center justify-center p-4">
          <div className="bg-white rounded-2xl max-w-lg w-full p-5 shadow-2xl space-y-4">
            <div className="flex items-start justify-between">
              <div className="flex items-center gap-3">
                <div className="w-11 h-11 rounded-xl bg-[#f3efff] text-[#5B21B6] flex items-center justify-center">
                  <Building2 className="w-5 h-5" />
                </div>
                <div>
                  <h2 className="text-[16px] font-bold text-[#17132B]">
                    {selected.companyName || selected.name}
                  </h2>
                  <p className="text-[11.5px] text-[#6e6b80]">
                    {String(selExt.companyType || 'Entity not set')} • {selected.location}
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

            <div className="p-3.5 rounded-xl bg-[#faf8ff] border border-[#e8e3f5] space-y-1.5 text-[12px]">
              <p className="font-bold text-[#5B21B6] flex items-center gap-1.5">
                <FileCheck2 className="w-4 h-4" /> Submitted Business KYC Evidence
              </p>
              <p>
                <strong>Doc Type:</strong> {String(selExt.kycDocType || 'Not provided')}
              </p>
              <p>
                <strong>Doc Number:</strong> {String(selExt.kycDocNumber || 'Not provided')}
              </p>
              <p>
                <strong>Registered Address:</strong>{' '}
                {[selExt.addressLine, selExt.city, selExt.district, selExt.state, selExt.pincode]
                  .filter(Boolean)
                  .join(', ') || selected.location}
              </p>
            </div>

            <div className="flex flex-wrap justify-end gap-2">
              <button
                type="button"
                onClick={() => updateStatus(selected.id, 'ACTIVE', true)}
                className="px-4 py-2 rounded-xl bg-[#15803D] text-white text-[12px] font-semibold cursor-pointer"
              >
                ✓ Approve &amp; Verify Blue Tick
              </button>
              <button
                type="button"
                onClick={() => updateStatus(selected.id, 'REVERIFICATION_REQUIRED', false)}
                className="px-4 py-2 rounded-xl bg-[#C2410C] text-white text-[12px] font-semibold cursor-pointer"
              >
                Request Re-Verification
              </button>
              <button
                type="button"
                onClick={() => updateStatus(selected.id, 'SUSPENDED', false)}
                className="px-4 py-2 rounded-xl bg-[#B91C1C] text-white text-[12px] font-semibold cursor-pointer"
              >
                Suspend
              </button>
            </div>
          </div>
        </div>
      )}
    </DashboardShell>
  );
}
