'use client';

import { Navbar } from '@/components/Navbar';
import { Footer } from '@/components/Footer';

export default function RefundPolicyPage() {
  return (
    <div className="min-h-screen bg-[#f5f3fb] flex flex-col">
      <Navbar />
      <main className="max-w-4xl w-full mx-auto px-4 sm:px-6 py-8 flex-1">
        <div className="bg-white rounded-2xl border border-[#eae6f4] p-6 sm:p-8 space-y-5 text-[13px] text-[#374151] leading-relaxed">
          <div>
            <h1 className="text-2xl font-extrabold text-[#161326]">Refund &amp; Cancellation Policy</h1>
            <p className="text-[12px] text-[#6e6b80] mt-1">Effective Date: December 2026 · Jobscrafter (jobscrafter.in)</p>
          </div>
          <section className="space-y-1.5">
            <h2 className="text-[15px] font-bold text-[#161326]">1. 100% Free for Job Seekers</h2>
            <p>
              Jobscrafter does not charge job seekers any registration, application, resume, or
              interview fee. If anyone demands money on our behalf, please report immediately to{' '}
              <strong>support@jobscrafter.in</strong>.
            </p>
          </section>
          <section className="space-y-1.5">
            <h2 className="text-[15px] font-bold text-[#161326]">2. Employer Paid Plans &amp; Credits</h2>
            <p>
              Every verified employer receives 2 free job post credits to evaluate the platform
              before purchasing a paid plan (starting ₹249). Paid job credits once used to publish a
              boosted job are non-refundable.
            </p>
          </section>
          <section className="space-y-1.5">
            <h2 className="text-[15px] font-bold text-[#161326]">3. Eligible Refunds</h2>
            <p>
              Unused paid plan packs or duplicate/accidental billing transactions are eligible for a
              full refund within <strong>7 days</strong> of purchase. Approved refunds are processed
              back to the original payment method within 5–7 business days.
            </p>
          </section>
          <section className="space-y-1.5">
            <h2 className="text-[15px] font-bold text-[#161326]">4. How to Request a Refund</h2>
            <p>
              Email <strong>support@jobscrafter.in</strong> with your registered employer email and
              transaction ID.
            </p>
          </section>
        </div>
      </main>
      <Footer />
    </div>
  );
}
