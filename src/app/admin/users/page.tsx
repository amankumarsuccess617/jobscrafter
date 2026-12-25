'use client';

import { useState } from 'react';
import { Search, CheckCircle2, Ban, Trash2, Plus, Pencil, X } from 'lucide-react';
import { DashboardShell } from '@/components/DashboardShell';
import { useStore } from '@/lib/store';
import { api } from '@/lib/api';

interface UserFormState {
  id?: string;
  name: string;
  email: string;
  password: string;
  phone: string;
  location: string;
  companyName: string;
  role: 'CANDIDATE' | 'EMPLOYER' | 'ADMIN';
  isVerified: boolean;
  freeJobCredits: number;
  paidJobCredits: number;
}

const EMPTY_FORM: UserFormState = {
  name: '',
  email: '',
  password: '',
  phone: '',
  location: 'Patna, Bihar',
  companyName: '',
  role: 'CANDIDATE',
  isVerified: true,
  freeJobCredits: 2,
  paidJobCredits: 0,
};

export default function AdminUsersPage() {
  const { adminUsers, toggleVerifyUser, toggleSuspendUser, deleteAdminUser } = useStore();
  const [roleFilter, setRoleFilter] = useState<'ALL' | 'CANDIDATE' | 'EMPLOYER'>('ALL');
  const [search, setSearch] = useState('');
  const [modalOpen, setModalOpen] = useState(false);
  const [form, setForm] = useState<UserFormState>(EMPTY_FORM);
  const [saving, setSaving] = useState(false);
  const [notice, setNotice] = useState('');

  const visible = adminUsers.filter((u) => {
    const mr = roleFilter === 'ALL' || u.role === roleFilter;
    const q = search.trim().toLowerCase();
    const mq =
      !q ||
      u.name.toLowerCase().includes(q) ||
      u.email.toLowerCase().includes(q) ||
      (u.companyName || '').toLowerCase().includes(q);
    return mr && mq;
  });

  const openCreate = () => {
    setForm(EMPTY_FORM);
    setNotice('');
    setModalOpen(true);
  };

  const openEdit = (u: (typeof adminUsers)[number]) => {
    const ext = u as unknown as Record<string, unknown>;
    setForm({
      id: u.id,
      name: u.name || '',
      email: u.email || '',
      password: '',
      phone: String(ext.phone || ''),
      location: u.location || 'Patna, Bihar',
      companyName: u.companyName || '',
      role: (u.role as 'CANDIDATE' | 'EMPLOYER' | 'ADMIN') || 'CANDIDATE',
      isVerified: Boolean(u.isVerified),
      freeJobCredits: Number(ext.freeJobCredits ?? 2),
      paidJobCredits: Number(ext.paidJobCredits ?? 0),
    });
    setNotice('');
    setModalOpen(true);
  };

  const saveUser = async (e: React.FormEvent) => {
    e.preventDefault();
    setSaving(true);
    setNotice('');
    try {
      if (form.id) {
        await api.adminUpdateUser(form.id, {
          name: form.name,
          email: form.email,
          phone: form.phone,
          location: form.location,
          companyName: form.companyName,
          role: form.role,
          isVerified: form.isVerified,
          freeJobCredits: form.freeJobCredits,
          paidJobCredits: form.paidJobCredits,
        });
        setNotice('Account updated successfully!');
      } else {
        await api.adminCreateUser({
          name: form.name,
          email: form.email,
          password: form.password || 'Jobscrafter@123',
          phone: form.phone,
          location: form.location,
          companyName: form.companyName,
          role: form.role,
          isVerified: form.isVerified,
          freeJobCredits: form.freeJobCredits,
          paidJobCredits: form.paidJobCredits,
        });
        setNotice('New user account created!');
      }
      setModalOpen(false);
      window.location.reload();
    } catch (err) {
      setNotice(err instanceof Error ? err.message : 'Failed to save user');
    } finally {
      setSaving(false);
    }
  };

  return (
    <DashboardShell portal="admin">
      <div className="jc-fade-up bg-white rounded-2xl border border-[#eae6f4] p-5">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
          <div>
            <h1 className="text-[18px] font-bold text-[#161326]">Users &amp; Verification</h1>
            <p className="text-[12px] text-[#6e6b80]">
              Create, edit, verify, suspend, or delete Candidate &amp; Employer accounts
            </p>
          </div>
          <div className="flex flex-wrap items-center gap-2">
            <div className="flex items-center gap-2 px-3 py-1.5 rounded-xl border border-[#eae6f4] bg-[#faf8ff] focus-within:border-[#6b21d6] transition">
              <Search className="w-3.5 h-3.5 text-[#6e6b80]" />
              <input
                value={search}
                onChange={(e) => setSearch(e.target.value)}
                placeholder="Search user or email..."
                className="text-[12px] outline-none bg-transparent w-40"
              />
            </div>
            <button
              type="button"
              onClick={async () => {
                const res = await api.adminEnforceReverification();
                setNotice(
                  `Duplicate re-verification check complete. Auto-suspended: ${res.suspendedCount} overdue profile(s).`,
                );
              }}
              className="px-3 py-1.5 rounded-xl bg-[#fef3c7] hover:bg-[#fde68a] text-[#b45309] text-[11.5px] font-semibold cursor-pointer transition"
            >
              Enforce Duplicate Auto-Suspend
            </button>
            <button
              type="button"
              onClick={openCreate}
              className="px-3.5 py-1.5 rounded-xl bg-[#6b21d6] hover:bg-[#4c1d95] text-white text-[12px] font-semibold inline-flex items-center gap-1.5 cursor-pointer transition"
            >
              <Plus className="w-3.5 h-3.5" /> Add User
            </button>
          </div>
        </div>

        {notice && !modalOpen && (
          <div className="mt-3 px-3.5 py-2 rounded-xl bg-[#dcfce7] text-[#15803d] text-[12px] font-semibold">
            ✓ {notice}
          </div>
        )}

        <div className="mt-4 flex gap-2">
          {(['ALL', 'CANDIDATE', 'EMPLOYER'] as const).map((r) => (
            <button
              key={r}
              type="button"
              onClick={() => setRoleFilter(r)}
              className={`px-3 py-1 rounded-full text-[11.5px] font-semibold cursor-pointer transition ${
                roleFilter === r
                  ? 'bg-[#6b21d6] text-white'
                  : 'bg-[#f7f5fc] text-[#4b4760] hover:bg-[#ede8fb]'
              }`}
            >
              {r === 'ALL'
                ? `All (${adminUsers.length})`
                : r === 'CANDIDATE'
                  ? 'Candidates'
                  : 'Employers'}
            </button>
          ))}
        </div>

        <div className="mt-4 overflow-x-auto">
          <table className="w-full text-left text-[12px]">
            <thead>
              <tr className="border-b border-[#eae6f4] text-[#6e6b80]">
                <th className="py-2 pr-3 font-semibold">User / Company</th>
                <th className="py-2 px-3 font-semibold">Role</th>
                <th className="py-2 px-3 font-semibold">Status</th>
                <th className="py-2 pl-3 text-right font-semibold">Actions</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-[#f3eeff]">
              {visible.map((u) => (
                <tr key={u.id} className="hover:bg-[#faf8ff] transition-colors">
                  <td className="py-2.5 pr-3">
                    <div className="flex items-center gap-2.5">
                      <div className="w-8 h-8 rounded-lg bg-gradient-to-br from-[#6b21d6] to-[#9333ea] text-white text-[11px] font-bold flex items-center justify-center shrink-0">
                        {(u.companyName || u.name || 'U').slice(0, 2).toUpperCase()}
                      </div>
                      <div>
                        <p className="font-semibold text-[#161326] text-[12.5px]">
                          {u.companyName || u.name}
                        </p>
                        <p className="text-[11px] text-[#6e6b80]">
                          {u.email} • {u.location}
                        </p>
                      </div>
                    </div>
                  </td>
                  <td className="py-2.5 px-3">
                    <span className="px-2.5 py-0.5 rounded-full bg-[#f3eeff] text-[#6b21d6] text-[10.5px] font-semibold">
                      {u.role}
                    </span>
                  </td>
                  <td className="py-2.5 px-3">
                    <div className="flex flex-wrap items-center gap-1.5">
                      {u.isVerified ? (
                        <span className="px-2 py-0.5 rounded-full bg-[#dcfce7] text-[#16a34a] text-[10px] font-semibold">
                          ✓ Verified
                        </span>
                      ) : (
                        <span className="px-2 py-0.5 rounded-full bg-[#fef3c7] text-[#d97706] text-[10px] font-semibold">
                          Pending KYC
                        </span>
                      )}
                      <select
                        value={
                          String(
                            (u as unknown as Record<string, unknown>).accountStatus ||
                              (u.isSuspended ? 'SUSPENDED' : 'ACTIVE'),
                          )
                        }
                        onChange={async (e) => {
                          await api.adminSetCompanyStatus(u.id, e.target.value);
                          setNotice(`Account status updated to ${e.target.value}`);
                          window.location.reload();
                        }}
                        className="px-2 py-0.5 rounded-lg border border-[#eae6f4] text-[10.5px] font-semibold bg-white outline-none"
                      >
                        <option value="ACTIVE">ACTIVE</option>
                        <option value="INACTIVE">INACTIVE</option>
                        <option value="SUSPENDED">SUSPENDED</option>
                        <option value="BANNED">BANNED</option>
                        <option value="REVERIFICATION_REQUIRED">REVERIFY</option>
                      </select>
                    </div>
                  </td>
                  <td className="py-2.5 pl-3">
                    <div className="flex items-center justify-end gap-1">
                      <button
                        type="button"
                        onClick={() => openEdit(u)}
                        className="p-1.5 rounded-lg hover:bg-[#f3eeff] text-[#6b21d6] cursor-pointer"
                        title="Edit User"
                      >
                        <Pencil className="w-3.5 h-3.5" />
                      </button>
                      <button
                        type="button"
                        onClick={() => toggleVerifyUser(u.id)}
                        className="p-1.5 rounded-lg hover:bg-[#dcfce7] text-[#16a34a] cursor-pointer"
                        title="Toggle Verified"
                      >
                        <CheckCircle2 className="w-3.5 h-3.5" />
                      </button>
                      <button
                        type="button"
                        onClick={() => toggleSuspendUser(u.id)}
                        className="p-1.5 rounded-lg hover:bg-[#fef3c7] text-[#d97706] cursor-pointer"
                        title="Suspend / Unsuspend"
                      >
                        <Ban className="w-3.5 h-3.5" />
                      </button>
                      <button
                        type="button"
                        onClick={() => deleteAdminUser(u.id)}
                        className="p-1.5 rounded-lg hover:bg-[#fee2e2] text-[#dc2626] cursor-pointer"
                        title="Delete User"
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

      {/* Create / Edit User Modal */}
      {modalOpen && (
        <div className="fixed inset-0 z-50 bg-black/50 flex items-center justify-center p-4">
          <form
            onSubmit={saveUser}
            className="bg-white rounded-2xl max-w-lg w-full p-5 shadow-2xl space-y-3.5"
          >
            <div className="flex items-center justify-between">
              <h2 className="text-[15px] font-bold text-[#161326]">
                {form.id ? 'Edit Account' : 'Create New User / Employer'}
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
                  Full Name *
                </label>
                <input
                  required
                  value={form.name}
                  onChange={(e) => setForm({ ...form, name: e.target.value })}
                  className="w-full px-3 py-1.5 rounded-lg border border-[#eae6f4]"
                />
              </div>
              <div>
                <label className="block text-[11px] font-semibold text-[#6e6b80] mb-1">
                  Role *
                </label>
                <select
                  value={form.role}
                  onChange={(e) =>
                    setForm({ ...form, role: e.target.value as 'CANDIDATE' | 'EMPLOYER' | 'ADMIN' })
                  }
                  className="w-full px-3 py-1.5 rounded-lg border border-[#eae6f4] bg-white"
                >
                  <option value="CANDIDATE">Candidate</option>
                  <option value="EMPLOYER">Employer</option>
                  <option value="ADMIN">Admin</option>
                </select>
              </div>
              <div>
                <label className="block text-[11px] font-semibold text-[#6e6b80] mb-1">
                  Email *
                </label>
                <input
                  required
                  type="email"
                  value={form.email}
                  onChange={(e) => setForm({ ...form, email: e.target.value })}
                  className="w-full px-3 py-1.5 rounded-lg border border-[#eae6f4]"
                />
              </div>
              {!form.id && (
                <div>
                  <label className="block text-[11px] font-semibold text-[#6e6b80] mb-1">
                    Password
                  </label>
                  <input
                    type="text"
                    value={form.password}
                    onChange={(e) => setForm({ ...form, password: e.target.value })}
                    placeholder="Default: Jobscrafter@123"
                    className="w-full px-3 py-1.5 rounded-lg border border-[#eae6f4]"
                  />
                </div>
              )}
              <div>
                <label className="block text-[11px] font-semibold text-[#6e6b80] mb-1">
                  Mobile Phone
                </label>
                <input
                  value={form.phone}
                  onChange={(e) => setForm({ ...form, phone: e.target.value })}
                  placeholder="+91 9876543210"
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
              {form.role === 'EMPLOYER' && (
                <>
                  <div className="sm:col-span-2">
                    <label className="block text-[11px] font-semibold text-[#6e6b80] mb-1">
                      Company Name
                    </label>
                    <input
                      value={form.companyName}
                      onChange={(e) => setForm({ ...form, companyName: e.target.value })}
                      className="w-full px-3 py-1.5 rounded-lg border border-[#eae6f4]"
                    />
                  </div>
                  <div>
                    <label className="block text-[11px] font-semibold text-[#6e6b80] mb-1">
                      Free Job Credits
                    </label>
                    <input
                      type="number"
                      min={0}
                      value={form.freeJobCredits}
                      onChange={(e) => setForm({ ...form, freeJobCredits: Number(e.target.value) })}
                      className="w-full px-3 py-1.5 rounded-lg border border-[#eae6f4]"
                    />
                  </div>
                  <div>
                    <label className="block text-[11px] font-semibold text-[#6e6b80] mb-1">
                      Paid Job Credits
                    </label>
                    <input
                      type="number"
                      min={0}
                      value={form.paidJobCredits}
                      onChange={(e) => setForm({ ...form, paidJobCredits: Number(e.target.value) })}
                      className="w-full px-3 py-1.5 rounded-lg border border-[#eae6f4]"
                    />
                  </div>
                </>
              )}
              <label className="sm:col-span-2 flex items-center gap-2 font-semibold text-[#161326] cursor-pointer pt-1">
                <input
                  type="checkbox"
                  checked={form.isVerified}
                  onChange={(e) => setForm({ ...form, isVerified: e.target.checked })}
                  className="accent-[#6b21d6]"
                />
                Verified KYC Account
              </label>
            </div>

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
                {saving ? 'Saving...' : form.id ? 'Save Changes' : 'Create Account'}
              </button>
            </div>
          </form>
        </div>
      )}
    </DashboardShell>
  );
}
