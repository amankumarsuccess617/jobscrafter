'use client';

import { Navbar } from '@/components/Navbar';
import { Footer } from '@/components/Footer';

export default function AccountDeletionPage() {
  return (
    <div className="min-h-screen bg-[#f5f3fb] flex flex-col">
      <Navbar />
      <main className="max-w-4xl w-full mx-auto px-4 sm:px-6 py-8 flex-1">
        <div className="bg-white rounded-2xl border border-[#eae6f4] p-6 sm:p-8 space-y-5 text-[13px] text-[#374151] leading-relaxed">
          <div>
            <h1 className="text-2xl font-extrabold text-[#161326]">Account Deletion Policy</h1>
            <p className="text-[12px] text-[#6e6b80] mt-1">Effective Date: December 2026 · Jobscrafter (jobscrafter.in)</p>
          </div>
          <section className="space-y-1.5">
            <h2 className="text-[15px] font-bold text-[#161326]">1. Right to Delete Your Account</h2>
            <p>
              Both Candidates and Employers can request permanent deletion of their Jobscrafter
              account and associated personal data at any time.
            </p>
          </section>
          <section className="space-y-1.5">
            <h2 className="text-[15px] font-bold text-[#161326]">2. How to Delete Your Account</h2>
            <ul className="list-disc pl-5 space-y-1">
              <li>
                <strong>In App / Website:</strong> Sign in → Profile / Settings → Help &amp;
                Support → Submit an Account Deletion request.
              </li>
              <li>
                <strong>Via Email:</strong> Send an email from your registered email address to{' '}
                <strong>support@jobscrafter.in</strong> with subject{' '}
                <em>&ldquo;Delete My Jobscrafter Account&rdquo;</em>.
              </li>
            </ul>
          </section>
          <section className="space-y-1.5">
            <h2 className="text-[15px] font-bold text-[#161326]">3. What Data Is Deleted</h2>
            <p>
              Within <strong>7 business days</strong> of verification, we permanently erase your
              profile, resume, uploaded photos/PDFs, audio intros, public portfolio page, saved
              jobs, applications, and chat messages from our active databases. Billing invoices (for
              paid employers) are retained only as required by Indian tax regulations.
            </p>
          </section>
        </div>
      </main>
      <Footer />
    </div>
  );
}
