'use client';

import { useCallback, useEffect, useState } from 'react';
import {
  Globe,
  RefreshCw,
  Download,
  Trash2,
  Search,
  Smartphone,
  Server,
  AlertTriangle,
} from 'lucide-react';
import { DashboardShell } from '@/components/DashboardShell';
import { api } from '@/lib/api';

interface WebLogRow {
  id: string;
  source: string;
  level: string;
  method: string;
  path: string;
  statusCode: number;
  durationMs: number;
  ipAddress?: string | null;
  message?: string | null;
  createdAt: string;
}

export default function AdminWebLogsPage() {
  const [logs, setLogs] = useState<WebLogRow[]>([]);
  const [summary, setSummary] = useState({
    totalCount: 0,
    errorCount: 0,
    websiteCount: 0,
    appCount: 0,
  });
  const [source, setSource] = useState('ALL');
  const [level, setLevel] = useState('ALL');
  const [search, setSearch] = useState('');
  const [autoRefresh, setAutoRefresh] = useState(true);
  const [loading, setLoading] = useState(false);

  const load = useCallback(async () => {
    setLoading(true);
    try {
      const res = await api.adminGetWebLogs({ source, level, limit: 150 });
      setLogs(res.logs as unknown as WebLogRow[]);
      setSummary(res.summary);
    } catch {
      // ignore
    } finally {
      setLoading(false);
    }
  }, [source, level]);

  useEffect(() => {
    load();
  }, [load]);

  useEffect(() => {
    if (!autoRefresh) return;
    const t = setInterval(load, 8000);
    return () => clearInterval(t);
  }, [autoRefresh, load]);

  const visible = logs.filter((l) => {
    const q = search.trim().toLowerCase();
    return (
      !q ||
      `${l.path} ${l.message || ''} ${l.ipAddress || ''} ${l.method} ${l.source}`
        .toLowerCase()
        .includes(q)
    );
  });

  const exportCsv = () => {
    const rows = [
      ['Time (IST)', 'Source', 'Level', 'Method', 'Path', 'Status', 'Latency(ms)', 'IP', 'Message'],
      ...visible.map((l) => [
        new Date(l.createdAt).toLocaleString('en-IN'),
        l.source,
        l.level,
        l.method,
        l.path,
        l.statusCode,
        l.durationMs,
        l.ipAddress || '',
        l.message || '',
      ]),
    ];
    const csv = rows
      .map((r) => r.map((v) => `"${String(v).replace(/"/g, '""')}"`).join(','))
      .join('\n');
    const a = document.createElement('a');
    a.href = URL.createObjectURL(new Blob([csv], { type: 'text/csv;charset=utf-8;' }));
    a.download = 'jobscrafter-weblogs.csv';
    a.click();
  };

  return (
    <DashboardShell portal="admin">
      <div className="space-y-4">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
          <div>
            <h1 className="text-[19px] font-bold text-[#17132B] flex items-center gap-2">
              <Globe className="w-5 h-5 text-[#5B21B6]" /> Live Web &amp; App Logs
            </h1>
            <p className="text-[12px] text-[#6e6b80]">
              Real-time telemetry from Website, Android App &amp; Backend API (requests, routes,
              latency &amp; errors)
            </p>
          </div>
          <div className="flex flex-wrap items-center gap-2">
            <label className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-xl bg-white border border-[#e8e3f5] text-[11.5px] font-semibold cursor-pointer">
              <input
                type="checkbox"
                checked={autoRefresh}
                onChange={(e) => setAutoRefresh(e.target.checked)}
                className="accent-[#5B21B6]"
              />
              Auto-Refresh (8s)
            </label>
            <button
              type="button"
              onClick={load}
              className="px-3 py-1.5 rounded-xl bg-white border border-[#e8e3f5] text-[12px] font-semibold text-[#17132B] inline-flex items-center gap-1 cursor-pointer"
            >
              <RefreshCw className={`w-3.5 h-3.5 ${loading ? 'animate-spin' : ''}`} /> Refresh
            </button>
            <button
              type="button"
              onClick={exportCsv}
              className="px-3 py-1.5 rounded-xl bg-[#5B21B6] text-white text-[12px] font-semibold inline-flex items-center gap-1 cursor-pointer"
            >
              <Download className="w-3.5 h-3.5" /> CSV
            </button>
            <button
              type="button"
              onClick={async () => {
                await api.adminClearWebLogs();
                await load();
              }}
              className="px-3 py-1.5 rounded-xl bg-[#fee2e2] text-[#B91C1C] text-[12px] font-semibold inline-flex items-center gap-1 cursor-pointer"
            >
              <Trash2 className="w-3.5 h-3.5" /> Clear
            </button>
          </div>
        </div>

        {/* Summary KPI Strip */}
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-3">
          {[
            { label: 'Total Log Events', val: summary.totalCount, icon: Server, border: 'border-b-[#5B21B6]' },
            { label: 'Website Traffic Logs', val: summary.websiteCount, icon: Globe, border: 'border-b-[#2563eb]' },
            { label: 'Android App Logs', val: summary.appCount, icon: Smartphone, border: 'border-b-[#15803D]' },
            { label: 'Error Events', val: summary.errorCount, icon: AlertTriangle, border: 'border-b-[#B91C1C]' },
          ].map((k) => {
            const Icon = k.icon;
            return (
              <div
                key={k.label}
                className={`bg-white rounded-2xl border border-[#e8e3f5] border-b-[3px] ${k.border} p-3.5`}
              >
                <div className="flex items-center justify-between">
                  <span className="text-[11px] font-semibold text-[#6e6b80]">{k.label}</span>
                  <Icon className="w-4 h-4 text-[#5B21B6]" />
                </div>
                <p className="text-xl font-bold text-[#17132B] mt-1">{k.val}</p>
              </div>
            );
          })}
        </div>

        {/* Filters + Live Log Table */}
        <div className="bg-white rounded-2xl border border-[#e8e3f5] p-4 space-y-3.5">
          <div className="flex flex-wrap items-center justify-between gap-2.5 border-b border-[#f0ecf9] pb-3">
            <div className="flex flex-wrap gap-1.5 text-[11.5px] font-semibold">
              {['ALL', 'WEBSITE', 'ANDROID_APP', 'BACKEND_API'].map((s) => (
                <button
                  key={s}
                  type="button"
                  onClick={() => setSource(s)}
                  className={`px-3 py-1 rounded-xl cursor-pointer ${
                    source === s ? 'bg-[#5B21B6] text-white' : 'bg-[#f6f4fb] text-[#4b4760]'
                  }`}
                >
                  {s === 'ALL' ? 'All Sources' : s.replace('_', ' ')}
                </button>
              ))}
              {['ALL', 'INFO', 'WARN', 'ERROR'].map((lv) => (
                <button
                  key={lv}
                  type="button"
                  onClick={() => setLevel(lv)}
                  className={`px-2.5 py-1 rounded-xl cursor-pointer ${
                    level === lv ? 'bg-[#17132B] text-white' : 'bg-[#f6f4fb] text-[#4b4760]'
                  }`}
                >
                  {lv === 'ALL' ? 'All Levels' : lv}
                </button>
              ))}
            </div>
            <div className="flex items-center gap-2 px-3 py-1.5 rounded-xl border border-[#e8e3f5] bg-[#faf8ff]">
              <Search className="w-3.5 h-3.5 text-[#6e6b80]" />
              <input
                value={search}
                onChange={(e) => setSearch(e.target.value)}
                placeholder="Filter path, IP, error..."
                className="text-[12px] outline-none bg-transparent w-44"
              />
            </div>
          </div>

          <div className="overflow-x-auto">
            <table className="w-full text-left text-[11.5px]">
              <thead>
                <tr className="border-b border-[#f0ecf9] text-[#6e6b80]">
                  <th className="py-2 pr-2 font-semibold">Time (IST)</th>
                  <th className="py-2 px-2 font-semibold">Source</th>
                  <th className="py-2 px-2 font-semibold">Level</th>
                  <th className="py-2 px-2 font-semibold">Method &amp; Path</th>
                  <th className="py-2 px-2 font-semibold">Status</th>
                  <th className="py-2 px-2 font-semibold">IP</th>
                  <th className="py-2 pl-2 font-semibold">Message</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-[#f5f2fc] font-mono">
                {visible.map((l) => (
                  <tr key={l.id} className="hover:bg-[#faf8ff]">
                    <td className="py-2 pr-2 text-[#6e6b80] whitespace-nowrap">
                      {new Date(l.createdAt).toLocaleTimeString('en-IN')}
                    </td>
                    <td className="py-2 px-2 whitespace-nowrap">
                      <span
                        className={`px-2 py-0.5 rounded-full text-[10px] font-sans font-bold ${
                          l.source === 'ANDROID_APP'
                            ? 'bg-[#dcfce7] text-[#15803D]'
                            : l.source === 'WEBSITE'
                              ? 'bg-[#eff6ff] text-[#2563eb]'
                              : 'bg-[#f3efff] text-[#5B21B6]'
                        }`}
                      >
                        {l.source}
                      </span>
                    </td>
                    <td className="py-2 px-2">
                      <span
                        className={`px-2 py-0.5 rounded-full text-[10px] font-sans font-bold ${
                          l.level === 'ERROR'
                            ? 'bg-[#fee2e2] text-[#B91C1C]'
                            : l.level === 'WARN'
                              ? 'bg-[#fef3c7] text-[#C2410C]'
                              : 'bg-[#f1f5f9] text-[#475569]'
                        }`}
                      >
                        {l.level}
                      </span>
                    </td>
                    <td className="py-2 px-2 text-[#17132B] font-semibold">
                      {l.method} {l.path}
                    </td>
                    <td className="py-2 px-2 text-[#4b4760]">
                      {l.statusCode} {l.durationMs > 0 ? `(${l.durationMs}ms)` : ''}
                    </td>
                    <td className="py-2 px-2 text-[#6e6b80]">{l.ipAddress || '-'}</td>
                    <td className="py-2 pl-2 text-[#4b4760] font-sans max-w-xs truncate">
                      {l.message || '-'}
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
