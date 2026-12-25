'use client';

import { useState } from 'react';
import { FileCheck2, CheckCircle2 } from 'lucide-react';
import { DashboardShell } from '@/components/DashboardShell';

export default function AdminResumeBuilderPage() {
  const [templates, setTemplates] = useState([
    { id: 'modern', name: 'Modern Violet', atsScore: '98% ATS', active: true, color: 'from-[#5B21B6] to-[#7c3aed]' },
    { id: 'corporate', name: 'Corporate Navy', atsScore: '99% ATS', active: true, color: 'from-[#1e3a8a] to-[#2563eb]' },
    { id: 'minimal', name: 'Minimal Slate', atsScore: '99% ATS', active: true, color: 'from-[#334155] to-[#475569]' },
    { id: 'creative', name: 'Emerald Creative', atsScore: '96% ATS', active: true, color: 'from-[#047857] to-[#10b981]' },
  ]);

  const toggle = (id: string) =>
    setTemplates((prev) => prev.map((t) => (t.id === id ? { ...t, active: !t.active } : t)));

  return (
    <DashboardShell portal="admin">
      <div className="space-y-4">
        <div>
          <h1 className="text-[19px] font-bold text-[#17132B] flex items-center gap-2">
            <FileCheck2 className="w-5 h-5 text-[#5B21B6]" /> Resume Builder Management
          </h1>
          <p className="text-[12px] text-[#6e6b80]">
            Manage ATS-friendly resume templates shared across Jobscrafter Website &amp; Android App
          </p>
        </div>

        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-4">
          {templates.map((t) => (
            <div key={t.id} className="jc-card bg-white rounded-2xl border border-[#e8e3f5] overflow-hidden">
              <div className={`h-32 bg-gradient-to-br ${t.color} p-4 flex flex-col justify-between text-white`}>
                <span className="self-end px-2 py-0.5 rounded-full bg-white/20 text-[10px] font-bold">
                  {t.atsScore}
                </span>
                <div>
                  <div className="w-16 h-2 rounded bg-white/80 mb-1.5" />
                  <div className="w-24 h-1.5 rounded bg-white/45" />
                </div>
              </div>
              <div className="p-4 flex items-center justify-between">
                <div>
                  <p className="text-[13.5px] font-bold text-[#17132B]">{t.name}</p>
                  <p className="text-[11px] text-[#15803D] font-semibold flex items-center gap-1 mt-0.5">
                    <CheckCircle2 className="w-3 h-3" /> {t.active ? 'Active' : 'Retired'}
                  </p>
                </div>
                <button
                  type="button"
                  onClick={() => toggle(t.id)}
                  className={`px-3 py-1 rounded-lg text-[11px] font-semibold cursor-pointer ${
                    t.active ? 'bg-[#dcfce7] text-[#15803D]' : 'bg-[#fee2e2] text-[#B91C1C]'
                  }`}
                >
                  {t.active ? 'Active' : 'Inactive'}
                </button>
              </div>
            </div>
          ))}
        </div>
      </div>
    </DashboardShell>
  );
}
