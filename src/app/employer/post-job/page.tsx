'use client';

import { useState } from 'react';
import { useRouter } from 'next/navigation';
import { Check, ArrowRight } from 'lucide-react';
import { DashboardShell } from '@/components/DashboardShell';
import { ScreeningQuestionBuilder } from '@/components/ScreeningQuestionBuilder';
import { ScreeningQuestionItem } from '@/lib/hrContact';
import { useStore } from '@/lib/store';

export default function PostJobPage() {
  const router = useRouter();
  const { company, postJob } = useStore();
  const [step, setStep] = useState(0);
  const [title, setTitle] = useState('');
  const [category, setCategory] = useState('Accountant');
  const [location, setLocation] = useState('Patna, Bihar');
  const [jobType, setJobType] = useState('Full-time');
  const [salary, setSalary] = useState('₹15,000 – ₹28,000 / month');
  const [experience, setExperience] = useState('1-3 Years');
  const [education, setEducation] = useState('12th Pass / Graduate');
  const [shiftTiming, setShiftTiming] = useState('10:00 AM – 06:30 PM | 6 days working');
  const [vacancies, setVacancies] = useState('5');
  const [hrPhone, setHrPhone] = useState('');
  const [hrWhatsapp, setHrWhatsapp] = useState('');
  const [screeningQuestions, setScreeningQuestions] = useState<ScreeningQuestionItem[]>([]);
  const [description, setDescription] = useState(
    'Manage day-to-day operations, maintain accurate records, and coordinate with the team.',
  );

  const steps = ['Job Details', 'Screening & Requirements', 'Preview'];

  const publish = (status: 'Active' | 'Draft') => {
    postJob({
      title: title.trim() || 'Untitled Job',
      company: company.name,
      logoText: company.name.slice(0, 2).toUpperCase(),
      logoBg: '#2563EB',
      salary,
      city: location.split(',')[0].trim() || 'Patna',
      location,
      jobType,
      experience,
      category,
      vacancies: Number(vacancies) || 5,
      status,
      description: [description],
      requirements: [
        `Minimum Education: ${education}`,
        `Shift / Timings: ${shiftTiming}`,
        'Good communication & punctuality.',
      ],
      ...(hrPhone ? { hrPhone } : {}),
      ...(hrWhatsapp ? { hrWhatsapp } : {}),
      ...(screeningQuestions.length > 0 ? { screeningQuestions } : {}),
    } as Parameters<typeof postJob>[0]);
    router.push('/employer/manage-jobs');
  };

  return (
    <DashboardShell portal="employer">
      <div className="jc-fade-up bg-white rounded-2xl border border-[#eae6f4] p-5">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2">
          <div>
            <h1 className="text-[18px] font-bold text-[#161326]">Post a New Job</h1>
            <p className="text-[12px] text-[#6e6b80]">
              Add Naukri / WorkIndia style screening questions (Checkbox, Radio, Yes/No, Text)
            </p>
          </div>
        </div>

        {/* 3-Step Stepper */}
        <div className="mt-4 flex items-center gap-3 pb-4 border-b border-[#eae6f4]">
          {steps.map((s, i) => (
            <div key={s} className="flex items-center gap-2 flex-1">
              <button
                type="button"
                onClick={() => setStep(i)}
                className={`w-6 h-6 rounded-full flex items-center justify-center text-[11px] font-bold cursor-pointer ${
                  i <= step ? 'bg-[#6b21d6] text-white' : 'bg-[#f3eeff] text-[#6e6b80]'
                }`}
              >
                {i < step ? <Check className="w-3.5 h-3.5" /> : i + 1}
              </button>
              <span
                className={`text-[12px] font-semibold ${
                  i <= step ? 'text-[#6b21d6]' : 'text-[#6e6b80]'
                }`}
              >
                {s}
              </span>
              {i < steps.length - 1 && <div className="flex-1 h-0.5 bg-[#eae6f4]" />}
            </div>
          ))}
        </div>

        <div className="mt-4 max-w-3xl space-y-4">
          {step === 0 && (
            <div className="grid sm:grid-cols-2 gap-3.5">
              <div className="sm:col-span-2">
                <label className="block text-[11.5px] font-semibold text-[#4b4760] mb-1">
                  Job Title *
                </label>
                <input
                  value={title}
                  onChange={(e) => setTitle(e.target.value)}
                  placeholder="e.g. Senior Accountant, Back Office Executive, Delivery Partner"
                  className="w-full px-3 py-2 text-[12.5px] rounded-lg border border-[#eae6f4] outline-none focus:border-[#6b21d6]"
                />
              </div>
              <div>
                <label className="block text-[11.5px] font-semibold text-[#4b4760] mb-1">
                  Job Category *
                </label>
                <select
                  value={category}
                  onChange={(e) => setCategory(e.target.value)}
                  className="w-full px-3 py-2 text-[12.5px] rounded-lg border border-[#eae6f4]"
                >
                  {[
                    'Accountant',
                    'Back Office',
                    'Delivery',
                    'Sales',
                    'Telecaller',
                    'IT & Software',
                    'Retail',
                    'HR & Admin',
                  ].map((c) => (
                    <option key={c}>{c}</option>
                  ))}
                </select>
              </div>
              <div>
                <label className="block text-[11.5px] font-semibold text-[#4b4760] mb-1">
                  Job Location *
                </label>
                <input
                  value={location}
                  onChange={(e) => setLocation(e.target.value)}
                  className="w-full px-3 py-2 text-[12.5px] rounded-lg border border-[#eae6f4]"
                />
              </div>
              <div>
                <label className="block text-[11.5px] font-semibold text-[#4b4760] mb-1">
                  Job Type *
                </label>
                <select
                  value={jobType}
                  onChange={(e) => setJobType(e.target.value)}
                  className="w-full px-3 py-2 text-[12.5px] rounded-lg border border-[#eae6f4]"
                >
                  {['Full-time', 'Part-time', 'Work From Home', 'Contract', 'Internship'].map(
                    (t) => (
                      <option key={t}>{t}</option>
                    ),
                  )}
                </select>
              </div>
              <div>
                <label className="block text-[11.5px] font-semibold text-[#4b4760] mb-1">
                  Salary Range *
                </label>
                <input
                  value={salary}
                  onChange={(e) => setSalary(e.target.value)}
                  className="w-full px-3 py-2 text-[12.5px] rounded-lg border border-[#eae6f4]"
                />
              </div>
              <div>
                <label className="block text-[11.5px] font-semibold text-[#4b4760] mb-1">
                  HR Call Phone Number *
                </label>
                <input
                  value={hrPhone}
                  onChange={(e) => setHrPhone(e.target.value)}
                  placeholder="+91 9876543210"
                  className="w-full px-3 py-2 text-[12.5px] rounded-lg border border-[#eae6f4]"
                />
              </div>
              <div>
                <label className="block text-[11.5px] font-semibold text-[#4b4760] mb-1">
                  HR WhatsApp Number *
                </label>
                <input
                  value={hrWhatsapp}
                  onChange={(e) => setHrWhatsapp(e.target.value)}
                  placeholder="+91 9876543210"
                  className="w-full px-3 py-2 text-[12.5px] rounded-lg border border-[#eae6f4]"
                />
              </div>
            </div>
          )}

          {step === 1 && (
            <div className="space-y-4">
              <div className="grid sm:grid-cols-3 gap-3.5">
                <div>
                  <label className="block text-[11.5px] font-semibold text-[#4b4760] mb-1">
                    Experience
                  </label>
                  <select
                    value={experience}
                    onChange={(e) => setExperience(e.target.value)}
                    className="w-full px-3 py-2 text-[12.5px] rounded-lg border border-[#eae6f4]"
                  >
                    {['Fresher', '1-3 Years', '3-5 Years', '5+ Years'].map((x) => (
                      <option key={x}>{x}</option>
                    ))}
                  </select>
                </div>
                <div>
                  <label className="block text-[11.5px] font-semibold text-[#4b4760] mb-1">
                    Min. Qualification
                  </label>
                  <input
                    value={education}
                    onChange={(e) => setEducation(e.target.value)}
                    className="w-full px-3 py-2 text-[12.5px] rounded-lg border border-[#eae6f4]"
                  />
                </div>
                <div>
                  <label className="block text-[11.5px] font-semibold text-[#4b4760] mb-1">
                    Vacancies
                  </label>
                  <input
                    type="number"
                    value={vacancies}
                    onChange={(e) => setVacancies(e.target.value)}
                    className="w-full px-3 py-2 text-[12.5px] rounded-lg border border-[#eae6f4]"
                  />
                </div>
                <div className="sm:col-span-3">
                  <label className="block text-[11.5px] font-semibold text-[#4b4760] mb-1">
                    Shift &amp; Working Days
                  </label>
                  <input
                    value={shiftTiming}
                    onChange={(e) => setShiftTiming(e.target.value)}
                    className="w-full px-3 py-2 text-[12.5px] rounded-lg border border-[#eae6f4]"
                  />
                </div>
                <div className="sm:col-span-3">
                  <label className="block text-[11.5px] font-semibold text-[#4b4760] mb-1">
                    Job Description
                  </label>
                  <textarea
                    rows={3}
                    value={description}
                    onChange={(e) => setDescription(e.target.value)}
                    className="w-full px-3 py-2 text-[12.5px] rounded-lg border border-[#eae6f4]"
                  />
                </div>
              </div>

              <ScreeningQuestionBuilder
                questions={screeningQuestions}
                onChange={setScreeningQuestions}
              />
            </div>
          )}

          {step === 2 && (
            <div className="p-4 rounded-xl bg-[#f7f5fc] border border-[#eae6f4] text-[12.5px] space-y-2">
              <p className="text-[15px] font-bold text-[#161326]">{title || 'Untitled Job'}</p>
              <p className="text-[#6e6b80]">
                {company.name} • {location} • {jobType} • {experience}
              </p>
              <p className="font-bold text-[#6b21d6]">{salary}</p>
              <p className="text-[#4b4760] pt-1">{description}</p>
              <p className="text-[11.5px] text-[#6e6b80] pt-1">
                Screening Questions configured: <strong>{screeningQuestions.length}</strong>
              </p>
            </div>
          )}

          <div className="flex justify-end gap-2.5 pt-3 border-t border-[#eae6f4]">
            <button
              type="button"
              onClick={() => (step === 0 ? publish('Draft') : setStep(step - 1))}
              className="px-4 py-2 rounded-xl border border-[#eae6f4] text-[12.5px] font-semibold text-[#4b4760] hover:bg-[#f7f5fc] cursor-pointer"
            >
              {step === 0 ? 'Save as Draft' : 'Back'}
            </button>
            <button
              type="button"
              onClick={() => (step < 2 ? setStep(step + 1) : publish('Active'))}
              className="px-5 py-2 rounded-xl bg-[#6b21d6] hover:bg-[#4c1d95] text-white text-[12.5px] font-semibold flex items-center gap-1.5 cursor-pointer"
            >
              {step < 2 ? (
                <>
                  Next <ArrowRight className="w-4 h-4" />
                </>
              ) : (
                'Publish Job'
              )}
            </button>
          </div>
        </div>
      </div>
    </DashboardShell>
  );
}
