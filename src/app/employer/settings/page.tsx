'use client';

import { useState } from 'react';
import { Settings, Headphones, CheckCircle2 } from 'lucide-react';
import { DashboardShell } from '@/components/DashboardShell';
import { useStore } from '@/lib/store';
import { api } from '@/lib/api';

export default function EmployerSettingsPage() {
  const { user } = useStore();
  const [subject, setSubject] = useState('');
  const [category, setCategory] = useState('Billing');
  const [message, setMessage] = useState('');
  const [notice, setNotice] = useState('');

  const submitTicket = async (e: React.FormEvent) => {
    e.preventDefault();
    await api.createTicket({
      subject,
      category,
      message,
      userEmail: user?.email || 'employer@jobscrafter.in',
    });
    setSubject('');
    setMessage('');
    setNotice('Support ticket submitted! Our team will respond within 24–48 hours.');
  };

  return (
    <DashboardShell portal="employer">
      <div className="grid lg:grid-cols-12 gap-4">
        <div className="lg:col-span-6 bg-white rounded-2xl border border-[#e8e3f5] p-5 space-y-3 text-[12.5px]">
          <h1 className="text-[17px] font-bold text-[#17132B] flex items-center gap-2">
            <Settings className="w-4 h-4 text-[#5B21B6]" /> Account Settings
          </h1>
          <div className="space-y-2 p-3.5 rounded-xl bg-[#faf8ff] border border-[#eae6f4]">
            <p>
              <strong>Account Name:</strong> {user?.name}
            </p>
            <p>
              <strong>Login Email:</strong> {user?.email}
            </p>
            <p>
              <strong>Role:</strong> Employer Portal
            </p>
          </div>
        </div>

        <form
          onSubmit={submitTicket}
          className="lg:col-span-6 bg-white rounded-2xl border border-[#e8e3f5] p-5 space-y-3 text-[12.5px]"
        >
          <h2 className="text-[17px] font-bold text-[#17132B] flex items-center gap-2">
            <Headphones className="w-4 h-4 text-[#5B21B6]" /> Support &amp; Grievance Ticket
          </h2>
          {notice && (
            <div className="px-3 py-2 rounded-xl bg-[#dcfce7] text-[#15803D] text-[12px] font-semibold flex items-center gap-1.5">
              <CheckCircle2 className="w-4 h-4" /> {notice}
            </div>
          )}
          <select
            value={category}
            onChange={(e) => setCategory(e.target.value)}
            className="w-full px-3 py-2 rounded-xl border border-[#e8e3f5] bg-white font-semibold"
          >
            <option>Billing</option>
            <option>Verification</option>
            <option>Job Report</option>
            <option>General</option>
          </select>
          <input
            required
            value={subject}
            onChange={(e) => setSubject(e.target.value)}
            placeholder="Ticket Subject *"
            className="w-full px-3 py-2 rounded-xl border border-[#e8e3f5]"
          />
          <textarea
            required
            rows={3}
            value={message}
            onChange={(e) => setMessage(e.target.value)}
            placeholder="Describe how we can help..."
            className="w-full px-3 py-2 rounded-xl border border-[#e8e3f5]"
          />
          <button
            type="submit"
            className="px-5 py-2 rounded-xl bg-[#5B21B6] text-white font-semibold cursor-pointer"
          >
            Create Support Ticket
          </button>
        </form>
      </div>
    </DashboardShell>
  );
}
