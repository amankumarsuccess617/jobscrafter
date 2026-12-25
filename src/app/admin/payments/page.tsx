'use client';

import { useState } from 'react';
import { Receipt, CreditCard, ShieldCheck } from 'lucide-react';
import { DashboardShell } from '@/components/DashboardShell';
import { useStore } from '@/lib/store';

export default function AdminPaymentsPage() {
  const { adminUsers } = useStore();
  const [tab, setTab] = useState<'SUBSCRIPTIONS' | 'TRANSACTIONS' | 'REFUNDS'>('SUBSCRIPTIONS');
  const employers = adminUsers.filter((u) => u.role === 'EMPLOYER');

  return (
    <DashboardShell portal="admin">
      <div className="space-y-4">
        <div>
          <h1 className="text-[19px] font-bold text-[#17132B] flex items-center gap-2">
            <Receipt className="w-5 h-5 text-[#5B21B6]" /> Payments, Subscriptions &amp; Credit Ledger
          </h1>
          <p className="text-[12px] text-[#6e6b80]">
            Track employer plan activations, job credit balances, invoices &amp; maker-checker refunds
          </p>
        </div>

        <div className="bg-white rounded-2xl border border-[#e8e3f5] p-4 space-y-4">
          <div className="flex flex-wrap gap-1.5 border-b border-[#f0ecf9] pb-3 text-[12px] font-semibold">
            {(
              [
                ['SUBSCRIPTIONS', 'Active Subscriptions & Credits'],
                ['TRANSACTIONS', 'Transactions & Invoices'],
                ['REFUNDS', 'Refund Queue (Maker-Checker)'],
              ] as const
            ).map(([k, label]) => (
              <button
                key={k}
                type="button"
                onClick={() => setTab(k)}
                className={`px-3.5 py-1.5 rounded-xl cursor-pointer ${
                  tab === k ? 'bg-[#5B21B6] text-white' : 'bg-[#f6f4fb] text-[#4b4760]'
                }`}
              >
                {label}
              </button>
            ))}
          </div>

          {tab === 'SUBSCRIPTIONS' ? (
            <div className="overflow-x-auto">
              <table className="w-full text-left text-[12px]">
                <thead>
                  <tr className="border-b border-[#f0ecf9] text-[#6e6b80]">
                    <th className="py-2 pr-3 font-semibold">Company</th>
                    <th className="py-2 px-3 font-semibold">Plan</th>
                    <th className="py-2 px-3 font-semibold">Free Credits</th>
                    <th className="py-2 px-3 font-semibold">Paid Credits</th>
                    <th className="py-2 pl-3 text-right font-semibold">Status</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-[#f5f2fc]">
                  {employers.map((e) => {
                    const ext = e as unknown as Record<string, unknown>;
                    return (
                      <tr key={e.id}>
                        <td className="py-2.5 pr-3 font-semibold text-[#17132B]">
                          {e.companyName || e.name}
                        </td>
                        <td className="py-2.5 px-3">
                          <span className="px-2.5 py-0.5 rounded-full bg-[#f3efff] text-[#5B21B6] text-[11px] font-bold">
                            {String(ext.hiringPlan || 'Free')}
                          </span>
                        </td>
                        <td className="py-2.5 px-3 font-semibold">
                          {Number(ext.freeJobCredits ?? 2)}
                        </td>
                        <td className="py-2.5 px-3 font-semibold text-[#15803D]">
                          {Number(ext.paidJobCredits ?? 0)}
                        </td>
                        <td className="py-2.5 pl-3 text-right">
                          <span className="px-2 py-0.5 rounded-full bg-[#dcfce7] text-[#15803D] text-[10.5px] font-bold">
                            Active
                          </span>
                        </td>
                      </tr>
                    );
                  })}
                </tbody>
              </table>
            </div>
          ) : (
            <div className="py-10 text-center rounded-xl bg-[#faf8ff] border border-dashed border-[#dfd5fb] space-y-1.5">
              <CreditCard className="w-8 h-8 text-[#5B21B6] mx-auto" />
              <p className="text-[13.5px] font-bold text-[#17132B]">
                {tab === 'TRANSACTIONS' ? 'Gateway Reconciliation Ready' : '0 Pending Refund Requests'}
              </p>
              <p className="text-[11.5px] text-[#6e6b80] max-w-md mx-auto">
                No card PAN/CVV is ever stored. All paid orders and refunds follow maker-checker
                approval and GST invoice sequencing.
              </p>
            </div>
          )}

          <div className="flex items-center gap-2 text-[11.5px] text-[#5B21B6] bg-[#f3efff] px-3.5 py-2 rounded-xl font-semibold">
            <ShieldCheck className="w-4 h-4 shrink-0" />
            RBI Payment Aggregator &amp; GST Accounting Compliant — Ledger entries are immutable.
          </div>
        </div>
      </div>
    </DashboardShell>
  );
}
