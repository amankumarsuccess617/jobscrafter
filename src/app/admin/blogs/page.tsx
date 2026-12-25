'use client';

import { useEffect, useState } from 'react';
import Link from 'next/link';
import {
  FileText,
  Plus,
  Pencil,
  Trash2,
  Eye,
  EyeOff,
  ExternalLink,
  X,
  Upload,
  CheckCircle2,
} from 'lucide-react';
import { DashboardShell } from '@/components/DashboardShell';
import { api } from '@/lib/api';

interface BlogItem {
  id: string;
  title: string;
  slug: string;
  excerpt: string;
  content: string;
  coverImage?: string | null;
  category: string;
  authorName: string;
  tags: string[];
  isPublished: boolean;
  views: number;
  createdAt: string;
}

export default function AdminBlogsPage() {
  const [blogs, setBlogs] = useState<BlogItem[]>([]);
  const [editingId, setEditingId] = useState<string | null>(null);
  const [title, setTitle] = useState('');
  const [slug, setSlug] = useState('');
  const [category, setCategory] = useState('Career Tips');
  const [authorName, setAuthorName] = useState('Jobscrafter Editorial');
  const [tags, setTags] = useState('Jobs, Resume, Career');
  const [excerpt, setExcerpt] = useState('');
  const [content, setContent] = useState('');
  const [coverImage, setCoverImage] = useState('');
  const [isPublished, setIsPublished] = useState(true);
  const [saving, setSaving] = useState(false);
  const [notice, setNotice] = useState('');

  const load = async () => {
    try {
      const list = await api.adminGetBlogs();
      setBlogs(list as unknown as BlogItem[]);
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
    setSlug('');
    setCategory('Career Tips');
    setAuthorName('Jobscrafter Editorial');
    setTags('Jobs, Resume, Career');
    setExcerpt('');
    setContent('');
    setCoverImage('');
    setIsPublished(true);
  };

  const startEdit = (b: BlogItem) => {
    setEditingId(b.id);
    setTitle(b.title);
    setSlug(b.slug);
    setCategory(b.category);
    setAuthorName(b.authorName);
    setTags((b.tags || []).join(', '));
    setExcerpt(b.excerpt);
    setContent(b.content);
    setCoverImage(b.coverImage || '');
    setIsPublished(b.isPublished);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handleCoverUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;
    const reader = new FileReader();
    reader.onload = () => setCoverImage(String(reader.result || ''));
    reader.readAsDataURL(file);
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setSaving(true);
    setNotice('');
    try {
      const payload = {
        title,
        slug: slug.trim() || undefined,
        category,
        authorName,
        tags: tags
          .split(',')
          .map((t) => t.trim())
          .filter(Boolean),
        excerpt,
        content,
        coverImage: coverImage || null,
        isPublished,
      };
      if (editingId) {
        await api.adminUpdateBlog(editingId, payload);
        setNotice('Blog post updated & live on website + sitemap!');
      } else {
        await api.adminCreateBlog(payload);
        setNotice('New blog post published live to /blog & sitemap.xml!');
      }
      resetForm();
      await load();
    } catch (err) {
      setNotice(err instanceof Error ? err.message : 'Failed to save blog post');
    } finally {
      setSaving(false);
    }
  };

  return (
    <DashboardShell portal="admin">
      <div className="space-y-4">
        <div className="jc-fade-up bg-white rounded-2xl border border-[#eae6f4] px-5 py-4 flex flex-col sm:flex-row sm:items-center justify-between gap-2">
          <div>
            <h1 className="text-[18px] font-bold text-[#161326] flex items-center gap-2">
              <FileText className="w-5 h-5 text-[#6b21d6]" /> Blog &amp; Career Articles CMS
            </h1>
            <p className="text-[12px] text-[#6e6b80] mt-0.5">
              Publish SEO career articles, hiring guides, and updates directly to jobscrafter.in/blog
              &amp; sitemap.xml.
            </p>
          </div>
          <Link
            href="/blog"
            target="_blank"
            className="px-3 py-1.5 rounded-xl bg-[#f3eeff] text-[#6b21d6] text-[12px] font-semibold inline-flex items-center gap-1.5 self-start"
          >
            View Live Blog <ExternalLink className="w-3.5 h-3.5" />
          </Link>
        </div>

        {notice && (
          <div className="px-3.5 py-2 rounded-xl bg-[#dcfce7] text-[#15803d] text-[12px] font-semibold flex items-center gap-1.5">
            <CheckCircle2 className="w-4 h-4" /> {notice}
          </div>
        )}

        {/* Create / Edit Blog Form */}
        <form
          onSubmit={handleSubmit}
          className="bg-white rounded-2xl border border-[#eae6f4] p-5 space-y-3.5 text-[12px]"
        >
          <div className="flex items-center justify-between">
            <h2 className="text-[14.5px] font-bold text-[#161326]">
              {editingId ? 'Edit Blog Post' : 'Write & Publish New Blog Post'}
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

          <div className="grid sm:grid-cols-2 gap-3">
            <div className="sm:col-span-2">
              <label className="block text-[11px] font-semibold text-[#6e6b80] mb-1">
                Blog Title *
              </label>
              <input
                required
                value={title}
                onChange={(e) => setTitle(e.target.value)}
                placeholder="e.g. Top 10 Interview Tips for Freshers in Bihar"
                className="w-full px-3 py-2 rounded-lg border border-[#eae6f4]"
              />
            </div>
            <div>
              <label className="block text-[11px] font-semibold text-[#6e6b80] mb-1">
                Custom URL Slug (optional — auto-generated from title)
              </label>
              <input
                value={slug}
                onChange={(e) => setSlug(e.target.value)}
                placeholder="top-10-interview-tips-freshers"
                className="w-full px-3 py-2 rounded-lg border border-[#eae6f4]"
              />
            </div>
            <div>
              <label className="block text-[11px] font-semibold text-[#6e6b80] mb-1">
                Category
              </label>
              <select
                value={category}
                onChange={(e) => setCategory(e.target.value)}
                className="w-full px-3 py-2 rounded-lg border border-[#eae6f4] bg-white"
              >
                {[
                  'Career Tips',
                  'Resume Guide',
                  'Interview Prep',
                  'Employer Hiring',
                  'Job Market News',
                ].map((c) => (
                  <option key={c}>{c}</option>
                ))}
              </select>
            </div>
            <div>
              <label className="block text-[11px] font-semibold text-[#6e6b80] mb-1">
                Author Name
              </label>
              <input
                value={authorName}
                onChange={(e) => setAuthorName(e.target.value)}
                className="w-full px-3 py-2 rounded-lg border border-[#eae6f4]"
              />
            </div>
            <div>
              <label className="block text-[11px] font-semibold text-[#6e6b80] mb-1">
                Tags (comma separated)
              </label>
              <input
                value={tags}
                onChange={(e) => setTags(e.target.value)}
                className="w-full px-3 py-2 rounded-lg border border-[#eae6f4]"
              />
            </div>
            <div className="sm:col-span-2">
              <label className="block text-[11px] font-semibold text-[#6e6b80] mb-1">
                Cover Image (URL or Upload Image)
              </label>
              <div className="flex gap-2">
                <input
                  value={coverImage}
                  onChange={(e) => setCoverImage(e.target.value)}
                  placeholder="https://... or upload image"
                  className="flex-1 px-3 py-2 rounded-lg border border-[#eae6f4]"
                />
                <label className="px-3 py-2 rounded-lg border border-dashed border-[#6b21d6] text-[#6b21d6] font-semibold inline-flex items-center gap-1.5 cursor-pointer shrink-0">
                  <Upload className="w-3.5 h-3.5" /> Upload
                  <input type="file" accept="image/*" onChange={handleCoverUpload} className="hidden" />
                </label>
              </div>
            </div>
            <div className="sm:col-span-2">
              <label className="block text-[11px] font-semibold text-[#6e6b80] mb-1">
                Short Summary / Excerpt
              </label>
              <input
                value={excerpt}
                onChange={(e) => setExcerpt(e.target.value)}
                placeholder="1-2 sentence summary shown on the blog listing card..."
                className="w-full px-3 py-2 rounded-lg border border-[#eae6f4]"
              />
            </div>
            <div className="sm:col-span-2">
              <label className="block text-[11px] font-semibold text-[#6e6b80] mb-1">
                Full Article Content *
              </label>
              <textarea
                required
                rows={6}
                value={content}
                onChange={(e) => setContent(e.target.value)}
                placeholder="Write your full article here (use blank lines to separate paragraphs)..."
                className="w-full px-3 py-2 rounded-lg border border-[#eae6f4]"
              />
            </div>
            <label className="sm:col-span-2 flex items-center gap-2 font-semibold text-[#161326] cursor-pointer">
              <input
                type="checkbox"
                checked={isPublished}
                onChange={(e) => setIsPublished(e.target.checked)}
                className="accent-[#6b21d6]"
              />
              Publish immediately on Website &amp; Sitemap
            </label>
          </div>

          <button
            type="submit"
            disabled={saving}
            className="px-5 py-2 rounded-xl bg-[#6b21d6] hover:bg-[#4c1d95] text-white text-[12.5px] font-semibold inline-flex items-center gap-1.5 cursor-pointer"
          >
            <Plus className="w-4 h-4" />
            {saving ? 'Saving...' : editingId ? 'Save Blog Changes' : 'Publish Blog Post'}
          </button>
        </form>

        {/* All Blog Posts */}
        <div className="bg-white rounded-2xl border border-[#eae6f4] p-5 space-y-3">
          <h2 className="text-[14.5px] font-bold text-[#161326]">
            Published &amp; Draft Articles ({blogs.length})
          </h2>
          <div className="divide-y divide-[#f3eeff]">
            {blogs.map((b) => (
              <div
                key={b.id}
                className="py-3 flex flex-col sm:flex-row sm:items-center justify-between gap-3"
              >
                <div className="min-w-0">
                  <div className="flex flex-wrap items-center gap-1.5 mb-1">
                    <span className="px-2 py-0.5 rounded-full bg-[#f3eeff] text-[#6b21d6] text-[10px] font-bold">
                      {b.category}
                    </span>
                    <span
                      className={`px-2 py-0.5 rounded-full text-[10px] font-bold ${
                        b.isPublished
                          ? 'bg-[#dcfce7] text-[#15803d]'
                          : 'bg-[#f1f5f9] text-[#64748b]'
                      }`}
                    >
                      {b.isPublished ? 'PUBLISHED' : 'DRAFT'}
                    </span>
                    <span className="text-[11px] text-[#6e6b80]">{b.views} views</span>
                  </div>
                  <p className="text-[13px] font-bold text-[#161326]">{b.title}</p>
                  <p className="text-[11.5px] text-[#6e6b80] line-clamp-1">{b.excerpt}</p>
                </div>
                <div className="flex items-center gap-1.5 shrink-0">
                  <Link
                    href={`/blog/${b.slug}`}
                    target="_blank"
                    className="p-1.5 rounded-lg text-[#6e6b80] hover:bg-[#f5f3fb]"
                    title="View Post"
                  >
                    <ExternalLink className="w-3.5 h-3.5" />
                  </Link>
                  <button
                    type="button"
                    onClick={() => startEdit(b)}
                    className="p-1.5 rounded-lg text-[#6b21d6] hover:bg-[#f3eeff] cursor-pointer"
                    title="Edit Post"
                  >
                    <Pencil className="w-3.5 h-3.5" />
                  </button>
                  <button
                    type="button"
                    onClick={async () => {
                      await api.adminUpdateBlog(b.id, { isPublished: !b.isPublished });
                      await load();
                    }}
                    className="p-1.5 rounded-lg text-[#4b4760] hover:bg-[#f5f3fb] cursor-pointer"
                    title={b.isPublished ? 'Unpublish' : 'Publish'}
                  >
                    {b.isPublished ? <EyeOff className="w-3.5 h-3.5" /> : <Eye className="w-3.5 h-3.5" />}
                  </button>
                  <button
                    type="button"
                    onClick={async () => {
                      await api.adminDeleteBlog(b.id);
                      await load();
                    }}
                    className="p-1.5 rounded-lg text-[#dc2626] hover:bg-[#fee2e2] cursor-pointer"
                    title="Delete Post"
                  >
                    <Trash2 className="w-3.5 h-3.5" />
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
