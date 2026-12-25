'use client';

import { useEffect, useState } from 'react';
import Link from 'next/link';
import { BookOpen, Calendar, ArrowRight, Eye, Search } from 'lucide-react';
import { Navbar } from '@/components/Navbar';
import { Footer } from '@/components/Footer';
import { BrandLoader } from '@/components/BrandLoader';
import { api } from '@/lib/api';

interface BlogPost {
  id: string;
  title: string;
  slug: string;
  excerpt: string;
  coverImage?: string | null;
  category: string;
  authorName: string;
  tags: string[];
  views: number;
  createdAt: string;
}

export default function BlogListPage() {
  const [posts, setPosts] = useState<BlogPost[]>([]);
  const [loading, setLoading] = useState(true);
  const [category, setCategory] = useState('All');
  const [search, setSearch] = useState('');

  useEffect(() => {
    api
      .getBlogs()
      .then((list) => setPosts(list as unknown as BlogPost[]))
      .catch(() => {})
      .finally(() => setLoading(false));
  }, []);

  const categories = ['All', ...Array.from(new Set(posts.map((p) => p.category)))];

  const visible = posts.filter((p) => {
    const mc = category === 'All' || p.category === category;
    const q = search.trim().toLowerCase();
    const mq =
      !q ||
      p.title.toLowerCase().includes(q) ||
      p.excerpt.toLowerCase().includes(q) ||
      (p.tags || []).some((t) => t.toLowerCase().includes(q));
    return mc && mq;
  });

  return (
    <div className="min-h-screen bg-[#f6f4fb] flex flex-col">
      <Navbar portal="candidate" />

      <div className="bg-gradient-to-r from-[#2c0e5e] via-[#4c1d95] to-[#6b21d6] text-white py-10 px-4">
        <div className="max-w-5xl mx-auto text-center space-y-3">
          <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-white/10 text-[#facc15] text-[11px] font-semibold">
            <BookOpen className="w-3.5 h-3.5" /> Jobscrafter Career &amp; Hiring Blog
          </span>
          <h1 className="text-2xl sm:text-3xl font-bold tracking-tight">
            Resume Tips, Interview Prep &amp; Hiring Guides
          </h1>
          <p className="text-[13px] text-white/80 max-w-xl mx-auto">
            Practical guides written for Indian job seekers and growing employers.
          </p>
          <div className="max-w-md mx-auto pt-2">
            <div className="flex items-center gap-2 bg-white rounded-xl px-3.5 py-2 text-[#161326] shadow-md">
              <Search className="w-4 h-4 text-[#6e6b80]" />
              <input
                value={search}
                onChange={(e) => setSearch(e.target.value)}
                placeholder="Search articles, resume tips, interview..."
                className="w-full text-[12.5px] outline-none bg-transparent"
              />
            </div>
          </div>
        </div>
      </div>

      <main className="max-w-5xl w-full mx-auto px-4 sm:px-6 py-7 flex-1 space-y-5">
        <div className="flex flex-wrap gap-2">
          {categories.map((c) => (
            <button
              key={c}
              type="button"
              onClick={() => setCategory(c)}
              className={`px-3.5 py-1.5 rounded-full text-[12px] font-semibold cursor-pointer transition ${
                category === c
                  ? 'bg-[#6b21d6] text-white'
                  : 'bg-white border border-[#eae6f4] text-[#4b4760] hover:border-[#6b21d6]'
              }`}
            >
              {c}
            </button>
          ))}
        </div>

        {loading ? (
          <BrandLoader label="Loading career articles..." />
        ) : visible.length === 0 ? (
          <div className="bg-white rounded-2xl border border-[#eae6f4] p-10 text-center text-[13px] text-[#6e6b80]">
            No articles match your search.
          </div>
        ) : (
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-5">
            {visible.map((p, idx) => (
              <Link
                key={p.id}
                href={`/blog/${p.slug}`}
                className="jc-fade-up jc-card bg-white rounded-2xl border border-[#eae6f4] overflow-hidden flex flex-col justify-between group"
                style={{ animationDelay: `${idx * 50}ms` }}
              >
                <div>
                  {p.coverImage ? (
                    <img
                      src={p.coverImage}
                      alt={p.title}
                      className="w-full h-40 object-cover"
                    />
                  ) : (
                    <div className="w-full h-36 bg-gradient-to-br from-[#4c1d95] to-[#7c3aed] p-4 flex items-end">
                      <span className="px-2.5 py-0.5 rounded-full bg-white/15 text-[#fde047] text-[10.5px] font-semibold backdrop-blur-sm">
                        {p.category}
                      </span>
                    </div>
                  )}
                  <div className="p-4 space-y-2">
                    <div className="flex items-center justify-between text-[11px] text-[#6e6b80]">
                      <span className="inline-flex items-center gap-1">
                        <Calendar className="w-3 h-3" />
                        {new Date(p.createdAt).toLocaleDateString('en-IN', {
                          day: 'numeric',
                          month: 'short',
                          year: 'numeric',
                        })}
                      </span>
                      <span className="inline-flex items-center gap-1">
                        <Eye className="w-3 h-3" /> {p.views}
                      </span>
                    </div>
                    <h2 className="text-[14.5px] font-bold text-[#161326] group-hover:text-[#6b21d6] transition line-clamp-2">
                      {p.title}
                    </h2>
                    <p className="text-[12px] text-[#6e6b80] line-clamp-3 leading-relaxed">
                      {p.excerpt}
                    </p>
                  </div>
                </div>
                <div className="px-4 pb-4 pt-2 border-t border-[#f3eeff] flex items-center justify-between text-[11.5px]">
                  <span className="text-[#4b4760] font-medium">{p.authorName}</span>
                  <span className="text-[#6b21d6] font-semibold inline-flex items-center gap-1">
                    Read <ArrowRight className="w-3.5 h-3.5" />
                  </span>
                </div>
              </Link>
            ))}
          </div>
        )}
      </main>

      <Footer portal="candidate" />
    </div>
  );
}
