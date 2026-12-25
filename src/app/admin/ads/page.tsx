'use client';

import { useEffect, useState } from 'react';
import { Megaphone, Plus, Trash2, Power, MousePointerClick, ExternalLink, Pencil, X } from 'lucide-react';
import { DashboardShell } from '@/components/DashboardShell';
import { api } from '@/lib/api';

interface AdItem {
  id: string;
  title: string;
  sponsor: string;
  subtitle: string;
  ctaText: string;
  targetUrl: string;
  imageUrl?: string;
  placement: string;
  bgTheme: string;
  ratingText?: string;
  isActive: boolean;
  clicks: number;
}

export default function AdminAdsPage() {
  const [ads, setAds] = useState<AdItem[]>([]);
  const [title, setTitle] = useState('');
  const [sponsor, setSponsor] = useState('');
  const [subtitle, setSubtitle] = useState('');
  const [ctaText, setCtaText] = useState('Enroll Now →');
  const [targetUrl, setTargetUrl] = useState('https://jobscrafter.in/jobs');
  const [placement, setPlacement] = useState<'TOP_BANNER' | 'FEED_INLINE'>('TOP_BANNER');
  const [bgTheme, setBgTheme] = useState<'teal' | 'gradient' | 'purple' | 'slate'>('teal');
  const [ratingText, setRatingText] = useState('');
  const [editingId, setEditingId] = useState<string | null>(null);
  const [saving, setSaving] = useState(false);
  const [notice, setNotice] = useState('');

  const load = async () => {
    try {
      const data = await api.adminGetAds();
      setAds(data as unknown as AdItem[]);
    } catch {
      // ignore
    }
  };

  useEffect(() => {
    load();
  }, []);

  const resetForm = () => {
    setEditingId(null);
    setTitle('');
    setSponsor('');
    setSubtitle('');
    setCtaText('Enroll Now →');
    setTargetUrl('https://jobscrafter.in/jobs');
    setPlacement('TOP_BANNER');
    setBgTheme('teal');
    setRatingText('');
  };

  const startEdit = (ad: AdItem) => {
    setEditingId(ad.id);
    setTitle(ad.title);
    setSponsor(ad.sponsor);
    setSubtitle(ad.subtitle);
    setCtaText(ad.ctaText);
    setTargetUrl(ad.targetUrl);
    setPlacement(ad.placement === 'FEED_INLINE' ? 'FEED_INLINE' : 'TOP_BANNER');
    setBgTheme(
      (['teal', 'gradient', 'purple', 'slate'].includes(ad.bgTheme)
        ? ad.bgTheme
        : 'teal') as 'teal' | 'gradient' | 'purple' | 'slate',
    );
    setRatingText(ad.ratingText || '');
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const createAd = async (e: React.FormEvent) => {
    e.preventDefault();
    setSaving(true);
    setNotice('');
    try {
      const payload = {
        title,
        sponsor: sponsor || title,
        subtitle,
        ctaText,
        targetUrl,
        placement,
        bgTheme,
        ratingText: ratingText || undefined,
      };
      if (editingId) {
        await api.adminUpdateAd(editingId, payload);
        setNotice('Banner Ad updated live!');
      } else {
        await api.adminCreateAd(payload);
        setNotice('Banner Ad published live to Website & Android App!');
      }
      resetForm();
      await load();
    } catch (err) {
      setNotice(err instanceof Error ? err.message : 'Failed to save ad');
    } finally {
      setSaving(false);
    }
  };

  const toggleAd = async (ad: AdItem) => {
    await api.adminUpdateAd(ad.id, { isActive: !ad.isActive });
    await load();
  };

  const removeAd = async (id: string) => {
    await api.adminDeleteAd(id);
    await load();
  };

  return (
    <DashboardShell portal="admin">
      <div className="space-y-5">
        <div>
          <h1 className="text-lg font-extrabold text-[#161326] flex items-center gap-2">
            <Megaphone className="w-5 h-5 text-[#6b21d6]" /> Banner Ads &amp; Marketing Manager
          </h1>
          <p className="text-[12px] text-[#6e6b80]">
            Publish Top Banner Ads &amp; In-Feed Sponsored Cards directly to the Android App &amp;
            Website in real time.
          </p>
        </div>

        {notice && (
          <div className="px-3.5 py-2 rounded-xl bg-[#dcfce7] text-[#15803d] text-[12px] font-semibold">
            ✓ {notice}
          </div>
        )}

        {/* Create New Banner Ad Form */}
        <form
          onSubmit={createAd}
          className="bg-white rounded-2xl border border-[#eae6f4] p-5 space-y-3.5"
        >
          <div className="flex items-center justify-between">
            <h2 className="text-[14px] font-bold text-[#161326]">
              {editingId ? 'Edit Ad Campaign' : 'Create New Ad Campaign'}
            </h2>
            {editingId && (
              <button
                type="button"
                onClick={resetForm}
                className="text-[11.5px] font-semibold text-[#6e6b80] hover:text-[#161326] inline-flex items-center gap-1 cursor-pointer"
              >
                <X className="w-3.5 h-3.5" /> Cancel Edit
              </button>
            )}
          </div>
          <div className="grid sm:grid-cols-2 gap-3 text-[12.5px]">
            <div>
              <label className="block text-[11px] font-semibold text-[#6e6b80] mb-1">
                Ad Headline *
              </label>
              <input
                required
                value={title}
                onChange={(e) => setTitle(e.target.value)}
                placeholder="Ad · upGrad Skill Academy"
                className="w-full px-3 py-2 rounded-lg border border-[#eae6f4]"
              />
            </div>
            <div>
              <label className="block text-[11px] font-semibold text-[#6e6b80] mb-1">
                Sponsor / Brand Name
              </label>
              <input
                value={sponsor}
                onChange={(e) => setSponsor(e.target.value)}
                placeholder="upGrad / Coursera / Amazon Pay"
                className="w-full px-3 py-2 rounded-lg border border-[#eae6f4]"
              />
            </div>
            <div className="sm:col-span-2">
              <label className="block text-[11px] font-semibold text-[#6e6b80] mb-1">
                Ad Description / Offer Copy *
              </label>
              <input
                required
                value={subtitle}
                onChange={(e) => setSubtitle(e.target.value)}
                placeholder="Job-Ready Courses: Advanced Excel, Tally & Digital Marketing. 100% Placement Support!"
                className="w-full px-3 py-2 rounded-lg border border-[#eae6f4]"
              />
            </div>
            <div>
              <label className="block text-[11px] font-semibold text-[#6e6b80] mb-1">
                Placement
              </label>
              <select
                value={placement}
                onChange={(e) => setPlacement(e.target.value as 'TOP_BANNER' | 'FEED_INLINE')}
                className="w-full px-3 py-2 rounded-lg border border-[#eae6f4]"
              >
                <option value="TOP_BANNER">Top Banner (Above Recommended Jobs)</option>
                <option value="FEED_INLINE">In-Feed Sponsored Card (Between Jobs)</option>
              </select>
            </div>
            <div>
              <label className="block text-[11px] font-semibold text-[#6e6b80] mb-1">
                Banner Theme
              </label>
              <select
                value={bgTheme}
                onChange={(e) =>
                  setBgTheme(e.target.value as 'teal' | 'gradient' | 'purple' | 'slate')
                }
                className="w-full px-3 py-2 rounded-lg border border-[#eae6f4]"
              >
                <option value="teal">Soft Aqua / Teal Banner</option>
                <option value="gradient">Vibrant Blue-Orange Gradient</option>
                <option value="purple">Royal Purple Sponsored Card</option>
                <option value="slate">Clean White Corporate Card</option>
              </select>
            </div>
            <div>
              <label className="block text-[11px] font-semibold text-[#6e6b80] mb-1">
                CTA Button Text
              </label>
              <input
                value={ctaText}
                onChange={(e) => setCtaText(e.target.value)}
                placeholder="Enroll Now →"
                className="w-full px-3 py-2 rounded-lg border border-[#eae6f4]"
              />
            </div>
            <div>
              <label className="block text-[11px] font-semibold text-[#6e6b80] mb-1">
                Target Redirect URL *
              </label>
              <input
                required
                value={targetUrl}
                onChange={(e) => setTargetUrl(e.target.value)}
                placeholder="https://..."
                className="w-full px-3 py-2 rounded-lg border border-[#eae6f4]"
              />
            </div>
            <div className="sm:col-span-2">
              <label className="block text-[11px] font-semibold text-[#6e6b80] mb-1">
                Optional Rating / Meta Badge (e.g. 4.8 (25K+ Students) · Certificate)
              </label>
              <input
                value={ratingText}
                onChange={(e) => setRatingText(e.target.value)}
                placeholder="4.8 (25K+ Students) · 100% Online · Certificate"
                className="w-full px-3 py-2 rounded-lg border border-[#eae6f4]"
              />
            </div>
          </div>

          <button
            type="submit"
            disabled={saving}
            className="px-5 py-2 rounded-xl bg-[#6b21d6] hover:bg-[#4c1d95] text-white text-[12.5px] font-semibold inline-flex items-center gap-1.5 cursor-pointer"
          >
            <Plus className="w-4 h-4" />{' '}
            {saving ? 'Saving...' : editingId ? 'Save Ad Changes' : 'Publish Live Ad'}
          </button>
        </form>

        {/* Active & Paused Campaigns */}
        <div className="bg-white rounded-2xl border border-[#eae6f4] p-5 space-y-3">
          <h2 className="text-[14px] font-extrabold text-[#161326]">
            All Ad Campaigns ({ads.length})
          </h2>
          <div className="space-y-3">
            {ads.map((ad) => (
              <div
                key={ad.id}
                className="p-4 rounded-xl border border-[#eae6f4] flex flex-col sm:flex-row sm:items-center justify-between gap-3"
              >
                <div className="space-y-1">
                  <div className="flex flex-wrap items-center gap-2">
                    <span className="px-2 py-0.5 rounded bg-[#f3eeff] text-[#5b1bc4] text-[10px] font-bold">
                      {ad.placement}
                    </span>
                    <span
                      className={`px-2 py-0.5 rounded text-[10px] font-bold ${
                        ad.isActive
                          ? 'bg-[#dcfce7] text-[#15803d]'
                          : 'bg-[#f1f5f9] text-[#64748b]'
                      }`}
                    >
                      {ad.isActive ? 'ACTIVE' : 'PAUSED'}
                    </span>
                    <span className="text-[11px] text-[#6e6b80] inline-flex items-center gap-1">
                      <MousePointerClick className="w-3 h-3" /> {ad.clicks} clicks
                    </span>
                  </div>
                  <p className="text-[13.5px] font-bold text-[#161326]">{ad.title}</p>
                  <p className="text-[12px] text-[#6e6b80]">{ad.subtitle}</p>
                  <a
                    href={ad.targetUrl}
                    target="_blank"
                    rel="noreferrer"
                    className="text-[11px] text-[#6b21d6] hover:underline inline-flex items-center gap-1"
                  >
                    {ad.targetUrl} <ExternalLink className="w-3 h-3" />
                  </a>
                </div>

                <div className="flex items-center gap-1.5 shrink-0">
                  <button
                    type="button"
                    onClick={() => startEdit(ad)}
                    className="p-1.5 rounded-lg text-[#6b21d6] hover:bg-[#f3eeff] cursor-pointer"
                    title="Edit Ad"
                  >
                    <Pencil className="w-3.5 h-3.5" />
                  </button>
                  <button
                    type="button"
                    onClick={() => toggleAd(ad)}
                    className="px-3 py-1.5 rounded-lg border border-[#eae6f4] text-[11.5px] font-semibold inline-flex items-center gap-1 cursor-pointer hover:bg-[#f5f3fb]"
                  >
                    <Power className="w-3.5 h-3.5" /> {ad.isActive ? 'Pause' : 'Activate'}
                  </button>
                  <button
                    type="button"
                    onClick={() => removeAd(ad.id)}
                    className="p-1.5 rounded-lg text-[#dc2626] hover:bg-[#fee2e2] cursor-pointer"
                    title="Delete Ad"
                  >
                    <Trash2 className="w-4 h-4" />
                  </button>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </DashboardShell>
  );
}
