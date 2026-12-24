'use client';

import { Navbar } from '@/components/Navbar';
import { Footer } from '@/components/Footer';

export default function PrivacyPolicyPage() {
  return (
    <div className="min-h-screen bg-[#f5f3fb] flex flex-col">
      <Navbar />
      <main className="max-w-4xl w-full mx-auto px-4 sm:px-6 py-8 flex-1">
        <div className="bg-white rounded-2xl border border-[#eae6f4] p-6 sm:p-8 space-y-5 text-[13px] text-[#374151] leading-relaxed">
          <div>
            <h1 className="text-2xl font-extrabold text-[#161326]">Privacy Policy</h1>
            <p className="text-[12px] text-[#6e6b80] mt-1">Effective Date: December 2026 · Jobscrafter (jobscrafter.in)</p>
          </div>
          <section className="space-y-1.5">
            <h2 className="text-[15px] font-bold text-[#161326]">1. Information We Collect</h2>
            <p>
              We collect information you provide directly when creating an account, building a
              resume, applying for jobs, or posting vacancies — including your name, email address,
              mobile number, location, education, work experience, profile photo, optional audio
              intro, and company details.
            </p>
          </section>
          <section className="space-y-1.5">
            <h2 className="text-[15px] font-bold text-[#161326]">2. How We Use Your Information</h2>
            <p>
              Your data is used strictly to match candidates with verified employers, calculate ATS
              resume match scores, send transactional emails (OTP, login alerts, shortlist &amp;
              interview notifications), and enable optional public shareable portfolios that you can
              enable or disable at any time.
            </p>
          </section>
          <section className="space-y-1.5">
            <h2 className="text-[15px] font-bold text-[#161326]">3. Sharing &amp; Visibility</h2>
            <p>
              We never sell candidate phone numbers or personal data to third-party brokers. Your
              resume and contact details are shared only with employers whose jobs you apply to or
              if you explicitly enable your public shareable profile.
            </p>
          </section>
          <section className="space-y-1.5">
            <h2 className="text-[15px] font-bold text-[#161326]">4. Contact</h2>
            <p>
              For any privacy questions, email us at <strong>support@jobscrafter.in</strong>.
            </p>
          </section>
        </div>
      </main>
      <Footer />
    </div>
  );
}
