import type { MetadataRoute } from 'next';

const SITE_URL = 'https://jobscrafter.in';
const API_BASE = process.env.NEXT_PUBLIC_API_URL || 'https://api.jobscrafter.in/api';

export default async function sitemap(): Promise<MetadataRoute.Sitemap> {
  const now = new Date();
  const staticRoutes: MetadataRoute.Sitemap = [
    { url: `${SITE_URL}/`, lastModified: now, changeFrequency: 'daily', priority: 1.0 },
    { url: `${SITE_URL}/jobs`, lastModified: now, changeFrequency: 'hourly', priority: 0.95 },
    { url: `${SITE_URL}/blog`, lastModified: now, changeFrequency: 'daily', priority: 0.85 },
    { url: `${SITE_URL}/employer`, lastModified: now, changeFrequency: 'weekly', priority: 0.85 },
    { url: `${SITE_URL}/employer/pricing`, lastModified: now, changeFrequency: 'weekly', priority: 0.8 },
    { url: `${SITE_URL}/resume-builder`, lastModified: now, changeFrequency: 'weekly', priority: 0.8 },
    { url: `${SITE_URL}/login`, lastModified: now, changeFrequency: 'monthly', priority: 0.5 },
    { url: `${SITE_URL}/privacy-policy`, lastModified: now, changeFrequency: 'yearly', priority: 0.4 },
    { url: `${SITE_URL}/refund-policy`, lastModified: now, changeFrequency: 'yearly', priority: 0.4 },
    { url: `${SITE_URL}/account-deletion`, lastModified: now, changeFrequency: 'yearly', priority: 0.4 },
    { url: `${SITE_URL}/data-protection`, lastModified: now, changeFrequency: 'yearly', priority: 0.4 },
  ];

  let dynamicJobRoutes: MetadataRoute.Sitemap = [];
  let dynamicBlogRoutes: MetadataRoute.Sitemap = [];

  try {
    const [jobsRes, blogsRes] = await Promise.all([
      fetch(`${API_BASE}/jobs`, { next: { revalidate: 3600 } }),
      fetch(`${API_BASE}/blogs`, { next: { revalidate: 3600 } }),
    ]);

    if (jobsRes.ok) {
      const jobs = (await jobsRes.json()) as Array<{ id: string; updatedAt?: string }>;
      dynamicJobRoutes = jobs.slice(0, 200).map((j) => ({
        url: `${SITE_URL}/jobs/${j.id}`,
        lastModified: j.updatedAt ? new Date(j.updatedAt) : now,
        changeFrequency: 'daily',
        priority: 0.8,
      }));
    }

    if (blogsRes.ok) {
      const blogs = (await blogsRes.json()) as Array<{ slug: string; updatedAt?: string }>;
      dynamicBlogRoutes = blogs.map((b) => ({
        url: `${SITE_URL}/blog/${b.slug}`,
        lastModified: b.updatedAt ? new Date(b.updatedAt) : now,
        changeFrequency: 'weekly',
        priority: 0.75,
      }));
    }
  } catch {
    // fallback cleanly to static routes if API temporarily unreachable at build time
  }

  return [...staticRoutes, ...dynamicBlogRoutes, ...dynamicJobRoutes];
}
