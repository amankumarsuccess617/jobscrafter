'use client';

import { Suspense, useEffect, useMemo, useState } from 'react';
import Link from 'next/link';
import { useSearchParams } from 'next/navigation';
import {
  Search,
  MapPin,
  Briefcase,
  SlidersHorizontal,
  ChevronRight,
  X,
  Wallet,
  Building2,
} from 'lucide-react';
import { Navbar } from '@/components/Navbar';
import { Footer } from '@/components/Footer';
import { useStore } from '@/lib/store';
import { api } from '@/lib/api';

function JobsContent() {
  const params = useSearchParams();
  const { jobs } = useStore();

  const [query, setQuery] = useState(params.get('q') || '');
  const [city, setCity] = useState(params.get('city') || '');
  const [masterCities, setMasterCities] = useState<string[]>([
    'Patna',
    'Gaya',
    'Muzaffarpur',
    'New Delhi',
    'Noida',
    'Mumbai',
    'Bengaluru',
  ]);
  const [experience, setExperience] = useState('');
  const [jobType, setJobType] = useState('');
  const [minSalary, setMinSalary] = useState<number>(0);
  const [sortBy, setSortBy] = useState<'newest' | 'salary'>('newest');
  const [showFilterModal, setShowFilterModal] = useState(false);

  useEffect(() => {
    api
      .getMasterLocations()
      .then((res) => {
        if (res.cities && res.cities.length > 0) setMasterCities(res.cities);
      })
      .catch(() => {});
  }, []);

  const extractMinSalary = (sal: string) => {
    const m = sal.replace(/,/g, '').match(/\d{4,6}/);
    return m ? Number(m[0]) : 0;
  };

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase();
    const c = city.trim().toLowerCase();
    const list = jobs.filter((j) => {
      if (j.status !== 'Active') return false;
      if (
        q &&
        !`${j.title} ${j.company} ${j.category} ${j.location}`.toLowerCase().includes(q)
      ) {
        return false;
      }
      if (c && !`${j.city} ${j.location}`.toLowerCase().includes(c)) return false;
      if (experience && j.experience.toLowerCase() !== experience.toLowerCase()) return false;
      if (jobType && j.jobType.toLowerCase() !== jobType.toLowerCase()) return false;
      if (minSalary > 0 && extractMinSalary(j.salary) < minSalary) return false;
      return true;
    });
    if (sortBy === 'salary') {
      return [...list].sort((a, b) => extractMinSalary(b.salary) - extractMinSalary(a.salary));
    }
    return list;
  }, [jobs, query, city, experience, jobType, minSalary, sortBy]);

  const activeFilterCount = [experience, jobType, minSalary > 0 ? 'sal' : '', city].filter(
    Boolean,
  ).length;

  const clearFilters = () => {
    setExperience('');
    setJobType('');
    setMinSalary(0);
    setCity('');
    setQuery('');
  };

  return (
    <div className="min-h-screen bg-[#f5f3fb] flex flex-col">
      <Navbar portal="candidate" />

      <div className="max-w-5xl w-full mx-auto px-4 sm:px-6 py-4 sm:py-6 flex-1">
        {/* Candidate City-First Selector + Search Bar */}
        <div className="bg-white rounded-2xl border border-[#eae6f4] p-2 shadow-xs flex flex-col sm:flex-row items-stretch sm:items-center gap-2">
          <div className="flex items-center gap-1.5 px-2.5 py-1.5 rounded-xl bg-[#f5f2fc] border border-[#e6def8] shrink-0">
            <MapPin className="w-4 h-4 text-[#6b21d6] shrink-0" />
            <select
              value={city}
              onChange={(e) => setCity(e.target.value)}
              className="text-[12.5px] font-semibold text-[#161326] bg-transparent outline-none cursor-pointer"
            >
              <option value="">All Cities (Select City First)</option>
              {masterCities.map((c) => (
                <option key={c} value={c}>
                  {c}
                </option>
              ))}
            </select>
          </div>
          <div className="flex items-center gap-2 flex-1 min-w-0 px-1">
            <Search className="w-4 h-4 text-[#6e6b80] shrink-0" />
            <input
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              placeholder="Search job title, company, or role..."
              className="flex-1 min-w-0 py-1.5 text-[13px] text-[#161326] outline-none"
            />
            {query && (
              <button
                type="button"
                onClick={() => setQuery('')}
                className="p-1 text-[#6e6b80] cursor-pointer"
              >
                <X className="w-3.5 h-3.5" />
              </button>
            )}
          </div>
        </div>

        {/* Sleek Horizontal Scrollable Pill Filter Strip (Exact Apna-Style Mobile UX) */}
        <div className="mt-3 flex items-center gap-2 overflow-x-auto pb-1 no-scrollbar">
          <button
            type="button"
            onClick={() => setShowFilterModal(true)}
            className={`shrink-0 h-9 px-3 rounded-full border text-[12px] font-bold inline-flex items-center gap-1.5 cursor-pointer transition ${
              activeFilterCount > 0
                ? 'border-[#6b21d6] bg-[#f3eeff] text-[#5b1bc4]'
                : 'border-[#e2dff0] bg-white text-[#161326]'
            }`}
          >
            <SlidersHorizontal className="w-3.5 h-3.5" />
            {activeFilterCount > 0 && <span>{activeFilterCount}</span>}
          </button>

          {/* Experience Pill */}
          <select
            value={experience}
            onChange={(e) => setExperience(e.target.value)}
            className={`shrink-0 h-9 px-3 rounded-full border text-[12px] font-semibold outline-none cursor-pointer ${
              experience
                ? 'border-[#6b21d6] bg-[#f3eeff] text-[#5b1bc4]'
                : 'border-[#e2dff0] bg-white text-[#161326]'
            }`}
          >
            <option value="">Experience</option>
            <option value="Fresher">Fresher</option>
            <option value="1-3 Years">1-3 Years</option>
            <option value="3+ Years">3+ Years</option>
          </select>

          {/* Job Type Pill */}
          <select
            value={jobType}
            onChange={(e) => setJobType(e.target.value)}
            className={`shrink-0 h-9 px-3 rounded-full border text-[12px] font-semibold outline-none cursor-pointer ${
              jobType
                ? 'border-[#6b21d6] bg-[#f3eeff] text-[#5b1bc4]'
                : 'border-[#e2dff0] bg-white text-[#161326]'
            }`}
          >
            <option value="">Job Type</option>
            <option value="Full-time">Full-time</option>
            <option value="Part-time">Part-time</option>
            <option value="Contract">Contract</option>
            <option value="Internship">Internship</option>
          </select>

          {/* Salary Pill */}
          <select
            value={minSalary}
            onChange={(e) => setMinSalary(Number(e.target.value))}
            className={`shrink-0 h-9 px-3 rounded-full border text-[12px] font-semibold outline-none cursor-pointer ${
              minSalary > 0
                ? 'border-[#6b21d6] bg-[#f3eeff] text-[#5b1bc4]'
                : 'border-[#e2dff0] bg-white text-[#161326]'
            }`}
          >
            <option value={0}>Salary</option>
            <option value={10000}>₹10,000+</option>
            <option value={15000}>₹15,000+</option>
            <option value={20000}>₹20,000+</option>
            <option value={30000}>₹30,000+</option>
          </select>

          {/* City Pill */}
          <select
            value={city}
            onChange={(e) => setCity(e.target.value)}
            className={`shrink-0 h-9 px-3 rounded-full border text-[12px] font-semibold outline-none cursor-pointer ${
              city
                ? 'border-[#6b21d6] bg-[#f3eeff] text-[#5b1bc4]'
                : 'border-[#e2dff0] bg-white text-[#161326]'
            }`}
          >
            <option value="">All Cities</option>
            <option value="Patna">Patna</option>
            <option value="Gaya">Gaya</option>
            <option value="Muzaffarpur">Muzaffarpur</option>
            <option value="Delhi">Delhi</option>
          </select>

          {activeFilterCount > 0 && (
            <button
              type="button"
              onClick={clearFilters}
              className="shrink-0 h-9 px-3 rounded-full text-[11.5px] font-bold text-[#dc2626] bg-[#fee2e2] cursor-pointer"
            >
              Clear
            </button>
          )}
        </div>

        {/* Count + Sort Bar */}
        <div className="mt-3.5 mb-3 flex items-center justify-between text-[12px]">
          <p className="font-bold text-[#161326]">{filtered.length} search results</p>
          <div className="flex items-center gap-1.5 text-[#6e6b80]">
            <span>Sort:</span>
            <select
              value={sortBy}
              onChange={(e) => setSortBy(e.target.value as 'newest' | 'salary')}
              className="bg-white border border-[#eae6f4] rounded-lg px-2 py-1 text-[11.5px] font-semibold text-[#161326] outline-none"
            >
              <option value="newest">Newest</option>
              <option value="salary">Highest Salary</option>
            </select>
          </div>
        </div>

        {/* Crisp Mobile-First Job Cards */}
        {filtered.length === 0 ? (
          <div className="bg-white rounded-2xl border border-[#eae6f4] p-8 text-center">
            <p className="text-[14px] font-bold text-[#161326]">No matching jobs found</p>
            <p className="text-[12px] text-[#6e6b80] mt-1">
              Try clearing filters or searching another role.
            </p>
            <button
              type="button"
              onClick={clearFilters}
              className="mt-3 px-4 py-2 rounded-xl bg-[#6b21d6] text-white text-[12px] font-bold cursor-pointer"
            >
              Reset All Filters
            </button>
          </div>
        ) : (
          <div className="space-y-3">
            {filtered.map((job) => (
              <Link
                key={job.id}
                href={`/jobs/${job.id}`}
                className="block bg-white rounded-2xl border border-[#eae6f4] hover:border-[#6b21d6] hover:shadow-sm p-4 transition"
              >
                <div className="flex items-start justify-between gap-3">
                  <div className="flex items-start gap-3 min-w-0">
                    <div
                      className="w-11 h-11 rounded-xl flex items-center justify-center text-white font-extrabold text-xs shrink-0"
                      style={{ backgroundColor: job.logoBg }}
                    >
                      {job.logoText}
                    </div>
                    <div className="min-w-0">
                      <h2 className="text-[14.5px] font-extrabold text-[#161326] truncate">
                        {job.title}
                      </h2>
                      <p className="text-[12px] text-[#6e6b80] truncate">{job.company}</p>
                    </div>
                  </div>
                  <ChevronRight className="w-4.5 h-4.5 text-[#6b21d6] shrink-0 mt-1" />
                </div>

                <div className="mt-2.5 space-y-1 text-[12px] text-[#4b4760]">
                  <p className="flex items-center gap-1.5">
                    <MapPin className="w-3.5 h-3.5 text-[#6e6b80] shrink-0" />
                    <span>{job.location}</span>
                  </p>
                  <p className="flex items-center gap-1.5 font-bold text-[#161326]">
                    <Wallet className="w-3.5 h-3.5 text-[#6b21d6] shrink-0" />
                    <span>{job.salary}</span>
                  </p>
                </div>

                {/* Compact Tag Chips matching Apna card */}
                <div className="mt-3 flex flex-wrap gap-1.5 text-[11px] font-semibold">
                  <span className="px-2.5 py-1 rounded-md bg-[#f5f3fb] text-[#4b4760] inline-flex items-center gap-1">
                    <Building2 className="w-3 h-3" /> {job.jobType}
                  </span>
                  <span className="px-2.5 py-1 rounded-md bg-[#f5f3fb] text-[#4b4760] inline-flex items-center gap-1">
                    <Briefcase className="w-3 h-3" /> {job.experience}
                  </span>
                  <span className="px-2.5 py-1 rounded-md bg-[#dcfce7] text-[#15803d]">
                    Hiring Now
                  </span>
                </div>
              </Link>
            ))}
          </div>
        )}
      </div>

      {/* Bottom-Sheet All Filters Modal */}
      {showFilterModal && (
        <div className="fixed inset-0 z-50 bg-black/50 flex items-end sm:items-center justify-center">
          <div className="bg-white w-full sm:max-w-md rounded-t-2xl sm:rounded-2xl p-5 space-y-4">
            <div className="flex items-center justify-between">
              <h3 className="text-[15px] font-extrabold text-[#161326]">Filter Jobs</h3>
              <button
                type="button"
                onClick={() => setShowFilterModal(false)}
                className="text-[#6e6b80] cursor-pointer"
              >
                <X className="w-4.5 h-4.5" />
              </button>
            </div>

            <div className="space-y-3 text-[12.5px]">
              <div>
                <p className="font-bold text-[#161326] mb-1.5">Experience</p>
                <div className="flex flex-wrap gap-2">
                  {['', 'Fresher', '1-3 Years', '3+ Years'].map((exp) => (
                    <button
                      key={exp || 'any'}
                      type="button"
                      onClick={() => setExperience(exp)}
                      className={`px-3 py-1.5 rounded-full border text-[12px] font-semibold cursor-pointer ${
                        experience === exp
                          ? 'border-[#6b21d6] bg-[#6b21d6] text-white'
                          : 'border-[#eae6f4] text-[#4b4760]'
                      }`}
                    >
                      {exp || 'Any Experience'}
                    </button>
                  ))}
                </div>
              </div>

              <div>
                <p className="font-bold text-[#161326] mb-1.5">Job Type</p>
                <div className="flex flex-wrap gap-2">
                  {['', 'Full-time', 'Part-time', 'Contract', 'Internship'].map((jt) => (
                    <button
                      key={jt || 'all'}
                      type="button"
                      onClick={() => setJobType(jt)}
                      className={`px-3 py-1.5 rounded-full border text-[12px] font-semibold cursor-pointer ${
                        jobType === jt
                          ? 'border-[#6b21d6] bg-[#6b21d6] text-white'
                          : 'border-[#eae6f4] text-[#4b4760]'
                      }`}
                    >
                      {jt || 'All Types'}
                    </button>
                  ))}
                </div>
              </div>

              <div>
                <p className="font-bold text-[#161326] mb-1.5">Minimum Monthly Salary</p>
                <div className="flex flex-wrap gap-2">
                  {[0, 10000, 15000, 20000, 30000].map((sal) => (
                    <button
                      key={sal}
                      type="button"
                      onClick={() => setMinSalary(sal)}
                      className={`px-3 py-1.5 rounded-full border text-[12px] font-semibold cursor-pointer ${
                        minSalary === sal
                          ? 'border-[#6b21d6] bg-[#6b21d6] text-white'
                          : 'border-[#eae6f4] text-[#4b4760]'
                      }`}
                    >
                      {sal === 0 ? 'Any Salary' : `₹${sal.toLocaleString('en-IN')}+`}
                    </button>
                  ))}
                </div>
              </div>
            </div>

            <div className="flex gap-2 pt-2">
              <button
                type="button"
                onClick={clearFilters}
                className="flex-1 py-2.5 rounded-xl border border-[#eae6f4] text-[12.5px] font-bold text-[#4b4760] cursor-pointer"
              >
                Clear All
              </button>
              <button
                type="button"
                onClick={() => setShowFilterModal(false)}
                className="flex-1 py-2.5 rounded-xl bg-[#6b21d6] text-white text-[12.5px] font-bold cursor-pointer"
              >
                Show {filtered.length} Jobs
              </button>
            </div>
          </div>
        </div>
      )}

      <Footer portal="candidate" />
    </div>
  );
}

export default function JobsPage() {
  return (
    <Suspense fallback={<div className="p-10 text-center text-sm">Loading jobs...</div>}>
      <JobsContent />
    </Suspense>
  );
}
