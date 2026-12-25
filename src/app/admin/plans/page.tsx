'use client';

import { useEffect, useState } from 'react';
import Link from 'next/link';
import { CreditCard, CheckCircle2, Settings } from 'lucide-react';
import { DashboardShell } from '@/components/DashboardShell';
import { api } from '@/lib/api';

interface PlanRow {
  id: string;
  name: string;
  price: number;
  credits: number;
  badge: string;
}

export default function AdminPlansPage() {
  const [freeCredits, setFreeCredits] = useState(2);
  const [plans, setPlans] = useState<PlanRow[]>([]);

  useEffect(() => {
    api
      .getPlans()
      .then((res) => {
        setFreeCredits(res.freeJobCreditsDefault ?? 2);
        setPlans(res.plans || []);
      })
      .catch(() => {});
  }, []);

  return (
    <DashboardShell portal="admin">
      <div className="space-y-4">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2">
          <div>
            <h1 className="text-[19px] font-bold text-[#17132B] flex items-center gap-2">
              <CreditCard className="w-5 h-5 text-[#5B21B6]" /> Plans &amp; Pricing
            </h1>
            <p className="text-[12px] text-[#6e6b80]">
              Manage subscription plans, pricing (starts ₹249), and job post credit limits
            </p>
          </div>
          <Link
            href="/admin/settings"
            className="px-3.5 py-2 rounded-xl bg-[#5B21B6] text-white text-[12px] font-semibold inline-flex items-center gap-1.5 self-start"
          >
            <Settings className="w-3.5 h-3.5" /> Edit Prices &amp; Job Limits
          </Link>
        </div>

        <div className="bg-white rounded-2xl border border-[#e8e3f5] p-4 overflow-x-auto">
          <table className="w-full text-left text-[12.5px]">
            <thead>
              <tr className="border-b border-[#f0ecf9] text-[#6e6b80]">
                <th className="py-2.5 pr-3 font-semibold">Plan Name</th>
                <th className="py-2.5 px-3 font-semibold">Job Posts Allowed</th>
                <th className="py-2.5 px-3 font-semibold">Visibility</th>
                <th className="py-2.5 px-3 font-semibold">Price</th>
                <th className="py-2.5 pl-3 text-right font-semibold">Status</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-[#f5f2fc]">
              <tr>
                <td className="py-3 pr-3 font-bold text-[#17132B]">Free Onboarding Pack</td>
                <td className="py-3 px-3 font-semibold">{freeCredits} Free Jobs</td>
                <td className="py-3 px-3 text-[#6e6b80]">Standard (1x)</td>
                <td className="py-3 px-3 font-bold text-[#17132B]">₹0</td>
                <td className="py-3 pl-3 text-right">
                  <span className="px-2.5 py-0.5 rounded-full bg-[#dcfce7] text-[#15803D] text-[11px] font-bold inline-flex items-center gap-1">
                    <CheckCircle2 className="w-3 h-3" /> Active
                  </span>
                </td>
              </tr>
              {plans.map((p) => (
                <tr key={p.id}>
                  <td className="py-3 pr-3 font-bold text-[#17132B]">{p.name}</td>
                  <td className="py-3 px-3 font-semibold text-[#5B21B6]">{p.credits} Paid Jobs</td>
                  <td className="py-3 px-3 text-[#4b4760]">Boosted (5x Top Feed)</td>
                  <td className="py-3 px-3 font-bold text-[#17132B]">₹{p.price}</td>
                  <td className="py-3 pl-3 text-right">
                    <span className="px-2.5 py-0.5 rounded-full bg-[#dcfce7] text-[#15803D] text-[11px] font-bold inline-flex items-center gap-1">
                      <CheckCircle2 className="w-3 h-3" /> Active
                    </span>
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
