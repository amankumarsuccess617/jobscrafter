'use client';

import Link from 'next/link';
import { Receipt, Printer, CreditCard } from 'lucide-react';
import { DashboardShell } from '@/components/DashboardShell';
import { useStore } from '@/lib/store';

export default function EmployerInvoicesPage() {
  const { user, company } = useStore();
  const ext = (user || {}) as unknown as Record<string, unknown>;
  const plan = String(ext.hiringPlan || company.plan || 'Free');
  const freeCredits = Number(ext.freeJobCredits ?? 2);
  const paidCredits = Number(ext.paidJobCredits ?? 0);

  return (
    <DashboardShell portal="employer">
      <div className="space-y-4">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2">
          <div>
            <h1 className="text-[19px] font-bold text-[#17132B] flex items-center gap-2">
              <Receipt className="w-5 h-5 text-[#5B21B6]" /> Payment History &amp; Invoices
            </h1>
            <p className="text-[12px] text-[#6e6b80]">
              View your active subscription, remaining job credits, and GST billing records
            </p>
          </div>
          <Link
            href="/employer/pricing"
            className="px-3.5 py-2 rounded-xl bg-[#5B21B6] text-white text-[12px] font-semibold inline-flex items-center gap-1.5 self-start"
          >
            <CreditCard className="w-3.5 h-3.5" /> Upgrade Plan
          </Link>
        </div>

        <div className="grid sm:grid-cols-3 gap-3.5">
          <div className="bg-white rounded-2xl border border-[#e8e3f5] p-4">
            <p className="text-[11.5px] font-semibold text-[#6e6b80]">Current Plan</p>
            <p className="text-xl font-bold text-[#5B21B6] mt-1">{plan}</p>
          </div>
          <div className="bg-white rounded-2xl border border-[#e8e3f5] p-4">
            <p className="text-[11.5px] font-semibold text-[#6e6b80]">Free Job Credits Left</p>
            <p className="text-xl font-bold text-[#17132B] mt-1">{freeCredits}</p>
          </div>
          <div className="bg-white rounded-2xl border border-[#e8e3f5] p-4">
            <p className="text-[11.5px] font-semibold text-[#6e6b80]">Paid Boosted Credits</p>
            <p className="text-xl font-bold text-[#15803D] mt-1">{paidCredits}</p>
          </div>
        </div>

        <div className="bg-white rounded-2xl border border-[#e8e3f5] p-4 overflow-x-auto">
          <table className="w-full text-left text-[12px]">
            <thead>
              <tr className="border-b border-[#f0ecf9] text-[#6e6b80]">
                <th className="py-2 pr-3 font-semibold">Invoice No.</th>
                <th className="py-2 px-3 font-semibold">Plan / Entitlement</th>
                <th className="py-2 px-3 font-semibold">Amount</th>
                <th className="py-2 px-3 font-semibold">Status</th>
                <th className="py-2 pl-3 text-right font-semibold">Receipt</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-[#f5f2fc]">
              <tr>
                <td className="py-3 pr-3 font-mono font-semibold text-[#17132B]">
                  INV-JC-{new Date().getFullYear()}-001
                </td>
                <td className="py-3 px-3 font-medium text-[#4b4760]">
                  {plan} ({freeCredits} Free / {paidCredits} Paid Credits)
                </td>
                <td className="py-3 px-3 font-bold text-[#17132B]">
                  {plan === 'Free' ? '₹0' : 'Paid'}
                </td>
                <td className="py-3 px-3">
                  <span className="px-2.5 py-0.5 rounded-full bg-[#dcfce7] text-[#15803D] text-[10.5px] font-bold">
                    Active
                  </span>
                </td>
                <td className="py-3 pl-3 text-right">
                  <button
                    type="button"
                    onClick={() => window.print()}
                    className="px-2.5 py-1 rounded-lg bg-[#f3efff] text-[#5B21B6] text-[11px] font-semibold inline-flex items-center gap-1 cursor-pointer"
                  >
                    <Printer className="w-3 h-3" /> Print
                  </button>
                </td>
              </tr>
            </tbody>
          </table>
        </div>
      </div>
    </DashboardShell>
  );
}
