'use client';

import { useEffect, useState } from 'react';
import { Save, IndianRupee, Mail, Sparkles } from 'lucide-react';
import { DashboardShell } from '@/components/DashboardShell';
import { api } from '@/lib/api';

export default function AdminSettingsPage() {
  const [siteName, setSiteName] = useState('Jobscrafter');
  const [supportEmail, setSupportEmail] = useState('support@jobscrafter.in');
  const [autoApproveJobs, setAutoApproveJobs] = useState(false);
  const [jobExpiryDays, setJobExpiryDays] = useState(30);
  const [starterPlanPrice, setStarterPlanPrice] = useState(249);
  const [growthPlanPrice, setGrowthPlanPrice] = useState(699);
  const [enterprisePlanPrice, setEnterprisePlanPrice] = useState(1499);
  const [starterJobLimit, setStarterJobLimit] = useState(5);
  const [growthJobLimit, setGrowthJobLimit] = useState(15);
  const [enterpriseJobLimit, setEnterpriseJobLimit] = useState(50);
  const [freeJobCreditsDefault, setFreeJobCreditsDefault] = useState(2);
  const [saving, setSaving] = useState(false);
  const [sendingReminders, setSendingReminders] = useState(false);
  const [notice, setNotice] = useState('');

  useEffect(() => {
    api
      .adminGetSettings()
      .then((s) => {
        if (s.siteName) setSiteName(String(s.siteName));
        if (s.supportEmail) setSupportEmail(String(s.supportEmail));
        setAutoApproveJobs(Boolean(s.autoApproveJobs));
        if (s.jobExpiryDays) setJobExpiryDays(Number(s.jobExpiryDays));
        if (s.starterPlanPrice) setStarterPlanPrice(Number(s.starterPlanPrice));
        if (s.growthPlanPrice) setGrowthPlanPrice(Number(s.growthPlanPrice));
        if (s.enterprisePlanPrice) setEnterprisePlanPrice(Number(s.enterprisePlanPrice));
        if (s.starterJobLimit) setStarterJobLimit(Number(s.starterJobLimit));
        if (s.growthJobLimit) setGrowthJobLimit(Number(s.growthJobLimit));
        if (s.enterpriseJobLimit) setEnterpriseJobLimit(Number(s.enterpriseJobLimit));
        if (s.freeJobCreditsDefault !== undefined) {
          setFreeJobCreditsDefault(Number(s.freeJobCreditsDefault));
        }
      })
      .catch(() => {});
  }, []);

  const saveSettings = async (e: React.FormEvent) => {
    e.preventDefault();
    setSaving(true);
    setNotice('');
    try {
      await api.adminUpdateSettings({
        siteName,
        supportEmail,
        autoApproveJobs,
        jobExpiryDays,
        starterPlanPrice,
        growthPlanPrice,
        enterprisePlanPrice,
        starterJobLimit,
        growthJobLimit,
        enterpriseJobLimit,
        freeJobCreditsDefault,
      });
      setNotice('Platform settings & live plan pricing updated!');
    } catch (err) {
      setNotice(err instanceof Error ? err.message : 'Failed to save settings');
    } finally {
      setSaving(false);
    }
  };

  const triggerReminders = async () => {
    setSendingReminders(true);
    setNotice('');
    try {
      const res = await api.adminSendReminders();
      setNotice(
        `Reminders sent! No-Job Employer Reminders: ${res.noJobRemindersSent} | Paid Upgrade Reminders: ${res.upgradeRemindersSent}`,
      );
    } catch (err) {
      setNotice(err instanceof Error ? err.message : 'Could not send reminders');
    } finally {
      setSendingReminders(false);
    }
  };

  return (
    <DashboardShell portal="admin">
      <div className="space-y-5">
        <div>
          <h1 className="text-lg font-extrabold text-[#161326]">
            Plans Pricing, Reminders &amp; Platform Settings
          </h1>
          <p className="text-[12px] text-[#6e6b80]">
            Change Employer hiring plan rates (starts ₹249), free job credits, and trigger
            automated ZeptoMail employer reminders.
          </p>
        </div>

        {notice && (
          <div className="px-3.5 py-2 rounded-xl bg-[#dcfce7] text-[#15803d] text-[12px] font-semibold">
            ✓ {notice}
          </div>
        )}

        {/* Automated Employer Reminder Emails */}
        <div className="bg-gradient-to-r from-[#4c1d95] to-[#6b21d6] rounded-2xl p-5 text-white flex flex-col sm:flex-row sm:items-center justify-between gap-4">
          <div>
            <span className="inline-flex items-center gap-1.5 text-[10.5px] font-bold uppercase tracking-wider text-[#facc15]">
              <Sparkles className="w-3.5 h-3.5" /> Automated ZeptoMail Campaign
            </span>
            <h2 className="text-[15px] font-extrabold mt-0.5">Employer Retention &amp; Upgrade Reminders</h2>
            <p className="text-[12px] text-white/80 mt-0.5">
              Emails employers who registered without posting a job + employers who finished their
              2 free credits to upgrade (starts ₹{starterPlanPrice}).
            </p>
          </div>
          <button
            type="button"
            disabled={sendingReminders}
            onClick={triggerReminders}
            className="px-4 py-2.5 rounded-xl bg-[#facc15] hover:bg-[#eab308] text-[#161326] text-[12px] font-bold inline-flex items-center gap-1.5 shrink-0 cursor-pointer"
          >
            <Mail className="w-4 h-4" />
            {sendingReminders ? 'Sending Emails...' : 'Send Reminders Now'}
          </button>
        </div>

        {/* Dynamic Pricing & Settings Form */}
        <form
          onSubmit={saveSettings}
          className="bg-white rounded-2xl border border-[#eae6f4] p-5 space-y-5 text-[12.5px]"
        >
          <div>
            <h2 className="text-[14px] font-extrabold text-[#161326] flex items-center gap-1.5 mb-3">
              <IndianRupee className="w-4 h-4 text-[#6b21d6]" /> Employer Plan Pricing &amp; Free Credits
            </h2>
            <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-3.5">
              <div>
                <label className="block text-[11px] font-semibold text-[#6e6b80] mb-1">
                  Free Job Credits (New Employer)
                </label>
                <input
                  type="number"
                  min={0}
                  value={freeJobCreditsDefault}
                  onChange={(e) => setFreeJobCreditsDefault(Number(e.target.value))}
                  className="w-full px-3 py-2 rounded-lg border border-[#eae6f4] font-bold"
                />
              </div>
              <div>
                <label className="block text-[11px] font-semibold text-[#6e6b80] mb-1">
                  Starter Plan (₹) &amp; Job Limit
                </label>
                <div className="grid grid-cols-2 gap-1.5">
                  <input
                    type="number"
                    min={99}
                    value={starterPlanPrice}
                    onChange={(e) => setStarterPlanPrice(Number(e.target.value))}
                    className="w-full px-2.5 py-2 rounded-lg border border-[#eae6f4] font-bold"
                    title="Price in ₹"
                  />
                  <input
                    type="number"
                    min={1}
                    value={starterJobLimit}
                    onChange={(e) => setStarterJobLimit(Number(e.target.value))}
                    className="w-full px-2.5 py-2 rounded-lg border border-[#eae6f4] font-bold text-[#6b21d6]"
                    title="Max Jobs Allowed"
                  />
                </div>
              </div>
              <div>
                <label className="block text-[11px] font-semibold text-[#6e6b80] mb-1">
                  Growth Plan (₹) &amp; Job Limit
                </label>
                <div className="grid grid-cols-2 gap-1.5">
                  <input
                    type="number"
                    min={199}
                    value={growthPlanPrice}
                    onChange={(e) => setGrowthPlanPrice(Number(e.target.value))}
                    className="w-full px-2.5 py-2 rounded-lg border border-[#eae6f4] font-bold"
                    title="Price in ₹"
                  />
                  <input
                    type="number"
                    min={1}
                    value={growthJobLimit}
                    onChange={(e) => setGrowthJobLimit(Number(e.target.value))}
                    className="w-full px-2.5 py-2 rounded-lg border border-[#eae6f4] font-bold text-[#6b21d6]"
                    title="Max Jobs Allowed"
                  />
                </div>
              </div>
              <div>
                <label className="block text-[11px] font-semibold text-[#6e6b80] mb-1">
                  Enterprise Plan (₹) &amp; Job Limit
                </label>
                <div className="grid grid-cols-2 gap-1.5">
                  <input
                    type="number"
                    min={499}
                    value={enterprisePlanPrice}
                    onChange={(e) => setEnterprisePlanPrice(Number(e.target.value))}
                    className="w-full px-2.5 py-2 rounded-lg border border-[#eae6f4] font-bold"
                    title="Price in ₹"
                  />
                  <input
                    type="number"
                    min={1}
                    value={enterpriseJobLimit}
                    onChange={(e) => setEnterpriseJobLimit(Number(e.target.value))}
                    className="w-full px-2.5 py-2 rounded-lg border border-[#eae6f4] font-bold text-[#6b21d6]"
                    title="Max Jobs Allowed"
                  />
                </div>
              </div>
            </div>
          </div>

          <div className="pt-4 border-t border-[#eae6f4] grid sm:grid-cols-2 gap-3.5">
            <div>
              <label className="block text-[11px] font-semibold text-[#6e6b80] mb-1">
                Platform Name
              </label>
              <input
                value={siteName}
                onChange={(e) => setSiteName(e.target.value)}
                className="w-full px-3 py-2 rounded-lg border border-[#eae6f4]"
              />
            </div>
            <div>
              <label className="block text-[11px] font-semibold text-[#6e6b80] mb-1">
                Support Email
              </label>
              <input
                value={supportEmail}
                onChange={(e) => setSupportEmail(e.target.value)}
                className="w-full px-3 py-2 rounded-lg border border-[#eae6f4]"
              />
            </div>
            <div>
              <label className="block text-[11px] font-semibold text-[#6e6b80] mb-1">
                Job Auto-Expiry (Days)
              </label>
              <input
                type="number"
                value={jobExpiryDays}
                onChange={(e) => setJobExpiryDays(Number(e.target.value))}
                className="w-full px-3 py-2 rounded-lg border border-[#eae6f4]"
              />
            </div>
            <label className="flex items-center gap-2.5 pt-5 cursor-pointer font-semibold text-[#161326]">
              <input
                type="checkbox"
                checked={autoApproveJobs}
                onChange={(e) => setAutoApproveJobs(e.target.checked)}
                className="w-4 h-4 accent-[#6b21d6]"
              />
              Auto-Approve Verified Employer Jobs
            </label>
          </div>

          <button
            type="submit"
            disabled={saving}
            className="px-5 py-2.5 rounded-xl bg-[#6b21d6] hover:bg-[#4c1d95] text-white text-[12.5px] font-bold inline-flex items-center gap-1.5 cursor-pointer"
          >
            <Save className="w-4 h-4" /> {saving ? 'Saving...' : 'Save Settings & Plan Prices'}
          </button>
        </form>
      </div>
    </DashboardShell>
  );
}
