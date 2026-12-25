'use client';

import { useState } from 'react';
import { UserCog, Plus, Trash2 } from 'lucide-react';
import { DashboardShell } from '@/components/DashboardShell';
import { useStore } from '@/lib/store';

export default function EmployerTeamPage() {
  const { user } = useStore();
  const [members, setMembers] = useState([
    {
      id: 'owner',
      name: user?.name || 'Primary Employer',
      role: 'Company Admin',
      email: user?.email || 'hr@company.com',
      status: 'Active',
    },
  ]);
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [role, setRole] = useState('Recruiter');

  const addMember = (e: React.FormEvent) => {
    e.preventDefault();
    if (!name.trim() || !email.trim()) return;
    setMembers((prev) => [
      ...prev,
      { id: String(Date.now()), name: name.trim(), email: email.trim(), role, status: 'Active' },
    ]);
    setName('');
    setEmail('');
  };

  return (
    <DashboardShell portal="employer">
      <div className="space-y-4">
        <div>
          <h1 className="text-[19px] font-bold text-[#17132B] flex items-center gap-2">
            <UserCog className="w-5 h-5 text-[#5B21B6]" /> Team Members &amp; Permissions
          </h1>
          <p className="text-[12px] text-[#6e6b80]">
            Manage recruiters, HR managers, and interviewers under your company account
          </p>
        </div>

        <form
          onSubmit={addMember}
          className="bg-white rounded-2xl border border-[#e8e3f5] p-4 grid sm:grid-cols-4 gap-2.5 text-[12px]"
        >
          <input
            required
            value={name}
            onChange={(e) => setName(e.target.value)}
            placeholder="Member Name *"
            className="px-3 py-2 rounded-xl border border-[#e8e3f5]"
          />
          <input
            required
            type="email"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            placeholder="Work Email *"
            className="px-3 py-2 rounded-xl border border-[#e8e3f5]"
          />
          <select
            value={role}
            onChange={(e) => setRole(e.target.value)}
            className="px-3 py-2 rounded-xl border border-[#e8e3f5] bg-white font-semibold"
          >
            <option>Recruiter</option>
            <option>HR Manager</option>
            <option>Interviewer</option>
            <option>Viewer</option>
          </select>
          <button
            type="submit"
            className="py-2 rounded-xl bg-[#5B21B6] text-white font-semibold inline-flex items-center justify-center gap-1.5 cursor-pointer"
          >
            <Plus className="w-3.5 h-3.5" /> Add Member
          </button>
        </form>

        <div className="bg-white rounded-2xl border border-[#e8e3f5] p-4 overflow-x-auto">
          <table className="w-full text-left text-[12px]">
            <thead>
              <tr className="border-b border-[#f0ecf9] text-[#6e6b80]">
                <th className="py-2 pr-3 font-semibold">Name</th>
                <th className="py-2 px-3 font-semibold">Role</th>
                <th className="py-2 px-3 font-semibold">Email</th>
                <th className="py-2 px-3 font-semibold">Status</th>
                <th className="py-2 pl-3 text-right font-semibold">Action</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-[#f5f2fc]">
              {members.map((m) => (
                <tr key={m.id}>
                  <td className="py-2.5 pr-3 font-semibold text-[#17132B]">{m.name}</td>
                  <td className="py-2.5 px-3 text-[#5B21B6] font-semibold">{m.role}</td>
                  <td className="py-2.5 px-3 text-[#6e6b80]">{m.email}</td>
                  <td className="py-2.5 px-3">
                    <span className="px-2 py-0.5 rounded-full bg-[#dcfce7] text-[#15803D] text-[10.5px] font-bold">
                      {m.status}
                    </span>
                  </td>
                  <td className="py-2.5 pl-3 text-right">
                    {m.id !== 'owner' && (
                      <button
                        type="button"
                        onClick={() => setMembers((prev) => prev.filter((x) => x.id !== m.id))}
                        className="p-1 rounded text-[#B91C1C] hover:bg-[#fee2e2] cursor-pointer"
                      >
                        <Trash2 className="w-3.5 h-3.5" />
                      </button>
                    )}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </DashboardShell>
  );
}
