'use client';

import { useEffect, useState } from 'react';
import {
  UserCog,
  Plus,
  KeyRound,
  Trash2,
  Clock,
  Tag,
  X,
  CheckCircle2,
} from 'lucide-react';
import { DashboardShell } from '@/components/DashboardShell';
import { useStore } from '@/lib/store';
import { api } from '@/lib/api';

interface TeamMember {
  id: string;
  name: string;
  email: string;
  phone?: string;
  adminSubRole: string;
  accountStatus: string;
}

interface OfferItem {
  id: string;
  title: string;
  discountPercent: number;
  extraJobCredits: number;
  expiresAt: string;
  isClaimed: boolean;
  createdBy: string;
  employer?: { id: string; name: string; companyName?: string; email: string };
}

export default function AdminTeamAndOffersPage() {
  const { adminUsers } = useStore();
  const [team, setTeam] = useState<TeamMember[]>([]);
  const [offers, setOffers] = useState<OfferItem[]>([]);
  const [notice, setNotice] = useState('');

  // Team create form
  const [tName, setTName] = useState('');
  const [tEmail, setTEmail] = useState('');
  const [tPwd, setTPwd] = useState('');
  const [tRole, setTRole] = useState('SALES');
  const [pwdModalUser, setPwdModalUser] = useState<TeamMember | null>(null);
  const [newPwd, setNewPwd] = useState('');

  // Timed Sales Offer form
  const [oEmployerId, setOEmployerId] = useState('');
  const [oTitle, setOTitle] = useState('Special Sales Upgrade Offer');
  const [oDiscount, setODiscount] = useState(20);
  const [oCredits, setOCredits] = useState(3);
  const [oHours, setOHours] = useState(24);

  const employers = adminUsers.filter((u) => u.role === 'EMPLOYER');

  const load = async () => {
    try {
      const [t, o] = await Promise.all([api.adminGetTeam(), api.adminGetOffers()]);
      setTeam(t as unknown as TeamMember[]);
      setOffers(o as unknown as OfferItem[]);
    } catch {
      // ignore
    }
  };

  useEffect(() => {
    load();
  }, []);

  const createMember = async (e: React.FormEvent) => {
    e.preventDefault();
    setNotice('');
    try {
      await api.adminCreateTeam({
        name: tName,
        email: tEmail,
        password: tPwd,
        adminSubRole: tRole,
      });
      setTName('');
      setTEmail('');
      setTPwd('');
      setNotice('Team member created successfully!');
      await load();
    } catch (err) {
      setNotice(err instanceof Error ? err.message : 'Failed to create team member');
    }
  };

  const changePassword = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!pwdModalUser) return;
    try {
      await api.adminChangeTeamPassword(pwdModalUser.id, newPwd);
      setPwdModalUser(null);
      setNewPwd('');
      setNotice(`Password updated for ${pwdModalUser.name}!`);
    } catch (err) {
      setNotice(err instanceof Error ? err.message : 'Failed to update password');
    }
  };

  const createOffer = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!oEmployerId) return;
    setNotice('');
    try {
      await api.adminCreateOffer({
        employerId: oEmployerId,
        title: oTitle,
        discountPercent: oDiscount,
        extraJobCredits: oCredits,
        durationHours: oHours,
      });
      setNotice('Timed Sales Offer sent to employer with live countdown timer!');
      await load();
    } catch (err) {
      setNotice(err instanceof Error ? err.message : 'Failed to create offer');
    }
  };

  return (
    <DashboardShell portal="admin">
      <div className="space-y-4">
        <div className="jc-fade-up bg-white rounded-2xl border border-[#eae6f4] px-5 py-4">
          <h1 className="text-[18px] font-bold text-[#161326] flex items-center gap-2">
            <UserCog className="w-5 h-5 text-[#6b21d6]" /> Admin Team &amp; Timed Sales Offers
          </h1>
          <p className="text-[12px] text-[#6e6b80] mt-0.5">
            Create Sub-Admin, Manager, Sales &amp; Marketing accounts, change passwords, and push
            countdown-timed discount/credit offers to employers.
          </p>
        </div>

        {notice && (
          <div className="px-3.5 py-2 rounded-xl bg-[#dcfce7] text-[#15803d] text-[12px] font-semibold flex items-center gap-1.5">
            <CheckCircle2 className="w-4 h-4" /> {notice}
          </div>
        )}

        <div className="grid lg:grid-cols-12 gap-4">
          {/* Team Management */}
          <div className="lg:col-span-6 bg-white rounded-2xl border border-[#eae6f4] p-5 space-y-4">
            <h2 className="text-[14.5px] font-bold text-[#161326]">
              Admin &amp; Staff Accounts ({team.length})
            </h2>
            <form onSubmit={createMember} className="grid sm:grid-cols-2 gap-2.5 text-[12px]">
              <input
                required
                value={tName}
                onChange={(e) => setTName(e.target.value)}
                placeholder="Staff Name *"
                className="px-3 py-1.5 rounded-lg border border-[#eae6f4]"
              />
              <select
                value={tRole}
                onChange={(e) => setTRole(e.target.value)}
                className="px-3 py-1.5 rounded-lg border border-[#eae6f4] bg-white font-semibold"
              >
                <option value="SUB_ADMIN">Sub Admin</option>
                <option value="MANAGER">Manager</option>
                <option value="SALES">Sales Team</option>
                <option value="MARKETING">Marketing Team</option>
                <option value="SUPER_ADMIN">Super Admin</option>
              </select>
              <input
                required
                type="email"
                value={tEmail}
                onChange={(e) => setTEmail(e.target.value)}
                placeholder="Work Email *"
                className="px-3 py-1.5 rounded-lg border border-[#eae6f4]"
              />
              <input
                required
                minLength={6}
                type="text"
                value={tPwd}
                onChange={(e) => setTPwd(e.target.value)}
                placeholder="Initial Password *"
                className="px-3 py-1.5 rounded-lg border border-[#eae6f4]"
              />
              <button
                type="submit"
                className="sm:col-span-2 py-2 rounded-xl bg-[#6b21d6] hover:bg-[#4c1d95] text-white font-semibold inline-flex items-center justify-center gap-1.5 cursor-pointer"
              >
                <Plus className="w-3.5 h-3.5" /> Create Team Member
              </button>
            </form>

            <div className="divide-y divide-[#f3eeff]">
              {team.map((m) => (
                <div key={m.id} className="py-2.5 flex items-center justify-between gap-2">
                  <div className="min-w-0">
                    <p className="text-[12.5px] font-semibold text-[#161326] truncate">{m.name}</p>
                    <p className="text-[11px] text-[#6e6b80] truncate">
                      {m.email} •{' '}
                      <span className="font-semibold text-[#6b21d6]">{m.adminSubRole}</span>
                    </p>
                  </div>
                  <div className="flex items-center gap-1 shrink-0">
                    <button
                      type="button"
                      onClick={() => {
                        setPwdModalUser(m);
                        setNewPwd('');
                      }}
                      className="px-2 py-1 rounded-lg bg-[#f3eeff] text-[#6b21d6] text-[11px] font-semibold inline-flex items-center gap-1 cursor-pointer"
                    >
                      <KeyRound className="w-3 h-3" /> Password
                    </button>
                    <button
                      type="button"
                      onClick={async () => {
                        await api.adminDeleteTeam(m.id);
                        await load();
                      }}
                      className="p-1.5 rounded-lg text-[#dc2626] hover:bg-[#fee2e2] cursor-pointer"
                    >
                      <Trash2 className="w-3.5 h-3.5" />
                    </button>
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Timed Sales Offers */}
          <div className="lg:col-span-6 bg-white rounded-2xl border border-[#eae6f4] p-5 space-y-4">
            <h2 className="text-[14.5px] font-bold text-[#161326] flex items-center gap-1.5">
              <Tag className="w-4 h-4 text-[#6b21d6]" /> Sales Timed Employer Offers
            </h2>
            <form onSubmit={createOffer} className="grid sm:grid-cols-2 gap-2.5 text-[12px]">
              <select
                required
                value={oEmployerId}
                onChange={(e) => setOEmployerId(e.target.value)}
                className="sm:col-span-2 px-3 py-1.5 rounded-lg border border-[#eae6f4] bg-white"
              >
                <option value="">Select Employer Company *</option>
                {employers.map((e) => (
                  <option key={e.id} value={e.id}>
                    {e.companyName || e.name} ({e.email})
                  </option>
                ))}
              </select>
              <input
                required
                value={oTitle}
                onChange={(e) => setOTitle(e.target.value)}
                placeholder="Offer Title *"
                className="sm:col-span-2 px-3 py-1.5 rounded-lg border border-[#eae6f4]"
              />
              <div>
                <label className="block text-[10.5px] font-semibold text-[#6e6b80] mb-0.5">
                  Discount (%)
                </label>
                <input
                  type="number"
                  min={0}
                  max={90}
                  value={oDiscount}
                  onChange={(e) => setODiscount(Number(e.target.value))}
                  className="w-full px-3 py-1.5 rounded-lg border border-[#eae6f4]"
                />
              </div>
              <div>
                <label className="block text-[10.5px] font-semibold text-[#6e6b80] mb-0.5">
                  Extra Free Job Credits
                </label>
                <input
                  type="number"
                  min={0}
                  value={oCredits}
                  onChange={(e) => setOCredits(Number(e.target.value))}
                  className="w-full px-3 py-1.5 rounded-lg border border-[#eae6f4]"
                />
              </div>
              <div className="sm:col-span-2">
                <label className="block text-[10.5px] font-semibold text-[#6e6b80] mb-0.5">
                  Offer Active Timer (Auto-Expires After)
                </label>
                <select
                  value={oHours}
                  onChange={(e) => setOHours(Number(e.target.value))}
                  className="w-full px-3 py-1.5 rounded-lg border border-[#eae6f4] bg-white font-semibold"
                >
                  <option value={1}>1 Hour</option>
                  <option value={6}>6 Hours</option>
                  <option value={12}>12 Hours</option>
                  <option value={24}>24 Hours (1 Day)</option>
                  <option value={48}>48 Hours (2 Days)</option>
                  <option value={168}>7 Days</option>
                </select>
              </div>
              <button
                type="submit"
                className="sm:col-span-2 py-2 rounded-xl bg-[#059669] hover:bg-[#047857] text-white font-semibold inline-flex items-center justify-center gap-1.5 cursor-pointer"
              >
                <Clock className="w-3.5 h-3.5" /> Launch Timed Offer
              </button>
            </form>

            <div className="space-y-2 max-h-72 overflow-y-auto pr-1">
              {offers.map((o) => {
                const expired = new Date(o.expiresAt) < new Date();
                return (
                  <div
                    key={o.id}
                    className="p-3 rounded-xl border border-[#eae6f4] flex items-center justify-between gap-2"
                  >
                    <div className="min-w-0">
                      <p className="text-[12px] font-bold text-[#161326] truncate">{o.title}</p>
                      <p className="text-[11px] text-[#6e6b80] truncate">
                        {o.employer?.companyName || o.employer?.name} • {o.discountPercent}% OFF +{' '}
                        {o.extraJobCredits} Credits
                      </p>
                      <p className="text-[10.5px] text-[#6e6b80]">
                        Expires: {new Date(o.expiresAt).toLocaleString()}
                      </p>
                    </div>
                    <div className="flex items-center gap-1.5 shrink-0">
                      <span
                        className={`px-2 py-0.5 rounded-full text-[10px] font-bold ${
                          o.isClaimed
                            ? 'bg-[#dcfce7] text-[#15803d]'
                            : expired
                              ? 'bg-[#fee2e2] text-[#dc2626]'
                              : 'bg-[#fef3c7] text-[#b45309]'
                        }`}
                      >
                        {o.isClaimed ? 'CLAIMED' : expired ? 'EXPIRED' : 'ACTIVE'}
                      </span>
                      <button
                        type="button"
                        onClick={async () => {
                          await api.adminDeleteOffer(o.id);
                          await load();
                        }}
                        className="p-1 rounded text-[#dc2626] hover:bg-[#fee2e2] cursor-pointer"
                      >
                        <Trash2 className="w-3.5 h-3.5" />
                      </button>
                    </div>
                  </div>
                );
              })}
            </div>
          </div>
        </div>
      </div>

      {/* Password Change Modal */}
      {pwdModalUser && (
        <div className="fixed inset-0 z-50 bg-black/50 flex items-center justify-center p-4">
          <form
            onSubmit={changePassword}
            className="bg-white rounded-2xl max-w-sm w-full p-5 shadow-2xl space-y-3"
          >
            <div className="flex items-center justify-between">
              <h3 className="text-[14.5px] font-bold text-[#161326]">
                Change Password — {pwdModalUser.name}
              </h3>
              <button
                type="button"
                onClick={() => setPwdModalUser(null)}
                className="text-[#6e6b80] cursor-pointer"
              >
                <X className="w-4 h-4" />
              </button>
            </div>
            <input
              required
              minLength={6}
              type="text"
              value={newPwd}
              onChange={(e) => setNewPwd(e.target.value)}
              placeholder="New Password (min 6 chars)"
              className="w-full px-3 py-2 rounded-lg border border-[#eae6f4] text-[12.5px]"
            />
            <button
              type="submit"
              className="w-full py-2 rounded-xl bg-[#6b21d6] text-white text-[12.5px] font-semibold cursor-pointer"
            >
              Update Password
            </button>
          </form>
        </div>
      )}
    </DashboardShell>
  );
}
