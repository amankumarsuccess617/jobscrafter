'use client';

import { useEffect, useState } from 'react';
import { Calendar, Plus, X, CheckCircle2 } from 'lucide-react';
import { DashboardShell } from '@/components/DashboardShell';
import { api } from '@/lib/api';

interface AppRow {
  id: string;
  status: string;
  interviewDate?: string | null;
  interviewMode?: string | null;
  interviewNote?: string | null;
  job?: { title: string };
  candidate?: { name: string };
}

export default function EmployerInterviewsPage() {
  const [apps, setApps] = useState<AppRow[]>([]);
  const [modalOpen, setModalOpen] = useState(false);
  const [selectedAppId, setSelectedAppId] = useState('');
  const [date, setDate] = useState('');
  const [mode, setMode] = useState('Online');
  const [note, setNote] = useState('');
  const [notice, setNotice] = useState('');

  const load = async () => {
    try {
      const list = await api.getApplications();
      setApps(list as unknown as AppRow[]);
    } catch {
      // ignore
    }
  };

  useEffect(() => {
    load();
  }, []);

  const interviews = apps.filter((a) => a.status === 'Interview' || a.interviewDate);

  const schedule = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!selectedAppId) return;
    await api.scheduleInterview(selectedAppId, {
      interviewDate: date,
      interviewMode: mode,
      interviewNote: note,
    });
    setModalOpen(false);
    setDate('');
    setNote('');
    setNotice('Interview scheduled & ZeptoMail confirmation sent to candidate!');
    await load();
  };

  return (
    <DashboardShell portal="employer">
      <div className="space-y-4">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2">
          <div>
            <h1 className="text-[19px] font-bold text-[#17132B] flex items-center gap-2">
              <Calendar className="w-5 h-5 text-[#5B21B6]" /> Interview Management
            </h1>
            <p className="text-[12px] text-[#6e6b80]">
              Schedule and manage online or in-person candidate interviews
            </p>
          </div>
          <button
            type="button"
            onClick={() => setModalOpen(true)}
            className="px-4 py-2 rounded-xl bg-[#5B21B6] text-white text-[12px] font-semibold inline-flex items-center gap-1.5 self-start cursor-pointer"
          >
            <Plus className="w-3.5 h-3.5" /> Schedule Interview
          </button>
        </div>

        {notice && (
          <div className="px-3.5 py-2 rounded-xl bg-[#dcfce7] text-[#15803D] text-[12px] font-semibold flex items-center gap-1.5">
            <CheckCircle2 className="w-4 h-4" /> {notice}
          </div>
        )}

        <div className="bg-white rounded-2xl border border-[#e8e3f5] p-4 overflow-x-auto">
          {interviews.length === 0 ? (
            <p className="py-10 text-center text-[12.5px] text-[#6e6b80]">
              No interviews scheduled yet. Click &ldquo;Schedule Interview&rdquo; to invite an applicant.
            </p>
          ) : (
            <table className="w-full text-left text-[12px]">
              <thead>
                <tr className="border-b border-[#f0ecf9] text-[#6e6b80]">
                  <th className="py-2 pr-3 font-semibold">Candidate</th>
                  <th className="py-2 px-3 font-semibold">Job Title</th>
                  <th className="py-2 px-3 font-semibold">Date &amp; Time</th>
                  <th className="py-2 px-3 font-semibold">Mode</th>
                  <th className="py-2 pl-3 text-right font-semibold">Status</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-[#f5f2fc]">
                {interviews.map((i) => (
                  <tr key={i.id} className="hover:bg-[#faf8ff]">
                    <td className="py-2.5 pr-3 font-semibold text-[#17132B]">
                      {i.candidate?.name || 'Candidate'}
                    </td>
                    <td className="py-2.5 px-3 text-[#4b4760]">{i.job?.title || '-'}</td>
                    <td className="py-2.5 px-3 text-[#17132B] font-medium">
                      {i.interviewDate || 'TBD'}
                    </td>
                    <td className="py-2.5 px-3 text-[#6e6b80]">{i.interviewMode || 'In-Person'}</td>
                    <td className="py-2.5 pl-3 text-right">
                      <span className="px-2.5 py-0.5 rounded-full bg-[#f3efff] text-[#5B21B6] text-[10.5px] font-bold">
                        Scheduled
                      </span>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          )}
        </div>
      </div>

      {modalOpen && (
        <div className="fixed inset-0 z-50 bg-black/50 flex items-center justify-center p-4">
          <form
            onSubmit={schedule}
            className="bg-white rounded-2xl max-w-md w-full p-5 shadow-2xl space-y-3 text-[12px]"
          >
            <div className="flex items-center justify-between">
              <h2 className="text-[15px] font-bold text-[#17132B]">Schedule Candidate Interview</h2>
              <button type="button" onClick={() => setModalOpen(false)} className="cursor-pointer">
                <X className="w-4 h-4 text-[#6e6b80]" />
              </button>
            </div>
            <select
              required
              value={selectedAppId}
              onChange={(e) => setSelectedAppId(e.target.value)}
              className="w-full px-3 py-2 rounded-lg border border-[#e8e3f5] bg-white"
            >
              <option value="">Select Applicant *</option>
              {apps.map((a) => (
                <option key={a.id} value={a.id}>
                  {a.candidate?.name} — {a.job?.title}
                </option>
              ))}
            </select>
            <input
              required
              value={date}
              onChange={(e) => setDate(e.target.value)}
              placeholder="Date & Time (e.g. 28 Dec, 11:00 AM)"
              className="w-full px-3 py-2 rounded-lg border border-[#e8e3f5]"
            />
            <select
              value={mode}
              onChange={(e) => setMode(e.target.value)}
              className="w-full px-3 py-2 rounded-lg border border-[#e8e3f5] bg-white"
            >
              <option value="Online">Online (Video / Meet)</option>
              <option value="In-Person">In-Person (Office Walk-in)</option>
              <option value="Phone">Phone Call</option>
            </select>
            <textarea
              rows={2}
              value={note}
              onChange={(e) => setNote(e.target.value)}
              placeholder="Meeting link or office address note..."
              className="w-full px-3 py-2 rounded-lg border border-[#e8e3f5]"
            />
            <button
              type="submit"
              className="w-full py-2 rounded-xl bg-[#5B21B6] text-white font-semibold cursor-pointer"
            >
              Confirm &amp; Notify Candidate
            </button>
          </form>
        </div>
      )}
    </DashboardShell>
  );
}
