'use client';

import { useEffect, useState } from 'react';
import { useRouter } from 'next/navigation';
import { Check, ArrowRight } from 'lucide-react';
import { DashboardShell } from '@/components/DashboardShell';
import { ScreeningQuestionBuilder } from '@/components/ScreeningQuestionBuilder';
import { ScreeningQuestionItem } from '@/lib/hrContact';
import { useStore } from '@/lib/store';
import { api } from '@/lib/api';

export default function PostJobPage() {
  const router = useRouter();
  const { user, company } = useStore();
  const [step, setStep] = useState(0);
  const [title, setTitle] = useState('');
  const [companyType, setCompanyType] = useState('Private Limited');
  const [category, setCategory] = useState('Accountant & Finance');
  const [subCategory, setSubCategory] = useState('');
  const [country, setCountry] = useState('India');
  const [stateVal, setStateVal] = useState('Bihar');
  const [district, setDistrict] = useState('Patna');
  const [city, setCity] = useState('Patna');
  const [pincode, setPincode] = useState('800001');
  const [addressLine, setAddressLine] = useState('');
  const [masterCats, setMasterCats] = useState<
    Array<{ id: string; name: string; subCategories: string[] }>
  >([]);
  const [masterLocs, setMasterLocs] = useState<
    Array<{ country: string; state: string; district: string; city: string; pincode?: string | null }>
  >([]);

  useEffect(() => {
    const u = (user || {}) as unknown as Record<string, unknown>;
    if (u.companyType) setCompanyType(String(u.companyType));
    Promise.all([api.getMasterCategories(), api.getMasterLocations()])
      .then(([cats, locs]) => {
        setMasterCats(cats);
        if (cats.length > 0) {
          setCategory(cats[0].name);
          setSubCategory(cats[0].subCategories[0] || '');
        }
        setMasterLocs(locs.locations || []);
      })
      .catch(() => {});
  }, [user]);

  const activeCatObj = masterCats.find((c) => c.name === category);
  const location = [city, district, stateVal].filter(Boolean).join(', ');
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
  const [submitting, setSubmitting] = useState(false);
  const [errorMsg, setErrorMsg] = useState('');

  const steps = ['Job Details', 'Screening & Requirements', 'Preview'];

  const publish = async (status: 'Active' | 'Draft') => {
    setErrorMsg('');
    if (!title.trim()) {
      setErrorMsg('Please enter a Job Title before publishing.');
      setStep(0);
      return;
    }
    setSubmitting(true);
    try {
      await api.createJob({
        title: title.trim(),
        company: company.name,
        companyType,
        logoText: company.name.slice(0, 2).toUpperCase(),
        logoBg: '#2563EB',
        salary,
        country,
        state: stateVal,
        district,
        city: city || 'Patna',
        pincode,
        addressLine,
        location,
        jobType,
        experience,
        category,
        subCategory,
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
      });
      router.push('/employer/manage-jobs');
    } catch (err) {
      setErrorMsg(err instanceof Error ? err.message : 'Failed to publish job');
    } finally {
      setSubmitting(false);
    }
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
          {errorMsg && (
            <div className="px-3.5 py-2.5 rounded-xl bg-[#fef2f2] border border-[#fecaca] text-[#dc2626] text-[12px] font-semibold">
              {errorMsg}
            </div>
          )}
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
                  Company Entity Type * (No Individual)
                </label>
                <select
                  value={companyType}
                  onChange={(e) => setCompanyType(e.target.value)}
                  className="w-full px-3 py-2 text-[12.5px] rounded-lg border border-[#eae6f4] bg-white font-semibold"
                >
                  {['Proprietorship', 'Private Limited', 'LLP', 'NGO'].map((ct) => (
                    <option key={ct}>{ct}</option>
                  ))}
                </select>
              </div>
              <div>
                <label className="block text-[11.5px] font-semibold text-[#4b4760] mb-1">
                  Job Category * (Admin Managed)
                </label>
                <select
                  value={category}
                  onChange={(e) => {
                    const next = e.target.value;
                    setCategory(next);
                    const found = masterCats.find((c) => c.name === next);
                    setSubCategory(found?.subCategories[0] || '');
                  }}
                  className="w-full px-3 py-2 text-[12.5px] rounded-lg border border-[#eae6f4] bg-white"
                >
                  {(masterCats.length > 0
                    ? masterCats.map((c) => c.name)
                    : ['Accountant & Finance', 'Back Office & Data Entry', 'Delivery & Logistics', 'Sales & Marketing', 'IT & Software']
                  ).map((c) => (
                    <option key={c}>{c}</option>
                  ))}
                </select>
              </div>
              <div>
                <label className="block text-[11.5px] font-semibold text-[#4b4760] mb-1">
                  Sub-Category *
                </label>
                <select
                  value={subCategory}
                  onChange={(e) => setSubCategory(e.target.value)}
                  className="w-full px-3 py-2 text-[12.5px] rounded-lg border border-[#eae6f4] bg-white"
                >
                  {(activeCatObj?.subCategories || ['General']).map((sc) => (
                    <option key={sc}>{sc}</option>
                  ))}
                </select>
              </div>
              <div>
                <label className="block text-[11.5px] font-semibold text-[#4b4760] mb-1">
                  Country *
                </label>
                <select
                  value={country}
                  onChange={(e) => setCountry(e.target.value)}
                  className="w-full px-3 py-2 text-[12.5px] rounded-lg border border-[#eae6f4] bg-white"
                >
                  {Array.from(new Set(['India', ...masterLocs.map((l) => l.country)])).map((c) => (
                    <option key={c}>{c}</option>
                  ))}
                </select>
              </div>
              <div>
                <label className="block text-[11.5px] font-semibold text-[#4b4760] mb-1">
                  State *
                </label>
                <select
                  value={stateVal}
                  onChange={(e) => {
                    const st = e.target.value;
                    setStateVal(st);
                    const first = masterLocs.find((l) => l.state === st);
                    if (first) {
                      setDistrict(first.district);
                      setCity(first.city);
                      if (first.pincode) setPincode(first.pincode);
                    }
                  }}
                  className="w-full px-3 py-2 text-[12.5px] rounded-lg border border-[#eae6f4] bg-white"
                >
                  {Array.from(
                    new Set([
                      stateVal,
                      ...masterLocs.filter((l) => l.country === country).map((l) => l.state),
                    ]),
                  ).map((st) => (
                    <option key={st}>{st}</option>
                  ))}
                </select>
              </div>
              <div>
                <label className="block text-[11.5px] font-semibold text-[#4b4760] mb-1">
                  District *
                </label>
                <select
                  value={district}
                  onChange={(e) => {
                    const d = e.target.value;
                    setDistrict(d);
                    const first = masterLocs.find((l) => l.state === stateVal && l.district === d);
                    if (first) {
                      setCity(first.city);
                      if (first.pincode) setPincode(first.pincode);
                    }
                  }}
                  className="w-full px-3 py-2 text-[12.5px] rounded-lg border border-[#eae6f4] bg-white"
                >
                  {Array.from(
                    new Set([
                      district,
                      ...masterLocs.filter((l) => l.state === stateVal).map((l) => l.district),
                    ]),
                  ).map((d) => (
                    <option key={d}>{d}</option>
                  ))}
                </select>
              </div>
              <div>
                <label className="block text-[11.5px] font-semibold text-[#4b4760] mb-1">
                  City *
                </label>
                <input
                  value={city}
                  onChange={(e) => setCity(e.target.value)}
                  className="w-full px-3 py-2 text-[12.5px] rounded-lg border border-[#eae6f4]"
                />
              </div>
              <div>
                <label className="block text-[11.5px] font-semibold text-[#4b4760] mb-1">
                  Pin Code
                </label>
                <input
                  value={pincode}
                  onChange={(e) => setPincode(e.target.value)}
                  placeholder="800001"
                  className="w-full px-3 py-2 text-[12.5px] rounded-lg border border-[#eae6f4]"
                />
              </div>
              <div className="sm:col-span-2">
                <label className="block text-[11.5px] font-semibold text-[#4b4760] mb-1">
                  Full Job Street / Landmark Address
                </label>
                <input
                  value={addressLine}
                  onChange={(e) => setAddressLine(e.target.value)}
                  placeholder="e.g. Fraser Road, Near Dakbunglow Chauraha"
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
              disabled={submitting}
              onClick={() => (step < 2 ? setStep(step + 1) : publish('Active'))}
              className="px-5 py-2 rounded-xl bg-[#6b21d6] hover:bg-[#4c1d95] disabled:opacity-60 text-white text-[12.5px] font-semibold flex items-center gap-1.5 cursor-pointer"
            >
              {step < 2 ? (
                <>
                  Next <ArrowRight className="w-4 h-4" />
                </>
              ) : submitting ? (
                'Publishing...'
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
