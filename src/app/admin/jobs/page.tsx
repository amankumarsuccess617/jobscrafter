'use client';

import { useState } from 'react';
import { CheckCircle2, PauseCircle, Trash2, Plus, Pencil, X } from 'lucide-react';
import { DashboardShell } from '@/components/DashboardShell';
import { ScreeningQuestionBuilder } from '@/components/ScreeningQuestionBuilder';
import { normalizeScreeningQuestions, ScreeningQuestionItem } from '@/lib/hrContact';
import { useStore } from '@/lib/store';
import { api } from '@/lib/api';

interface JobFormState {
  id?: string;
  title: string;
  company: string;
  salary: string;
  location: string;
  jobType: string;
  experience: string;
  category: string;
  vacancies: number;
  status: string;
  hrPhone: string;
  hrWhatsapp: string;
  description: string;
  requirements: string;
  isPaid: boolean;
  screeningQuestions: ScreeningQuestionItem[];
}

const EMPTY_JOB: JobFormState = {
  title: '',
  company: '',
  salary: '₹15,000 – ₹28,000 / month',
  location: 'Patna, Bihar',
  jobType: 'Full-time',
  experience: 'Fresher',
  category: 'General',
  vacancies: 5,
  status: 'Active',
  hrPhone: '+91 9876543210',
  hrWhatsapp: '+91 9876543210',
  description: 'Verified opening posted via Jobscrafter Admin.',
  requirements: '12th Pass or Graduate.\nGood communication skills.',
  isPaid: true,
  screeningQuestions: [],
};

export default function AdminJobsPage() {
  const { jobs, moderateJob, deleteJob } = useStore();
  const [modalOpen, setModalOpen] = useState(false);
  const [form, setForm] = useState<JobFormState>(EMPTY_JOB);
  const [saving, setSaving] = useState(false);
  const [notice, setNotice] = useState('');

  const openCreate = () => {
    setForm(EMPTY_JOB);
    setNotice('');
    setModalOpen(true);
  };

  const openEdit = (j: (typeof jobs)[number]) => {
    const ext = j as unknown as Record<string, unknown>;
    setForm({
      id: j.id,
      title: j.title,
      company: j.company,
      salary: j.salary,
      location: j.location,
      jobType: j.jobType,
      experience: j.experience,
      category: j.category || 'General',
      vacancies: Number(ext.vacancies ?? 5),
      status: j.status,
      hrPhone: String(ext.hrPhone || '+91 9876543210'),
      hrWhatsapp: String(ext.hrWhatsapp || ext.hrPhone || '+91 9876543210'),
      description: Array.isArray(j.description) ? j.description.join('\n') : String(j.description || ''),
      requirements: Array.isArray(j.requirements) ? j.requirements.join('\n') : String(j.requirements || ''),
      isPaid: Boolean(ext.isPaid),
      screeningQuestions: normalizeScreeningQuestions(
        ext.screeningQuestions as Array<string | ScreeningQuestionItem> | undefined,
      ),
    });
    setNotice('');
    setModalOpen(true);
  };

  const saveJob = async (e: React.FormEvent) => {
    e.preventDefault();
    setSaving(true);
    setNotice('');
    try {
      const payload = {
        title: form.title,
        company: form.company,
        salary: form.salary,
        location: form.location,
        city: form.location.split(',')[0].trim() || 'Patna',
        jobType: form.jobType,
        experience: form.experience,
        category: form.category,
        vacancies: form.vacancies,
        status: form.status,
        hrPhone: form.hrPhone,
        hrWhatsapp: form.hrWhatsapp,
        isPaid: form.isPaid,
        description: form.description
          .split('\n')
          .map((s) => s.trim())
          .filter(Boolean),
        requirements: form.requirements
          .split('\n')
          .map((s) => s.trim())
          .filter(Boolean),
        screeningQuestions: form.screeningQuestions,
      };
      if (form.id) {
        await api.adminModerateJob(form.id, payload);
        setNotice('Job updated successfully!');
      } else {
        await api.adminCreateJob(payload);
        setNotice('New job created & published live!');
      }
      setModalOpen(false);
      window.location.reload();
    } catch (err) {
      setNotice(err instanceof Error ? err.message : 'Failed to save job');
    } finally {
      setSaving(false);
    }
  };

  return (
    <DashboardShell portal="admin">
      <div className="jc-fade-up bg-white rounded-2xl border border-[#eae6f4] p-5">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
          <div>
            <h1 className="text-[18px] font-bold text-[#161326]">Job Management &amp; Moderation</h1>
            <p className="text-[12px] text-[#6e6b80] mt-0.5">
              Create, edit, configure Naukri/WorkIndia screening questions, approve, pause, or delete any job
            </p>
          </div>
          <div className="flex items-center gap-2">
            <span className="px-2.5 py-1 rounded-full bg-[#f3eeff] text-[#6b21d6] text-[11.5px] font-semibold">
              {jobs.length} Listings
            </span>
            <button
              type="button"
              onClick={openCreate}
              className="px-3.5 py-1.5 rounded-xl bg-[#6b21d6] hover:bg-[#4c1d95] text-white text-[12px] font-semibold inline-flex items-center gap-1.5 cursor-pointer transition"
            >
              <Plus className="w-3.5 h-3.5" /> Create Job
            </button>
          </div>
        </div>

        {notice && !modalOpen && (
          <div className="mt-3 px-3.5 py-2 rounded-xl bg-[#dcfce7] text-[#15803d] text-[12px] font-semibold">
            ✓ {notice}
          </div>
        )}

        <div className="mt-4 overflow-x-auto">
          <table className="w-full text-left text-[12px]">
            <thead>
              <tr className="border-b border-[#eae6f4] text-[#6e6b80]">
                <th className="py-2 pr-3 font-semibold">Job &amp; Company</th>
                <th className="py-2 px-3 font-semibold">Salary</th>
                <th className="py-2 px-3 font-semibold">Status</th>
                <th className="py-2 pl-3 text-right font-semibold">Actions</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-[#f3eeff]">
              {jobs.map((j) => (
                <tr key={j.id} className="hover:bg-[#faf8ff] transition-colors">
                  <td className="py-2.5 pr-3">
                    <p className="font-semibold text-[#161326] text-[12.5px]">{j.title}</p>
                    <p className="text-[11px] text-[#6e6b80]">
                      {j.company} • {j.location}
                    </p>
                  </td>
                  <td className="py-2.5 px-3 font-medium text-[#161326]">{j.salary}</td>
                  <td className="py-2.5 px-3">
                    <span
                      className={`px-2.5 py-0.5 rounded-full text-[10.5px] font-semibold ${
                        j.status === 'Active'
                          ? 'bg-[#dcfce7] text-[#16a34a]'
                          : j.status === 'Expired'
                            ? 'bg-[#fee2e2] text-[#dc2626]'
                            : 'bg-[#fef3c7] text-[#d97706]'
                      }`}
                    >
                      {j.status}
                    </span>
                  </td>
                  <td className="py-2.5 pl-3">
                    <div className="flex items-center justify-end gap-1.5">
                      <button
                        type="button"
                        onClick={() => openEdit(j)}
                        className="p-1.5 rounded-lg hover:bg-[#f3eeff] text-[#6b21d6] cursor-pointer"
                        title="Edit Job & Questions"
                      >
                        <Pencil className="w-3.5 h-3.5" />
                      </button>
                      <button
                        type="button"
                        onClick={() => moderateJob(j.id, 'Active')}
                        className="px-2 py-1 rounded-lg bg-[#dcfce7] text-[#16a34a] text-[11px] font-semibold flex items-center gap-1 cursor-pointer"
                      >
                        <CheckCircle2 className="w-3 h-3" /> Approve
                      </button>
                      <button
                        type="button"
                        onClick={() => moderateJob(j.id, 'Expired')}
                        className="px-2 py-1 rounded-lg bg-[#fef3c7] text-[#d97706] text-[11px] font-semibold flex items-center gap-1 cursor-pointer"
                      >
                        <PauseCircle className="w-3 h-3" /> Pause
                      </button>
                      <button
                        type="button"
                        onClick={() => deleteJob(j.id)}
                        className="p-1.5 rounded-lg hover:bg-[#fee2e2] text-[#dc2626] cursor-pointer"
                        title="Delete"
                      >
                        <Trash2 className="w-3.5 h-3.5" />
                      </button>
                    </div>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>

      {/* Create / Edit Job Modal */}
      {modalOpen && (
        <div className="fixed inset-0 z-50 bg-black/50 flex items-center justify-center p-4">
          <form
            onSubmit={saveJob}
            className="bg-white rounded-2xl max-w-2xl w-full max-h-[90vh] overflow-y-auto p-5 shadow-2xl space-y-3.5"
          >
            <div className="flex items-center justify-between sticky top-0 bg-white pb-2 border-b border-[#eae6f4]">
              <h2 className="text-[15px] font-bold text-[#161326]">
                {form.id ? 'Edit Job & Screening Questions' : 'Create New Job'}
              </h2>
              <button
                type="button"
                onClick={() => setModalOpen(false)}
                className="p-1 rounded-lg hover:bg-[#f5f3fb] text-[#6e6b80] cursor-pointer"
              >
                <X className="w-4 h-4" />
              </button>
            </div>

            {notice && (
              <p className="text-[11.5px] text-[#dc2626] bg-[#fee2e2] px-3 py-1.5 rounded-lg font-medium">
                {notice}
              </p>
            )}

            <div className="grid sm:grid-cols-2 gap-3 text-[12px]">
              <div>
                <label className="block text-[11px] font-semibold text-[#6e6b80] mb-1">
                  Job Title *
                </label>
                <input
                  required
                  value={form.title}
                  onChange={(e) => setForm({ ...form, title: e.target.value })}
                  className="w-full px-3 py-1.5 rounded-lg border border-[#eae6f4]"
                />
              </div>
              <div>
                <label className="block text-[11px] font-semibold text-[#6e6b80] mb-1">
                  Company Name *
                </label>
                <input
                  required
                  value={form.company}
                  onChange={(e) => setForm({ ...form, company: e.target.value })}
                  className="w-full px-3 py-1.5 rounded-lg border border-[#eae6f4]"
                />
              </div>
              <div>
                <label className="block text-[11px] font-semibold text-[#6e6b80] mb-1">
                  Salary Range
                </label>
                <input
                  value={form.salary}
                  onChange={(e) => setForm({ ...form, salary: e.target.value })}
                  className="w-full px-3 py-1.5 rounded-lg border border-[#eae6f4]"
                />
              </div>
              <div>
                <label className="block text-[11px] font-semibold text-[#6e6b80] mb-1">
                  Location
                </label>
                <input
                  value={form.location}
                  onChange={(e) => setForm({ ...form, location: e.target.value })}
                  className="w-full px-3 py-1.5 rounded-lg border border-[#eae6f4]"
                />
              </div>
              <div>
                <label className="block text-[11px] font-semibold text-[#6e6b80] mb-1">
                  Job Type
                </label>
                <select
                  value={form.jobType}
                  onChange={(e) => setForm({ ...form, jobType: e.target.value })}
                  className="w-full px-3 py-1.5 rounded-lg border border-[#eae6f4] bg-white"
                >
                  {['Full-time', 'Part-time', 'Work From Home', 'Contract', 'Internship'].map(
                    (t) => (
                      <option key={t}>{t}</option>
                    ),
                  )}
                </select>
              </div>
              <div>
                <label className="block text-[11px] font-semibold text-[#6e6b80] mb-1">
                  Experience
                </label>
                <select
                  value={form.experience}
                  onChange={(e) => setForm({ ...form, experience: e.target.value })}
                  className="w-full px-3 py-1.5 rounded-lg border border-[#eae6f4] bg-white"
                >
                  {['Fresher', '1-3 Years', '3-5 Years', '5+ Years'].map((x) => (
                    <option key={x}>{x}</option>
                  ))}
                </select>
              </div>
              <div>
                <label className="block text-[11px] font-semibold text-[#6e6b80] mb-1">
                  HR Call Phone
                </label>
                <input
                  value={form.hrPhone}
                  onChange={(e) => setForm({ ...form, hrPhone: e.target.value })}
                  className="w-full px-3 py-1.5 rounded-lg border border-[#eae6f4]"
                />
              </div>
              <div>
                <label className="block text-[11px] font-semibold text-[#6e6b80] mb-1">
                  HR WhatsApp
                </label>
                <input
                  value={form.hrWhatsapp}
                  onChange={(e) => setForm({ ...form, hrWhatsapp: e.target.value })}
                  className="w-full px-3 py-1.5 rounded-lg border border-[#eae6f4]"
                />
              </div>
              <div className="sm:col-span-2">
                <label className="block text-[11px] font-semibold text-[#6e6b80] mb-1">
                  Job Description (one point per line)
                </label>
                <textarea
                  rows={2}
                  value={form.description}
                  onChange={(e) => setForm({ ...form, description: e.target.value })}
                  className="w-full px-3 py-1.5 rounded-lg border border-[#eae6f4]"
                />
              </div>
              <div className="sm:col-span-2">
                <label className="block text-[11px] font-semibold text-[#6e6b80] mb-1">
                  Requirements (one point per line)
                </label>
                <textarea
                  rows={2}
                  value={form.requirements}
                  onChange={(e) => setForm({ ...form, requirements: e.target.value })}
                  className="w-full px-3 py-1.5 rounded-lg border border-[#eae6f4]"
                />
              </div>
              <label className="sm:col-span-2 flex items-center gap-2 font-semibold text-[#161326] cursor-pointer">
                <input
                  type="checkbox"
                  checked={form.isPaid}
                  onChange={(e) => setForm({ ...form, isPaid: e.target.checked })}
                  className="accent-[#6b21d6]"
                />
                Boost as Paid High-Visibility Job
              </label>
            </div>

            <ScreeningQuestionBuilder
              questions={form.screeningQuestions}
              onChange={(qs) => setForm({ ...form, screeningQuestions: qs })}
            />

            <div className="flex justify-end gap-2 pt-2 border-t border-[#eae6f4]">
              <button
                type="button"
                onClick={() => setModalOpen(false)}
                className="px-4 py-1.5 rounded-xl border border-[#eae6f4] text-[12px] font-semibold text-[#4b4760] cursor-pointer"
              >
                Cancel
              </button>
              <button
                type="submit"
                disabled={saving}
                className="px-4 py-1.5 rounded-xl bg-[#6b21d6] hover:bg-[#4c1d95] text-white text-[12px] font-semibold cursor-pointer"
              >
                {saving ? 'Saving...' : form.id ? 'Save Changes' : 'Create & Publish Job'}
              </button>
            </div>
          </form>
        </div>
      )}
    </DashboardShell>
  );
}
