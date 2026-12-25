'use client';

import { useEffect, useState } from 'react';
import { ScrollText, Search, Download } from 'lucide-react';
import { DashboardShell } from '@/components/DashboardShell';
import { api } from '@/lib/api';

interface AuditRow {
  id: string;
  actorName: string;
  actorRole: string;
  action: string;
  module: string;
  ipAddress?: string | null;
  reason?: string | null;
  createdAt: string;
}

export default function AdminAuditLogsPage() {
  const [logs, setLogs] = useState<AuditRow[]>([]);
  const [search, setSearch] = useState('');

  useEffect(() => {
    api
      .adminGetAuditLogs()
      .then((list) => setLogs(list as unknown as AuditRow[]))
      .catch(() => {});
  }, []);

  const visible = logs.filter((l) => {
    const q = search.trim().toLowerCase();
    return (
      !q ||
      `${l.actorName} ${l.action} ${l.module} ${l.reason || ''}`.toLowerCase().includes(q)
    );
  });

  const exportCsv = () => {
    const rows = [
      ['DateTime (IST)', 'Actor', 'Role', 'Action', 'Module', 'IP Address', 'Reason'],
      ...visible.map((l) => [
        new Date(l.createdAt).toLocaleString('en-IN'),
        l.actorName,
        l.actorRole,
        l.action,
        l.module,
        l.ipAddress || '',
        l.reason || '',
      ]),
    ];
    const csv = rows.map((r) => r.map((v) => `"${String(v).replace(/"/g, '""')}"`).join(',')).join('\n');
    const blob = new Blob([csv], { type: 'text/csv;charset=utf-8;' });
    const a = document.createElement('a');
    a.href = URL.createObjectURL(blob);
    a.download = 'jobscrafter-audit-logs.csv';
    a.click();
  };

  return (
    <DashboardShell portal="admin">
      <div className="space-y-4">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
          <div>
            <h1 className="text-[19px] font-bold text-[#17132B] flex items-center gap-2">
              <ScrollText className="w-5 h-5 text-[#5B21B6]" /> Audit Logs (Append-Only)
            </h1>
            <p className="text-[12px] text-[#6e6b80]">
              Tamper-evident record of privileged admin actions, broadcasts &amp; system changes
            </p>
          </div>
          <div className="flex items-center gap-2">
            <div className="flex items-center gap-2 px-3 py-1.5 rounded-xl border border-[#e8e3f5] bg-white">
              <Search className="w-3.5 h-3.5 text-[#6e6b80]" />
              <input
                value={search}
                onChange={(e) => setSearch(e.target.value)}
                placeholder="Search actor, action, module..."
                className="text-[12px] outline-none bg-transparent w-44"
              />
            </div>
            <button
              type="button"
              onClick={exportCsv}
              className="px-3.5 py-1.5 rounded-xl bg-[#5B21B6] text-white text-[12px] font-semibold inline-flex items-center gap-1.5 cursor-pointer"
            >
              <Download className="w-3.5 h-3.5" /> Export
            </button>
          </div>
        </div>

        <div className="bg-white rounded-2xl border border-[#e8e3f5] p-4 overflow-x-auto">
          <table className="w-full text-left text-[12px]">
            <thead>
              <tr className="border-b border-[#f0ecf9] text-[#6e6b80]">
                <th className="py-2 pr-3 font-semibold">Date &amp; Time (IST)</th>
                <th className="py-2 px-3 font-semibold">Actor</th>
                <th className="py-2 px-3 font-semibold">Action</th>
                <th className="py-2 px-3 font-semibold">Module</th>
                <th className="py-2 pl-3 font-semibold">IP Address</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-[#f5f2fc]">
              {visible.map((l) => (
                <tr key={l.id} className="hover:bg-[#faf8ff]">
                  <td className="py-2.5 pr-3 text-[#6e6b80] whitespace-nowrap">
                    {new Date(l.createdAt).toLocaleString('en-IN')}
                  </td>
                  <td className="py-2.5 px-3 font-semibold text-[#17132B]">
                    {l.actorName}{' '}
                    <span className="text-[10px] text-[#5B21B6] font-normal">({l.actorRole})</span>
                  </td>
                  <td className="py-2.5 px-3 text-[#17132B]">{l.action}</td>
                  <td className="py-2.5 px-3">
                    <span className="px-2 py-0.5 rounded-full bg-[#f3efff] text-[#5B21B6] text-[10.5px] font-semibold">
                      {l.module}
                    </span>
                  </td>
                  <td className="py-2.5 pl-3 text-[#6e6b80] font-mono text-[11px]">
                    {l.ipAddress || '127.0.0.1'}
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
