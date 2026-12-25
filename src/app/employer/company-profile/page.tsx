'use client';

import { useEffect, useState } from 'react';
import Link from 'next/link';
import {
  MapPin,
  Globe,
  Copy,
  Check,
  ExternalLink,
  Upload,
  Eye,
  EyeOff,
  Building2,
  Save,
  BadgeCheck,
  FileCheck2,
} from 'lucide-react';
import { DashboardShell } from '@/components/DashboardShell';
import { useStore } from '@/lib/store';
import { api } from '@/lib/api';

function compressImage(file: File): Promise<string> {
  return new Promise((resolve, reject) => {
    const reader = new FileReader();
    reader.onload = () => {
      const img = new Image();
      img.onload = () => {
        const canvas = document.createElement('canvas');
        const size = 256;
        canvas.width = size;
        canvas.height = size;
        const ctx = canvas.getContext('2d');
        if (!ctx) return reject(new Error('Canvas error'));
        const min = Math.min(img.width, img.height);
        const sx = (img.width - min) / 2;
        const sy = (img.height - min) / 2;
        ctx.drawImage(img, sx, sy, min, min, 0, 0, size, size);
        resolve(canvas.toDataURL('image/jpeg', 0.82));
      };
      img.onerror = reject;
      img.src = String(reader.result);
    };
    reader.onerror = reject;
    reader.readAsDataURL(file);
  });
}

export default function CompanyProfilePage() {
  const { user, company, updateCompany } = useStore();
  const [name, setName] = useState(company.name);
  const [companyType, setCompanyType] = useState('Private Limited');
  const [kycDocType, setKycDocType] = useState('GST Certificate');
  const [kycDocNumber, setKycDocNumber] = useState('');
  const [kycDocUrl, setKycDocUrl] = useState('');
  const [kycFileName, setKycFileName] = useState('');
  const [country, setCountry] = useState('India');
  const [stateVal, setStateVal] = useState('Bihar');
  const [district, setDistrict] = useState('Patna');
  const [city, setCity] = useState('Patna');
  const [pincode, setPincode] = useState('');
  const [addressLine, setAddressLine] = useState('');
  const [masterLocs, setMasterLocs] = useState<
    Array<{ country: string; state: string; district: string; city: string; pincode?: string | null }>
  >([]);
  const [slug, setSlug] = useState('');
  const [isPublic, setIsPublic] = useState(true);
  const [industry, setIndustry] = useState(company.industry);
  const [companySize, setCompanySize] = useState('10–50 employees');
  const [website, setWebsite] = useState(company.website);
  const [location, setLocation] = useState(company.location);
  const [about, setAbout] = useState(company.about);
  const [logoUrl, setLogoUrl] = useState('');
  const [saving, setSaving] = useState(false);
  const [notice, setNotice] = useState('');
  const [copied, setCopied] = useState(false);

  useEffect(() => {
    api
      .getMasterLocations()
      .then((res) => setMasterLocs(res.locations || []))
      .catch(() => {});
  }, []);

  useEffect(() => {
    if (!user) return;
    const u = user as unknown as Record<string, unknown>;
    setName(String(u.companyName || company.name || user.name || ''));
    setCompanyType(String(u.companyType || 'Private Limited'));
    setKycDocType(String(u.kycDocType || 'GST Certificate'));
    setKycDocNumber(String(u.kycDocNumber || ''));
    setKycDocUrl(String(u.kycDocUrl || ''));
    setCountry(String(u.country || 'India'));
    setStateVal(String(u.state || 'Bihar'));
    setDistrict(String(u.district || 'Patna'));
    setCity(String(u.city || 'Patna'));
    setPincode(String(u.pincode || ''));
    setAddressLine(String(u.addressLine || ''));
    const defaultSlug = String(u.companySlug || '')
      || String(u.companyName || user.name || 'company')
        .toLowerCase()
        .replace(/[^a-z0-9]+/g, '-')
        .replace(/^-|-$/g, '');
    setSlug(defaultSlug);
    setIsPublic(u.isPublicCompany !== false);
    setIndustry(String(u.companyIndustry || company.industry || 'IT & Services'));
    setCompanySize(String(u.companySize || '10–50 employees'));
    setWebsite(String(u.companyWebsite || company.website || ''));
    setLocation(String(u.location || company.location || 'Patna, Bihar'));
    setAbout(String(u.companyAbout || company.about || ''));
    setLogoUrl(String(u.avatarUrl || ''));
  }, [user, company]);

  const publicUrl =
    typeof window !== 'undefined'
      ? `${window.location.origin}/c/${slug || user?.id || ''}`
      : `https://jobscrafter.in/c/${slug}`;

  const handleLogoUpload = async (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;
    try {
      const dataUrl = await compressImage(file);
      setLogoUrl(dataUrl);
      await api.updateProfile({ avatarUrl: dataUrl });
      setNotice('Company logo updated!');
      setTimeout(() => setNotice(''), 2500);
    } catch {
      setNotice('Could not upload image. Please pick a JPG/PNG file.');
    }
  };

  const handleTogglePublic = async () => {
    const next = !isPublic;
    setIsPublic(next);
    try {
      await api.updateProfile({ isPublicCompany: next, companySlug: slug });
      setNotice(next ? 'Public company page ENABLED!' : 'Public company page DISABLED (Private).');
      setTimeout(() => setNotice(''), 2500);
    } catch {
      setIsPublic(!next);
    }
  };

  const handleKycUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;
    setKycFileName(file.name);
    const reader = new FileReader();
    reader.onload = () => setKycDocUrl(String(reader.result || ''));
    reader.readAsDataURL(file);
  };

  const handleSave = async (e: React.FormEvent) => {
    e.preventDefault();
    setSaving(true);
    setNotice('');
    try {
      const cleanSlug = slug
        .trim()
        .toLowerCase()
        .replace(/[^a-z0-9-_]/g, '');
      setSlug(cleanSlug);
      const composedLoc = [city, district, stateVal].filter(Boolean).join(', ') || location;
      await api.updateProfile({
        companyName: name,
        companyType,
        kycDocType,
        kycDocNumber,
        kycDocUrl: kycDocUrl || null,
        country,
        state: stateVal,
        district,
        city,
        pincode,
        addressLine,
        companySlug: cleanSlug,
        isPublicCompany: isPublic,
        companySize,
        companyIndustry: industry,
        companyWebsite: website,
        location: composedLoc,
        companyAbout: about,
        avatarUrl: logoUrl || null,
      });
      updateCompany({ name, industry, website, location: composedLoc, about });
      setNotice('Company profile, KYC details & address saved!');
    } catch (err) {
      setNotice(err instanceof Error ? err.message : 'Failed to save changes');
    } finally {
      setSaving(false);
    }
  };

  const copyLink = () => {
    navigator.clipboard.writeText(publicUrl);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  return (
    <DashboardShell portal="employer">
      <div className="space-y-4">
        {/* Public Company Landing Page Control Card */}
        <div className="bg-gradient-to-r from-[#4c1d95] to-[#6b21d6] rounded-2xl p-5 text-white flex flex-col md:flex-row md:items-center justify-between gap-4">
          <div>
            <div className="flex items-center gap-2">
              <Globe className="w-4 h-4 text-[#facc15]" />
              <span className="text-[11px] font-bold uppercase tracking-wider text-[#facc15]">
                Shareable Company Landing Page
              </span>
            </div>
            <h1 className="text-base font-extrabold mt-1">
              {isPublic ? 'Your Company Page is LIVE' : 'Your Company Page is Private'}
            </h1>
            <p className="text-[12px] text-white/80 mt-0.5 break-all">{publicUrl}</p>
          </div>

          <div className="flex flex-wrap items-center gap-2 shrink-0">
            <button
              type="button"
              onClick={handleTogglePublic}
              className={`px-3.5 py-2 rounded-xl text-[12px] font-bold inline-flex items-center gap-1.5 cursor-pointer transition ${
                isPublic
                  ? 'bg-[#16a34a] text-white hover:bg-[#15803d]'
                  : 'bg-white/15 text-white hover:bg-white/25'
              }`}
            >
              {isPublic ? <Eye className="w-3.5 h-3.5" /> : <EyeOff className="w-3.5 h-3.5" />}
              {isPublic ? 'Public: ON' : 'Public: OFF'}
            </button>
            <button
              type="button"
              onClick={copyLink}
              className="px-3.5 py-2 rounded-xl bg-white text-[#4c1d95] text-[12px] font-bold inline-flex items-center gap-1.5 cursor-pointer"
            >
              {copied ? <Check className="w-3.5 h-3.5" /> : <Copy className="w-3.5 h-3.5" />}
              {copied ? 'Copied!' : 'Copy Link'}
            </button>
            {isPublic && slug && (
              <Link
                href={`/c/${slug}`}
                target="_blank"
                className="px-3.5 py-2 rounded-xl bg-[#facc15] text-[#161326] text-[12px] font-bold inline-flex items-center gap-1.5"
              >
                Preview <ExternalLink className="w-3.5 h-3.5" />
              </Link>
            )}
          </div>
        </div>

        {notice && (
          <div className="px-3.5 py-2 rounded-xl bg-[#f0fdf4] border border-[#bbf7d0] text-[#15803d] text-[12.5px] font-semibold">
            {notice}
          </div>
        )}

        {/* Company Details Form */}
        <form
          onSubmit={handleSave}
          className="bg-white rounded-2xl border border-[#eae6f4] p-5 space-y-4"
        >
          <div className="flex flex-wrap items-center justify-between gap-4 pb-4 border-b border-[#eae6f4]">
            <div className="flex items-center gap-3.5">
              {logoUrl ? (
                <img
                  src={logoUrl}
                  alt={name}
                  className="w-14 h-14 rounded-xl object-cover border border-[#eae6f4]"
                />
              ) : (
                <div className="w-14 h-14 rounded-xl bg-[#f3eeff] text-[#5b1bc4] font-black text-lg flex items-center justify-center">
                  <Building2 className="w-6 h-6" />
                </div>
              )}
              <div>
                <h2 className="text-[15px] font-bold text-[#161326] flex items-center gap-1.5">
                  {name || 'Your Company'}
                  {Boolean((user as unknown as Record<string, unknown>)?.isVerified) && (
                    <span className="inline-flex items-center gap-0.5 px-2 py-0.5 rounded-full bg-[#e0f2fe] text-[#0284c7] text-[10.5px] font-bold">
                      <BadgeCheck className="w-3.5 h-3.5" /> Verified
                    </span>
                  )}
                </h2>
                <p className="text-[12px] text-[#6e6b80] flex items-center gap-1">
                  <MapPin className="w-3.5 h-3.5" /> {city}, {stateVal}, {country}
                </p>
              </div>
            </div>

            <label className="px-3.5 py-2 rounded-xl border border-[#6b21d6] text-[#6b21d6] hover:bg-[#f3eeff] text-[12px] font-semibold inline-flex items-center gap-1.5 cursor-pointer">
              <Upload className="w-3.5 h-3.5" />
              Change Company Logo
              <input type="file" accept="image/*" onChange={handleLogoUpload} className="hidden" />
            </label>
          </div>

          <div className="grid sm:grid-cols-2 gap-3.5 text-[12.5px]">
            <div>
              <label className="block text-[11.5px] font-semibold text-[#6e6b80] mb-1">
                Company Name
              </label>
              <input
                value={name}
                onChange={(e) => setName(e.target.value)}
                required
                className="w-full px-3 py-2 rounded-lg border border-[#eae6f4]"
              />
            </div>
            <div>
              <label className="block text-[11.5px] font-semibold text-[#6e6b80] mb-1">
                Public Page URL Slug (jobscrafter.in/c/...)
              </label>
              <input
                value={slug}
                onChange={(e) => setSlug(e.target.value)}
                placeholder="dleaftech"
                className="w-full px-3 py-2 rounded-lg border border-[#eae6f4]"
              />
            </div>
            <div>
              <label className="block text-[11.5px] font-semibold text-[#6e6b80] mb-1">
                Industry
              </label>
              <input
                value={industry}
                onChange={(e) => setIndustry(e.target.value)}
                className="w-full px-3 py-2 rounded-lg border border-[#eae6f4]"
              />
            </div>
            <div>
              <label className="block text-[11.5px] font-semibold text-[#6e6b80] mb-1">
                Company Size
              </label>
              <input
                value={companySize}
                onChange={(e) => setCompanySize(e.target.value)}
                placeholder="50–200 employees"
                className="w-full px-3 py-2 rounded-lg border border-[#eae6f4]"
              />
            </div>
            <div>
              <label className="block text-[11.5px] font-semibold text-[#6e6b80] mb-1">
                Website
              </label>
              <input
                value={website}
                onChange={(e) => setWebsite(e.target.value)}
                placeholder="https://company.com"
                className="w-full px-3 py-2 rounded-lg border border-[#eae6f4]"
              />
            </div>
            <div>
              <label className="block text-[11.5px] font-semibold text-[#6e6b80] mb-1">
                Company Entity Type * (Individual Not Allowed)
              </label>
              <select
                required
                value={companyType}
                onChange={(e) => setCompanyType(e.target.value)}
                className="w-full px-3 py-2 rounded-lg border border-[#eae6f4] bg-white font-semibold"
              >
                <option value="Proprietorship">Proprietorship</option>
                <option value="Private Limited">Private Limited</option>
                <option value="LLP">LLP</option>
                <option value="NGO">NGO</option>
              </select>
            </div>
            <div>
              <label className="block text-[11.5px] font-semibold text-[#6e6b80] mb-1">
                Country *
              </label>
              <select
                value={country}
                onChange={(e) => setCountry(e.target.value)}
                className="w-full px-3 py-2 rounded-lg border border-[#eae6f4] bg-white"
              >
                {Array.from(new Set(['India', ...masterLocs.map((l) => l.country)])).map((c) => (
                  <option key={c} value={c}>
                    {c}
                  </option>
                ))}
              </select>
            </div>
            <div>
              <label className="block text-[11.5px] font-semibold text-[#6e6b80] mb-1">
                State *
              </label>
              <select
                value={stateVal}
                onChange={(e) => {
                  const st = e.target.value;
                  setStateVal(st);
                  const first = masterLocs.find((l) => l.state === st);
                  if (first) {
                    setDistrict(first.district);
                    setCity(first.city);
                    if (first.pincode) setPincode(first.pincode);
                  }
                }}
                className="w-full px-3 py-2 rounded-lg border border-[#eae6f4] bg-white"
              >
                {Array.from(
                  new Set([
                    stateVal,
                    ...masterLocs.filter((l) => l.country === country).map((l) => l.state),
                  ]),
                )
                  .filter(Boolean)
                  .map((st) => (
                    <option key={st} value={st}>
                      {st}
                    </option>
                  ))}
              </select>
            </div>
            <div>
              <label className="block text-[11.5px] font-semibold text-[#6e6b80] mb-1">
                District *
              </label>
              <select
                value={district}
                onChange={(e) => {
                  const d = e.target.value;
                  setDistrict(d);
                  const first = masterLocs.find((l) => l.state === stateVal && l.district === d);
                  if (first) {
                    setCity(first.city);
                    if (first.pincode) setPincode(first.pincode);
                  }
                }}
                className="w-full px-3 py-2 rounded-lg border border-[#eae6f4] bg-white"
              >
                {Array.from(
                  new Set([
                    district,
                    ...masterLocs.filter((l) => l.state === stateVal).map((l) => l.district),
                  ]),
                )
                  .filter(Boolean)
                  .map((d) => (
                    <option key={d} value={d}>
                      {d}
                    </option>
                  ))}
              </select>
            </div>
            <div>
              <label className="block text-[11.5px] font-semibold text-[#6e6b80] mb-1">
                City *
              </label>
              <input
                value={city}
                onChange={(e) => setCity(e.target.value)}
                className="w-full px-3 py-2 rounded-lg border border-[#eae6f4]"
              />
            </div>
            <div>
              <label className="block text-[11.5px] font-semibold text-[#6e6b80] mb-1">
                Pin Code
              </label>
              <input
                value={pincode}
                onChange={(e) => setPincode(e.target.value)}
                placeholder="800001"
                className="w-full px-3 py-2 rounded-lg border border-[#eae6f4]"
              />
            </div>
            <div className="sm:col-span-2">
              <label className="block text-[11.5px] font-semibold text-[#6e6b80] mb-1">
                Full Street / Office Address
              </label>
              <input
                value={addressLine}
                onChange={(e) => setAddressLine(e.target.value)}
                placeholder="Building, Floor, Road / Landmark"
                className="w-full px-3 py-2 rounded-lg border border-[#eae6f4]"
              />
            </div>

            {/* KYC Verification Documents */}
            <div className="sm:col-span-2 p-3.5 rounded-xl bg-[#faf8ff] border border-[#e3dbf5] grid sm:grid-cols-3 gap-3">
              <div className="sm:col-span-3 flex items-center gap-1.5 text-[12px] font-bold text-[#4c1d95]">
                <FileCheck2 className="w-4 h-4" /> Company KYC Verification (Required for Verified Blue Tick)
              </div>
              <div>
                <label className="block text-[11px] font-semibold text-[#6e6b80] mb-1">
                  Document Type
                </label>
                <select
                  value={kycDocType}
                  onChange={(e) => setKycDocType(e.target.value)}
                  className="w-full px-2.5 py-2 rounded-lg border border-[#eae6f4] bg-white"
                >
                  <option value="GST Certificate">GST Certificate</option>
                  <option value="CIN / Incorporation">CIN / Incorporation</option>
                  <option value="MSME / Udyam">MSME / Udyam</option>
                  <option value="Company PAN">Company PAN</option>
                  <option value="NGO Registration">NGO Registration</option>
                </select>
              </div>
              <div>
                <label className="block text-[11px] font-semibold text-[#6e6b80] mb-1">
                  Document Number *
                </label>
                <input
                  value={kycDocNumber}
                  onChange={(e) => setKycDocNumber(e.target.value)}
                  placeholder="e.g. 10AABCU9603R1ZM"
                  className="w-full px-2.5 py-2 rounded-lg border border-[#eae6f4] bg-white font-semibold"
                />
              </div>
              <div>
                <label className="block text-[11px] font-semibold text-[#6e6b80] mb-1">
                  Upload Document (PDF / Image)
                </label>
                <label className="w-full px-2.5 py-2 rounded-lg border border-dashed border-[#6b21d6] bg-white text-[#6b21d6] font-semibold text-[11.5px] flex items-center justify-center gap-1.5 cursor-pointer truncate">
                  <Upload className="w-3.5 h-3.5 shrink-0" />
                  <span className="truncate">
                    {kycFileName || (kycDocUrl ? 'Document Uploaded ✓' : 'Choose File')}
                  </span>
                  <input
                    type="file"
                    accept=".pdf,image/*"
                    onChange={handleKycUpload}
                    className="hidden"
                  />
                </label>
              </div>
            </div>
            <div className="sm:col-span-2">
              <label className="block text-[11.5px] font-semibold text-[#6e6b80] mb-1">
                About Company (shown on public landing page)
              </label>
              <textarea
                rows={3}
                value={about}
                onChange={(e) => setAbout(e.target.value)}
                className="w-full px-3 py-2 rounded-lg border border-[#eae6f4]"
              />
            </div>
          </div>

          <div className="flex items-center justify-between pt-2">
            <Link
              href="/employer/pricing"
              className="text-[12px] font-semibold text-[#6b21d6] hover:underline"
            >
              Manage Hiring Plan →
            </Link>
            <button
              type="submit"
              disabled={saving}
              className="px-5 py-2 rounded-xl bg-[#6b21d6] hover:bg-[#4c1d95] text-white text-[12.5px] font-semibold inline-flex items-center gap-1.5 cursor-pointer"
            >
              <Save className="w-3.5 h-3.5" />
              {saving ? 'Saving...' : 'Save Company Profile'}
            </button>
          </div>
        </form>
      </div>
    </DashboardShell>
  );
}
