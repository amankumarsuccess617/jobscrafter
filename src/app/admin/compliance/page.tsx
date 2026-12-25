'use client';

import Link from 'next/link';
import { Scale, CheckCircle2, ExternalLink } from 'lucide-react';
import { DashboardShell } from '@/components/DashboardShell';

export default function AdminCompliancePage() {
  const items = [
    {
      title: 'DPDP Act 2023 & DPDP Rules 2025 Readiness',
      desc: 'Data privacy notices, candidate PII masking by default, consent & account deletion workflow.',
      status: 'Compliant',
      href: '/data-protection',
    },
    {
      title: 'IT Act & Intermediary Guidelines Rules',
      desc: 'Prohibited content rules, candidate-fee prohibition, job reporting & moderation workflow.',
      status: 'Compliant',
      href: '/privacy-policy',
    },
    {
      title: 'CERT-In Cyber Incident & Log Retention Guidelines',
      desc: 'Append-only audit trail, synchronized UTC/IST timestamps, and actor/IP correlation.',
      status: 'Active',
      href: '/admin/audit-logs',
    },
    {
      title: 'Terms, Refund, Account Deletion & Privacy Policies',
      desc: 'Published transparent policies linked across Website footer & Android Play Store listing.',
      status: 'Published',
      href: '/account-deletion',
    },
    {
      title: 'Grievance Redressal & Support SLA (24–48h)',
      desc: 'Dedicated grievance ticket tracking, escalation workflow, and evidence retention.',
      status: 'Active',
      href: '/admin/reports',
    },
  ];

  return (
    <DashboardShell portal="admin">
      <div className="space-y-4">
        <div>
          <h1 className="text-[19px] font-bold text-[#17132B] flex items-center gap-2">
            <Scale className="w-5 h-5 text-[#5B21B6]" /> Compliance Centre (India Readiness)
          </h1>
          <p className="text-[12px] text-[#6e6b80]">
            Platform governance, DPDP privacy controls, CERT-In logging &amp; legal policy status
          </p>
        </div>

        <div className="bg-white rounded-2xl border border-[#e8e3f5] divide-y divide-[#f3efff]">
          {items.map((item) => (
            <div
              key={item.title}
              className="p-4 flex flex-col sm:flex-row sm:items-center justify-between gap-3"
            >
              <div className="flex items-start gap-3">
                <CheckCircle2 className="w-5 h-5 text-[#15803D] shrink-0 mt-0.5" />
                <div>
                  <p className="text-[13.5px] font-bold text-[#17132B]">{item.title}</p>
                  <p className="text-[12px] text-[#6e6b80] mt-0.5">{item.desc}</p>
                </div>
              </div>
              <div className="flex items-center gap-2 shrink-0">
                <span className="px-2.5 py-0.5 rounded-full bg-[#dcfce7] text-[#15803D] text-[11px] font-bold">
                  {item.status}
                </span>
                <Link
                  href={item.href}
                  className="p-1.5 rounded-lg bg-[#f3efff] text-[#5B21B6] hover:bg-[#e7dfff]"
                  title="Open"
                >
                  <ExternalLink className="w-3.5 h-3.5" />
                </Link>
              </div>
            </div>
          ))}
        </div>
      </div>
    </DashboardShell>
  );
}
