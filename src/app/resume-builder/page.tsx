'use client';

import { useEffect, useState } from 'react';
import Link from 'next/link';
import { useRouter } from 'next/navigation';
import {
  Download,
  Plus,
  Trash2,
  Save,
  Globe,
  Mail,
  Phone,
  MapPin,
  Linkedin,
  Github,
  Camera,
  X,
} from 'lucide-react';
import { DashboardShell } from '@/components/DashboardShell';
import { useStore } from '@/lib/store';
import { api } from '@/lib/api';

interface ExpEntry {
  id: string;
  role: string;
  company: string;
  period: string;
  bullets: string;
}

interface EduEntry {
  id: string;
  degree: string;
  school: string;
  year: string;
  grade: string;
}

interface ProjectEntry {
  id: string;
  title: string;
  stack: string;
  desc: string;
}

type TemplateId = 'violet' | 'navy' | 'slate' | 'emerald';

const UNIFIED_RESUME_TEMPLATES: Array<{
  id: TemplateId;
  name: string;
  primary: string;
  tint: string;
}> = [
  { id: 'violet', name: 'Modern Violet', primary: '#5b1bc4', tint: '#f3eeff' },
  { id: 'navy', name: 'Corporate Navy', primary: '#1e3a8a', tint: '#eff6ff' },
  { id: 'slate', name: 'Minimal Slate', primary: '#0f172a', tint: '#f1f5f9' },
  { id: 'emerald', name: 'Emerald Creative', primary: '#047857', tint: '#ecfdf5' },
];

function compressPhoto(file: File): Promise<string> {
  return new Promise((resolve, reject) => {
    const reader = new FileReader();
    reader.onload = () => {
      const img = new Image();
      img.onload = () => {
        const canvas = document.createElement('canvas');
        const size = 240;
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

export default function ResumeBuilderPage() {
  const router = useRouter();
  const { user, authLoaded, updateProfile } = useStore();
  const [template, setTemplate] = useState<TemplateId>('violet');
  const [activeTab, setActiveTab] = useState<'basics' | 'experience' | 'education' | 'projects' | 'skills'>('basics');

  const [photoUrl, setPhotoUrl] = useState('');
  const [name, setName] = useState('');
  const [headline, setHeadline] = useState('');
  const [phone, setPhone] = useState('');
  const [email, setEmail] = useState('');
  const [location, setLocation] = useState('');
  const [linkedin, setLinkedin] = useState('');
  const [github, setGithub] = useState('');
  const [summary, setSummary] = useState('');
  const [experiences, setExperiences] = useState<ExpEntry[]>([]);
  const [educations, setEducations] = useState<EduEntry[]>([]);
  const [projects, setProjects] = useState<ProjectEntry[]>([]);
  const [skillInput, setSkillInput] = useState('');
  const [skills, setSkills] = useState<string[]>([]);
  const [languages, setLanguages] = useState('Hindi, English');
  const [saving, setSaving] = useState(false);
  const [savedNotice, setSavedNotice] = useState('');

  useEffect(() => {
    if (!authLoaded) return;
    if (!user) {
      router.replace('/login?next=/resume-builder');
      return;
    }
    const u = user as unknown as Record<string, unknown>;
    const rj = (u.resumeJson as Record<string, unknown>) || {};
    setPhotoUrl(String(rj.photoUrl || u.avatarUrl || ''));
    setName(String(rj.name || user.name || ''));
    setHeadline(String(rj.headline || u.headline || u.roleTitle || ''));
    setPhone(String(rj.phone || u.phone || ''));
    setEmail(String(rj.email || user.email || ''));
    setLocation(String(rj.location || u.location || ''));
    setLinkedin(String(rj.linkedin || u.linkedinUrl || ''));
    setGithub(String(rj.github || u.githubUrl || ''));
    setSummary(String(rj.summary || u.summary || ''));
    if (rj.template && UNIFIED_RESUME_TEMPLATES.some((t) => t.id === rj.template)) {
      setTemplate(rj.template as TemplateId);
    }
    if (Array.isArray(rj.experiences)) setExperiences(rj.experiences as ExpEntry[]);
    else if (u.experience) {
      setExperiences([
        { id: 'e1', role: String(u.roleTitle || 'Experience'), company: '', period: '', bullets: String(u.experience) },
      ]);
    }
    if (Array.isArray(rj.educations)) setEducations(rj.educations as EduEntry[]);
    else if (u.education) {
      setEducations([{ id: 'ed1', degree: String(u.education), school: '', year: '', grade: '' }]);
    }
    if (Array.isArray(rj.projects)) setProjects(rj.projects as ProjectEntry[]);
    if (Array.isArray(rj.skills)) setSkills(rj.skills as string[]);
    else if (Array.isArray(u.skills)) setSkills(u.skills as string[]);
    if (rj.languages) setLanguages(String(rj.languages));
    else if (Array.isArray(u.languages)) setLanguages((u.languages as string[]).join(', '));
  }, [authLoaded, user, router]);

  const tpl = UNIFIED_RESUME_TEMPLATES.find((t) => t.id === template) || UNIFIED_RESUME_TEMPLATES[0];

  const handlePhotoUpload = async (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;
    try {
      const dataUrl = await compressPhoto(file);
      setPhotoUrl(dataUrl);
      await api.updateProfile({ avatarUrl: dataUrl });
      setSavedNotice('Resume & profile photo updated!');
      setTimeout(() => setSavedNotice(''), 2500);
    } catch {
      setSavedNotice('Could not process photo. Pick a JPG/PNG image.');
    }
  };

  const addSkill = () => {
    const v = skillInput.trim();
    if (!v || skills.includes(v)) return;
    setSkills((s) => [...s, v]);
    setSkillInput('');
  };

  const handleSave = async () => {
    setSaving(true);
    const resumePayload = {
      template,
      photoUrl,
      name,
      headline,
      phone,
      email,
      location,
      linkedin,
      github,
      summary,
      experiences,
      educations,
      projects,
      skills,
      languages,
    };
    try {
      await api.updateProfile({
        name,
        phone,
        location,
        headline,
        avatarUrl: photoUrl || null,
        linkedinUrl: linkedin,
        githubUrl: github,
        summary,
        education: educations.map((e) => `${e.degree}${e.school ? ` — ${e.school}` : ''}`).join(' | '),
        experience: experiences.map((e) => `${e.role}${e.company ? ` at ${e.company}` : ''}`).join(' | '),
        projects: projects.map((p) => p.title).join(', '),
        skills,
        languages: languages.split(',').map((l) => l.trim()).filter(Boolean),
        resumeJson: resumePayload,
      });
      updateProfile({ name, phone, location, skills });
      setSavedNotice('Resume saved to your account!');
      setTimeout(() => setSavedNotice(''), 3000);
    } catch (err) {
      setSavedNotice(err instanceof Error ? err.message : 'Failed to save resume');
    } finally {
      setSaving(false);
    }
  };

  return (
    <DashboardShell portal="candidate">
      <div className="space-y-4">
        {/* Compact Action Bar */}
        <div className="print:hidden bg-white rounded-2xl border border-[#eae6f4] p-4 flex flex-wrap items-center justify-between gap-3">
          <div>
            <h1 className="text-[16px] font-extrabold text-[#161326]">ATS Resume Studio</h1>
            <p className="text-[11.5px] text-[#6e6b80]">
              Synced with your Jobscrafter mobile app & public portfolio
            </p>
          </div>
          <div className="flex flex-wrap items-center gap-2">
            <Link
              href="/candidate/portfolio"
              className="px-3 py-1.5 rounded-xl border border-[#eae6f4] text-[12px] font-semibold text-[#4c1d95] hover:bg-[#f3eeff] inline-flex items-center gap-1.5"
            >
              <Globe className="w-3.5 h-3.5" /> Public Portfolio
            </Link>
            <button
              type="button"
              disabled={saving}
              onClick={handleSave}
              className="px-3.5 py-1.5 rounded-xl bg-[#16a34a] hover:bg-[#15803d] text-white text-[12px] font-semibold inline-flex items-center gap-1.5 cursor-pointer"
            >
              <Save className="w-3.5 h-3.5" /> {saving ? 'Saving...' : 'Save Resume'}
            </button>
            <button
              type="button"
              onClick={() => window.print()}
              className="px-3.5 py-1.5 rounded-xl bg-[#6b21d6] hover:bg-[#4c1d95] text-white text-[12px] font-semibold inline-flex items-center gap-1.5 cursor-pointer"
            >
              <Download className="w-3.5 h-3.5" /> Download PDF
            </button>
          </div>
        </div>

        {savedNotice && (
          <div className="print:hidden px-3.5 py-2 rounded-xl bg-[#dcfce7] text-[#15803d] text-[12px] font-semibold">
            ✓ {savedNotice}
          </div>
        )}

        {/* Template Selector (Unified with Mobile App) */}
        <div className="print:hidden flex flex-wrap items-center gap-2">
          {UNIFIED_RESUME_TEMPLATES.map((t) => (
            <button
              key={t.id}
              type="button"
              onClick={() => setTemplate(t.id)}
              className={`px-3 py-1.5 rounded-xl text-[12px] font-semibold border flex items-center gap-2 cursor-pointer transition ${
                template === t.id
                  ? 'border-[#6b21d6] bg-[#f3eeff] text-[#4c1d95]'
                  : 'border-[#eae6f4] bg-white text-[#6e6b80]'
              }`}
            >
              <span className="w-3 h-3 rounded-full" style={{ backgroundColor: t.primary }} />
              {t.name}
            </button>
          ))}
        </div>

        <div className="grid lg:grid-cols-12 gap-4 items-start">
          {/* Left Compact Editor */}
          <div className="print:hidden lg:col-span-5 bg-white rounded-2xl border border-[#eae6f4] p-4 space-y-3.5">
            <div className="flex flex-wrap gap-1 border-b border-[#eae6f4] pb-2.5 text-[11.5px] font-semibold">
              {(['basics', 'experience', 'education', 'projects', 'skills'] as const).map((tab) => (
                <button
                  key={tab}
                  type="button"
                  onClick={() => setActiveTab(tab)}
                  className={`px-2.5 py-1 rounded-lg capitalize cursor-pointer ${
                    activeTab === tab ? 'bg-[#6b21d6] text-white' : 'text-[#6e6b80] hover:bg-[#f5f3fb]'
                  }`}
                >
                  {tab}
                </button>
              ))}
            </div>

            {activeTab === 'basics' && (
              <div className="space-y-2.5 text-[12px]">
                {/* Photo Change Control */}
                <div className="flex items-center gap-3 p-2.5 rounded-xl bg-[#f7f5fc] border border-[#eae6f4]">
                  {photoUrl ? (
                    <img
                      src={photoUrl}
                      alt="Resume Photo"
                      className="w-12 h-12 rounded-full object-cover border border-[#d8ccf4]"
                    />
                  ) : (
                    <div className="w-12 h-12 rounded-full bg-[#e9d5ff] text-[#5b1bc4] font-bold flex items-center justify-center">
                      {(name || 'U').slice(0, 1).toUpperCase()}
                    </div>
                  )}
                  <div className="flex-1">
                    <p className="text-[11.5px] font-bold text-[#161326]">Resume Photo</p>
                    <div className="flex items-center gap-2 mt-1">
                      <label className="px-2.5 py-1 rounded-lg bg-[#6b21d6] text-white text-[11px] font-semibold inline-flex items-center gap-1 cursor-pointer">
                        <Camera className="w-3 h-3" /> Change Photo
                        <input type="file" accept="image/*" onChange={handlePhotoUpload} className="hidden" />
                      </label>
                      {photoUrl && (
                        <button
                          type="button"
                          onClick={() => setPhotoUrl('')}
                          className="px-2 py-1 rounded-lg border border-[#eae6f4] text-[11px] text-[#dc2626] inline-flex items-center gap-0.5 cursor-pointer"
                        >
                          <X className="w-3 h-3" /> Remove
                        </button>
                      )}
                    </div>
                  </div>
                </div>

                {[
                  ['Full Name', name, setName],
                  ['Headline / Role', headline, setHeadline],
                  ['Phone', phone, setPhone],
                  ['Email', email, setEmail],
                  ['Location', location, setLocation],
                  ['LinkedIn', linkedin, setLinkedin],
                  ['GitHub / Portfolio', github, setGithub],
                ].map(([label, val, setter]) => (
                  <div key={String(label)}>
                    <label className="block text-[11px] font-semibold text-[#6e6b80] mb-0.5">
                      {String(label)}
                    </label>
                    <input
                      value={String(val)}
                      onChange={(e) => (setter as (v: string) => void)(e.target.value)}
                      className="w-full px-2.5 py-1.5 rounded-lg border border-[#eae6f4]"
                    />
                  </div>
                ))}
                <div>
                  <label className="block text-[11px] font-semibold text-[#6e6b80] mb-0.5">
                    Professional Summary
                  </label>
                  <textarea
                    rows={3}
                    value={summary}
                    onChange={(e) => setSummary(e.target.value)}
                    className="w-full px-2.5 py-1.5 rounded-lg border border-[#eae6f4]"
                  />
                </div>
              </div>
            )}

            {activeTab === 'experience' && (
              <div className="space-y-3 text-[12px]">
                {experiences.map((exp, idx) => (
                  <div key={exp.id} className="p-3 rounded-xl border border-[#eae6f4] space-y-2">
                    <div className="flex justify-between items-center">
                      <span className="font-bold text-[#4c1d95]">Experience #{idx + 1}</span>
                      <button
                        type="button"
                        onClick={() => setExperiences((l) => l.filter((x) => x.id !== exp.id))}
                        className="text-[#dc2626] cursor-pointer"
                      >
                        <Trash2 className="w-3.5 h-3.5" />
                      </button>
                    </div>
                    <input
                      placeholder="Role / Title"
                      value={exp.role}
                      onChange={(e) =>
                        setExperiences((l) =>
                          l.map((x) => (x.id === exp.id ? { ...x, role: e.target.value } : x)),
                        )
                      }
                      className="w-full px-2.5 py-1.5 rounded-lg border border-[#eae6f4]"
                    />
                    <div className="grid grid-cols-2 gap-2">
                      <input
                        placeholder="Company"
                        value={exp.company}
                        onChange={(e) =>
                          setExperiences((l) =>
                            l.map((x) => (x.id === exp.id ? { ...x, company: e.target.value } : x)),
                          )
                        }
                        className="px-2.5 py-1.5 rounded-lg border border-[#eae6f4]"
                      />
                      <input
                        placeholder="Period (e.g. 2024 – Present)"
                        value={exp.period}
                        onChange={(e) =>
                          setExperiences((l) =>
                            l.map((x) => (x.id === exp.id ? { ...x, period: e.target.value } : x)),
                          )
                        }
                        className="px-2.5 py-1.5 rounded-lg border border-[#eae6f4]"
                      />
                    </div>
                    <textarea
                      rows={3}
                      placeholder="Key achievements (one per line)"
                      value={exp.bullets}
                      onChange={(e) =>
                        setExperiences((l) =>
                          l.map((x) => (x.id === exp.id ? { ...x, bullets: e.target.value } : x)),
                        )
                      }
                      className="w-full px-2.5 py-1.5 rounded-lg border border-[#eae6f4]"
                    />
                  </div>
                ))}
                <button
                  type="button"
                  onClick={() =>
                    setExperiences((l) => [
                      ...l,
                      { id: `e_${Date.now()}`, role: '', company: '', period: '', bullets: '' },
                    ])
                  }
                  className="w-full py-2 rounded-xl border border-dashed border-[#6b21d6] text-[#6b21d6] font-semibold inline-flex items-center justify-center gap-1 cursor-pointer"
                >
                  <Plus className="w-3.5 h-3.5" /> Add Experience
                </button>
              </div>
            )}

            {activeTab === 'education' && (
              <div className="space-y-3 text-[12px]">
                {educations.map((ed, idx) => (
                  <div key={ed.id} className="p-3 rounded-xl border border-[#eae6f4] space-y-2">
                    <div className="flex justify-between items-center">
                      <span className="font-bold text-[#4c1d95]">Education #{idx + 1}</span>
                      <button
                        type="button"
                        onClick={() => setEducations((l) => l.filter((x) => x.id !== ed.id))}
                        className="text-[#dc2626] cursor-pointer"
                      >
                        <Trash2 className="w-3.5 h-3.5" />
                      </button>
                    </div>
                    <input
                      placeholder="Degree / Qualification"
                      value={ed.degree}
                      onChange={(e) =>
                        setEducations((l) =>
                          l.map((x) => (x.id === ed.id ? { ...x, degree: e.target.value } : x)),
                        )
                      }
                      className="w-full px-2.5 py-1.5 rounded-lg border border-[#eae6f4]"
                    />
                    <input
                      placeholder="School / University"
                      value={ed.school}
                      onChange={(e) =>
                        setEducations((l) =>
                          l.map((x) => (x.id === ed.id ? { ...x, school: e.target.value } : x)),
                        )
                      }
                      className="w-full px-2.5 py-1.5 rounded-lg border border-[#eae6f4]"
                    />
                    <div className="grid grid-cols-2 gap-2">
                      <input
                        placeholder="Year"
                        value={ed.year}
                        onChange={(e) =>
                          setEducations((l) =>
                            l.map((x) => (x.id === ed.id ? { ...x, year: e.target.value } : x)),
                          )
                        }
                        className="px-2.5 py-1.5 rounded-lg border border-[#eae6f4]"
                      />
                      <input
                        placeholder="Percentage / CGPA"
                        value={ed.grade}
                        onChange={(e) =>
                          setEducations((l) =>
                            l.map((x) => (x.id === ed.id ? { ...x, grade: e.target.value } : x)),
                          )
                        }
                        className="px-2.5 py-1.5 rounded-lg border border-[#eae6f4]"
                      />
                    </div>
                  </div>
                ))}
                <button
                  type="button"
                  onClick={() =>
                    setEducations((l) => [
                      ...l,
                      { id: `ed_${Date.now()}`, degree: '', school: '', year: '', grade: '' },
                    ])
                  }
                  className="w-full py-2 rounded-xl border border-dashed border-[#6b21d6] text-[#6b21d6] font-semibold inline-flex items-center justify-center gap-1 cursor-pointer"
                >
                  <Plus className="w-3.5 h-3.5" /> Add Education
                </button>
              </div>
            )}

            {activeTab === 'projects' && (
              <div className="space-y-3 text-[12px]">
                {projects.map((p, idx) => (
                  <div key={p.id} className="p-3 rounded-xl border border-[#eae6f4] space-y-2">
                    <div className="flex justify-between items-center">
                      <span className="font-bold text-[#4c1d95]">Project #{idx + 1}</span>
                      <button
                        type="button"
                        onClick={() => setProjects((l) => l.filter((x) => x.id !== p.id))}
                        className="text-[#dc2626] cursor-pointer"
                      >
                        <Trash2 className="w-3.5 h-3.5" />
                      </button>
                    </div>
                    <input
                      placeholder="Project Title"
                      value={p.title}
                      onChange={(e) =>
                        setProjects((l) =>
                          l.map((x) => (x.id === p.id ? { ...x, title: e.target.value } : x)),
                        )
                      }
                      className="w-full px-2.5 py-1.5 rounded-lg border border-[#eae6f4]"
                    />
                    <input
                      placeholder="Tech Stack / Tools"
                      value={p.stack}
                      onChange={(e) =>
                        setProjects((l) =>
                          l.map((x) => (x.id === p.id ? { ...x, stack: e.target.value } : x)),
                        )
                      }
                      className="w-full px-2.5 py-1.5 rounded-lg border border-[#eae6f4]"
                    />
                    <textarea
                      rows={2}
                      placeholder="Short description"
                      value={p.desc}
                      onChange={(e) =>
                        setProjects((l) =>
                          l.map((x) => (x.id === p.id ? { ...x, desc: e.target.value } : x)),
                        )
                      }
                      className="w-full px-2.5 py-1.5 rounded-lg border border-[#eae6f4]"
                    />
                  </div>
                ))}
                <button
                  type="button"
                  onClick={() =>
                    setProjects((l) => [...l, { id: `p_${Date.now()}`, title: '', stack: '', desc: '' }])
                  }
                  className="w-full py-2 rounded-xl border border-dashed border-[#6b21d6] text-[#6b21d6] font-semibold inline-flex items-center justify-center gap-1 cursor-pointer"
                >
                  <Plus className="w-3.5 h-3.5" /> Add Project
                </button>
              </div>
            )}

            {activeTab === 'skills' && (
              <div className="space-y-3 text-[12px]">
                <div className="flex gap-2">
                  <input
                    value={skillInput}
                    onChange={(e) => setSkillInput(e.target.value)}
                    onKeyDown={(e) => e.key === 'Enter' && (e.preventDefault(), addSkill())}
                    placeholder="Add skill (e.g. Excel, React, Sales)"
                    className="flex-1 px-2.5 py-1.5 rounded-lg border border-[#eae6f4]"
                  />
                  <button
                    type="button"
                    onClick={addSkill}
                    className="px-3 py-1.5 rounded-lg bg-[#6b21d6] text-white font-semibold cursor-pointer"
                  >
                    Add
                  </button>
                </div>
                <div className="flex flex-wrap gap-1.5">
                  {skills.map((sk) => (
                    <span
                      key={sk}
                      className="px-2.5 py-1 rounded-full bg-[#f3eeff] text-[#4c1d95] text-[11.5px] font-semibold inline-flex items-center gap-1"
                    >
                      {sk}
                      <button
                        type="button"
                        onClick={() => setSkills((s) => s.filter((x) => x !== sk))}
                        className="cursor-pointer"
                      >
                        ×
                      </button>
                    </span>
                  ))}
                </div>
                <div>
                  <label className="block text-[11px] font-semibold text-[#6e6b80] mb-0.5">
                    Languages
                  </label>
                  <input
                    value={languages}
                    onChange={(e) => setLanguages(e.target.value)}
                    className="w-full px-2.5 py-1.5 rounded-lg border border-[#eae6f4]"
                  />
                </div>
              </div>
            )}
          </div>

          {/* Right Live A4 Preview */}
          <div className="lg:col-span-7">
            <div className="bg-white rounded-2xl border border-[#eae6f4] shadow-sm overflow-hidden print:border-0 print:shadow-none">
              {/* Unified Template Header */}
              <div
                className="p-6 text-white flex items-center gap-4"
                style={{ backgroundColor: tpl.primary }}
              >
                {photoUrl && (
                  <img
                    src={photoUrl}
                    alt={name}
                    className="w-16 h-16 rounded-full object-cover border-2 border-white/80 shrink-0"
                  />
                )}
                <div className="min-w-0">
                  <h2 className="text-xl font-extrabold truncate">{name || 'Your Full Name'}</h2>
                  {headline && <p className="text-[12.5px] text-white/90">{headline}</p>}
                  <div className="flex flex-wrap items-center gap-3 mt-2 text-[11px] text-white/85">
                    {phone && (
                      <span className="inline-flex items-center gap-1">
                        <Phone className="w-3 h-3" /> {phone}
                      </span>
                    )}
                    {email && (
                      <span className="inline-flex items-center gap-1">
                        <Mail className="w-3 h-3" /> {email}
                      </span>
                    )}
                    {location && (
                      <span className="inline-flex items-center gap-1">
                        <MapPin className="w-3 h-3" /> {location}
                      </span>
                    )}
                    {linkedin && (
                      <span className="inline-flex items-center gap-1">
                        <Linkedin className="w-3 h-3" /> {linkedin}
                      </span>
                    )}
                    {github && (
                      <span className="inline-flex items-center gap-1">
                        <Github className="w-3 h-3" /> {github}
                      </span>
                    )}
                  </div>
                </div>
              </div>

              <div className="p-6 space-y-4 text-[12px] text-[#161326]">
                {summary && (
                  <section>
                    <h3
                      className="text-[11px] font-extrabold uppercase tracking-wider pb-1 border-b"
                      style={{ color: tpl.primary, borderColor: tpl.tint }}
                    >
                      Professional Summary
                    </h3>
                    <p className="mt-1.5 text-[#374151] leading-relaxed">{summary}</p>
                  </section>
                )}

                {experiences.length > 0 && (
                  <section>
                    <h3
                      className="text-[11px] font-extrabold uppercase tracking-wider pb-1 border-b"
                      style={{ color: tpl.primary, borderColor: tpl.tint }}
                    >
                      Work Experience
                    </h3>
                    <div className="mt-2 space-y-2.5">
                      {experiences.map((exp) => (
                        <div key={exp.id}>
                          <div className="flex justify-between font-bold">
                            <span>
                              {exp.role} {exp.company ? `· ${exp.company}` : ''}
                            </span>
                            <span className="text-[11px] text-[#6e6b80]">{exp.period}</span>
                          </div>
                          {exp.bullets && (
                            <ul className="list-disc pl-4 mt-1 space-y-0.5 text-[#374151]">
                              {exp.bullets.split('\n').filter(Boolean).map((b, i) => (
                                <li key={i}>{b}</li>
                              ))}
                            </ul>
                          )}
                        </div>
                      ))}
                    </div>
                  </section>
                )}

                {educations.length > 0 && (
                  <section>
                    <h3
                      className="text-[11px] font-extrabold uppercase tracking-wider pb-1 border-b"
                      style={{ color: tpl.primary, borderColor: tpl.tint }}
                    >
                      Education
                    </h3>
                    <div className="mt-2 space-y-1.5">
                      {educations.map((ed) => (
                        <div key={ed.id} className="flex justify-between">
                          <div>
                            <p className="font-bold">{ed.degree}</p>
                            <p className="text-[11.5px] text-[#6e6b80]">{ed.school}</p>
                          </div>
                          <div className="text-right text-[11px] text-[#6e6b80]">
                            <p>{ed.year}</p>
                            <p className="font-semibold text-[#161326]">{ed.grade}</p>
                          </div>
                        </div>
                      ))}
                    </div>
                  </section>
                )}

                {projects.length > 0 && (
                  <section>
                    <h3
                      className="text-[11px] font-extrabold uppercase tracking-wider pb-1 border-b"
                      style={{ color: tpl.primary, borderColor: tpl.tint }}
                    >
                      Projects
                    </h3>
                    <div className="mt-2 space-y-2">
                      {projects.map((p) => (
                        <div key={p.id}>
                          <p className="font-bold">
                            {p.title}{' '}
                            {p.stack && (
                              <span className="font-normal text-[11px] text-[#6e6b80]">
                                ({p.stack})
                              </span>
                            )}
                          </p>
                          <p className="text-[#374151]">{p.desc}</p>
                        </div>
                      ))}
                    </div>
                  </section>
                )}

                {skills.length > 0 && (
                  <section>
                    <h3
                      className="text-[11px] font-extrabold uppercase tracking-wider pb-1 border-b"
                      style={{ color: tpl.primary, borderColor: tpl.tint }}
                    >
                      Skills
                    </h3>
                    <div className="flex flex-wrap gap-1.5 mt-2">
                      {skills.map((sk) => (
                        <span
                          key={sk}
                          className="px-2.5 py-0.5 rounded-md text-[11px] font-semibold"
                          style={{ backgroundColor: tpl.tint, color: tpl.primary }}
                        >
                          {sk}
                        </span>
                      ))}
                    </div>
                  </section>
                )}

                {languages && (
                  <section>
                    <h3
                      className="text-[11px] font-extrabold uppercase tracking-wider pb-1 border-b"
                      style={{ color: tpl.primary, borderColor: tpl.tint }}
                    >
                      Languages
                    </h3>
                    <p className="mt-1.5 text-[#374151]">{languages}</p>
                  </section>
                )}
              </div>
            </div>
          </div>
        </div>
      </div>
    </DashboardShell>
  );
}
