'use client';

import { useEffect, useState } from 'react';
import Link from 'next/link';
import { useParams } from 'next/navigation';
import { ArrowLeft, Calendar, Eye, User, Tag } from 'lucide-react';
import { Navbar } from '@/components/Navbar';
import { Footer } from '@/components/Footer';
import { BrandLoader } from '@/components/BrandLoader';
import { api } from '@/lib/api';

interface BlogPost {
  id: string;
  title: string;
  slug: string;
  excerpt: string;
  content: string;
  coverImage?: string | null;
  category: string;
  authorName: string;
  tags: string[];
  views: number;
  createdAt: string;
}

export default function BlogDetailPage() {
  const { slug } = useParams<{ slug: string }>();
  const [post, setPost] = useState<BlogPost | null>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    if (!slug) return;
    api
      .getBlogBySlug(slug)
      .then((data) => setPost(data as unknown as BlogPost))
      .catch(() => setPost(null))
      .finally(() => setLoading(false));
  }, [slug]);

  return (
    <div className="min-h-screen bg-[#f6f4fb] flex flex-col">
      <Navbar portal="candidate" />

      <main className="max-w-3xl w-full mx-auto px-4 sm:px-6 py-7 flex-1">
        <Link
          href="/blog"
          className="inline-flex items-center gap-1.5 text-[12px] font-semibold text-[#6b21d6] hover:underline mb-4"
        >
          <ArrowLeft className="w-3.5 h-3.5" /> Back to All Articles
        </Link>

        {loading ? (
          <BrandLoader label="Loading article..." />
        ) : !post ? (
          <div className="bg-white rounded-2xl border border-[#eae6f4] p-10 text-center space-y-2">
            <h1 className="text-lg font-bold text-[#161326]">Article Not Found</h1>
            <p className="text-[12.5px] text-[#6e6b80]">
              This blog post may have been unpublished or moved.
            </p>
          </div>
        ) : (
          <article className="jc-fade-up bg-white rounded-2xl border border-[#eae6f4] overflow-hidden shadow-xs">
            {post.coverImage && (
              <img
                src={post.coverImage}
                alt={post.title}
                className="w-full max-h-80 object-cover"
              />
            )}
            <div className="p-6 sm:p-8 space-y-5">
              <div className="flex flex-wrap items-center gap-2 text-[11.5px] text-[#6e6b80]">
                <span className="px-2.5 py-0.5 rounded-full bg-[#f3eeff] text-[#6b21d6] font-bold">
                  {post.category}
                </span>
                <span className="inline-flex items-center gap-1">
                  <User className="w-3.5 h-3.5" /> {post.authorName}
                </span>
                <span className="inline-flex items-center gap-1">
                  <Calendar className="w-3.5 h-3.5" />
                  {new Date(post.createdAt).toLocaleDateString('en-IN', {
                    day: 'numeric',
                    month: 'long',
                    year: 'numeric',
                  })}
                </span>
                <span className="inline-flex items-center gap-1">
                  <Eye className="w-3.5 h-3.5" /> {post.views} views
                </span>
              </div>

              <h1 className="text-2xl sm:text-3xl font-bold text-[#161326] leading-tight">
                {post.title}
              </h1>

              <div className="space-y-4 text-[14px] text-[#353147] leading-relaxed">
                {post.content.split(/\n\n+/).map((para, i) => (
                  <p key={i} className="whitespace-pre-line">
                    {para}
                  </p>
                ))}
              </div>

              {post.tags && post.tags.length > 0 && (
                <div className="pt-4 border-t border-[#f3eeff] flex flex-wrap items-center gap-1.5">
                  <Tag className="w-3.5 h-3.5 text-[#6e6b80]" />
                  {post.tags.map((t) => (
                    <span
                      key={t}
                      className="px-2.5 py-0.5 rounded-full bg-[#f7f5fc] border border-[#eae6f4] text-[11px] font-medium text-[#4b4760]"
                    >
                      #{t}
                    </span>
                  ))}
                </div>
              )}

              <div className="mt-6 p-4 rounded-xl bg-gradient-to-r from-[#4c1d95] to-[#6b21d6] text-white flex flex-col sm:flex-row sm:items-center justify-between gap-3">
                <div>
                  <p className="text-[13.5px] font-bold">Ready to take the next step?</p>
                  <p className="text-[11.5px] text-white/80">
                    Explore verified local jobs or build your free ATS resume on Jobscrafter.
                  </p>
                </div>
                <Link
                  href="/jobs"
                  className="px-4 py-2 rounded-xl bg-[#facc15] text-[#161326] text-[12px] font-bold shrink-0 text-center"
                >
                  Explore Jobs →
                </Link>
              </div>
            </div>
          </article>
        )}
      </main>

      <Footer portal="candidate" />
    </div>
  );
}
