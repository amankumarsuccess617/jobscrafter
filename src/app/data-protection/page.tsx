'use client';

import { Navbar } from '@/components/Navbar';
import { Footer } from '@/components/Footer';

export default function DataProtectionPage() {
  return (
    <div className="min-h-screen bg-[#f5f3fb] flex flex-col">
      <Navbar />
      <main className="max-w-4xl w-full mx-auto px-4 sm:px-6 py-8 flex-1">
        <div className="bg-white rounded-2xl border border-[#eae6f4] p-6 sm:p-8 space-y-5 text-[13px] text-[#374151] leading-relaxed">
          <div>
            <h1 className="text-2xl font-extrabold text-[#161326]">Data Protection Policy</h1>
            <p className="text-[12px] text-[#6e6b80] mt-1">Effective Date: December 2026 · Jobscrafter (jobscrafter.in)</p>
          </div>
          <section className="space-y-1.5">
            <h2 className="text-[15px] font-bold text-[#161326]">1. Encryption &amp; Security</h2>
            <p>
              All traffic between the Jobscrafter Website, Android Mobile App, and our backend API
              is encrypted in transit via TLS/HTTPS. Account passwords are hashed using
              industry-standard bcrypt and are never stored in plain text.
            </p>
          </section>
          <section className="space-y-1.5">
            <h2 className="text-[15px] font-bold text-[#161326]">2. Access Control &amp; Privacy Controls</h2>
            <p>
              Strict role-based access control (JWT authentication) separates Candidate, Employer,
              and internal Admin data. Both Candidates and Companies can enable or disable their
              public landing page visibility with a single click.
            </p>
          </section>
          <section className="space-y-1.5">
            <h2 className="text-[15px] font-bold text-[#161326]">3. Indian DPDP Compliance</h2>
            <p>
              We follow data minimization and purpose limitation principles aligned with India&apos;s
              Digital Personal Data Protection (DPDP) framework. You may access, correct, export, or
              erase your personal data by contacting <strong>support@jobscrafter.in</strong>.
            </p>
          </section>
        </div>
      </main>
      <Footer />
    </div>
  );
}
