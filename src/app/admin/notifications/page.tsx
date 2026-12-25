'use client';

import { useState } from 'react';
import { Bell, Send, CheckCircle2 } from 'lucide-react';
import { DashboardShell } from '@/components/DashboardShell';
import { api } from '@/lib/api';

export default function AdminNotificationsPage() {
  const [audience, setAudience] = useState<'ALL' | 'CANDIDATE' | 'EMPLOYER'>('ALL');
  const [title, setTitle] = useState('');
  const [message, setMessage] = useState('');
  const [sendEmailFlag, setSendEmailFlag] = useState(true);
  const [sending, setSending] = useState(false);
  const [notice, setNotice] = useState('');

  const broadcast = async (e: React.FormEvent) => {
    e.preventDefault();
    setSending(true);
    setNotice('');
    try {
      const res = await api.adminBroadcastNotification({
        audience,
        title,
        message,
        sendEmailFlag,
      });
      setTitle('');
      setMessage('');
      setNotice(`Notification broadcasted to ${res.sentCount} user(s) & logged in Audit Logs!`);
    } catch (err) {
      setNotice(err instanceof Error ? err.message : 'Failed to send notification');
    } finally {
      setSending(false);
    }
  };

  return (
    <DashboardShell portal="admin">
      <div className="max-w-2xl space-y-4">
        <div>
          <h1 className="text-[19px] font-bold text-[#17132B] flex items-center gap-2">
            <Bell className="w-5 h-5 text-[#5B21B6]" /> Notifications &amp; Broadcasts
          </h1>
          <p className="text-[12px] text-[#6e6b80]">
            Send instant In-App &amp; ZeptoMail notifications to Candidates, Employers, or All Users
          </p>
        </div>

        {notice && (
          <div className="px-3.5 py-2.5 rounded-xl bg-[#dcfce7] text-[#15803D] text-[12px] font-semibold flex items-center gap-1.5">
            <CheckCircle2 className="w-4 h-4" /> {notice}
          </div>
        )}

        <form
          onSubmit={broadcast}
          className="bg-white rounded-2xl border border-[#e8e3f5] p-5 space-y-3.5 text-[12.5px]"
        >
          <div>
            <label className="block text-[11.5px] font-semibold text-[#6e6b80] mb-1">
              Target Audience
            </label>
            <select
              value={audience}
              onChange={(e) => setAudience(e.target.value as 'ALL' | 'CANDIDATE' | 'EMPLOYER')}
              className="w-full px-3 py-2 rounded-xl border border-[#e8e3f5] bg-white font-semibold"
            >
              <option value="ALL">All Platform Users (Candidates + Employers)</option>
              <option value="CANDIDATE">Candidates Only</option>
              <option value="EMPLOYER">Employers Only</option>
            </select>
          </div>
          <div>
            <label className="block text-[11.5px] font-semibold text-[#6e6b80] mb-1">
              Notification Title *
            </label>
            <input
              required
              value={title}
              onChange={(e) => setTitle(e.target.value)}
              placeholder="e.g. Mega Hiring Drive in Patna — Apply Now!"
              className="w-full px-3 py-2 rounded-xl border border-[#e8e3f5]"
            />
          </div>
          <div>
            <label className="block text-[11.5px] font-semibold text-[#6e6b80] mb-1">
              Message *
            </label>
            <textarea
              required
              rows={4}
              value={message}
              onChange={(e) => setMessage(e.target.value)}
              placeholder="Type your announcement message here..."
              className="w-full px-3 py-2 rounded-xl border border-[#e8e3f5]"
            />
          </div>
          <label className="flex items-center gap-2 font-semibold text-[#17132B] cursor-pointer">
            <input
              type="checkbox"
              checked={sendEmailFlag}
              onChange={(e) => setSendEmailFlag(e.target.checked)}
              className="accent-[#5B21B6]"
            />
            Also send via ZeptoMail Email (noreply@jobscrafter.in)
          </label>
          <button
            type="submit"
            disabled={sending}
            className="jc-btn px-5 py-2.5 rounded-xl bg-[#5B21B6] hover:bg-[#4c1d95] text-white font-semibold inline-flex items-center gap-1.5 cursor-pointer"
          >
            <Send className="w-4 h-4" /> {sending ? 'Sending...' : 'Send Notification'}
          </button>
        </form>
      </div>
    </DashboardShell>
  );
}
