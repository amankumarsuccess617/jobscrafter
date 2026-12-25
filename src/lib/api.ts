const API_BASE = process.env.NEXT_PUBLIC_API_URL || 'http://localhost:5000/api';
const TOKEN_KEY = 'jobscrafter_jwt_token';

export function getToken(): string | null {
  if (typeof window === 'undefined') return null;
  return localStorage.getItem(TOKEN_KEY);
}

export function setToken(token: string | null) {
  if (typeof window === 'undefined') return;
  if (token) localStorage.setItem(TOKEN_KEY, token);
  else localStorage.removeItem(TOKEN_KEY);
}

async function request<T>(path: string, options: RequestInit = {}): Promise<T> {
  const token = getToken();
  const headers: Record<string, string> = {
    'Content-Type': 'application/json',
    ...(options.headers as Record<string, string> | undefined),
  };
  if (token) headers.Authorization = `Bearer ${token}`;

  const res = await fetch(`${API_BASE}${path}`, {
    ...options,
    headers,
  });

  const data = await res.json().catch(() => ({}));
  if (!res.ok) {
    throw new Error((data as { error?: string }).error || `Request failed (${res.status})`);
  }
  return data as T;
}

export const api = {
  health: () =>
    request<{ status: string; database: string; service: string }>('/health'),

  // Auth
  login: (email: string, password: string) =>
    request<{ token: string; user: Record<string, unknown> }>('/auth/login', {
      method: 'POST',
      body: JSON.stringify({ email, password }),
    }),

  register: (payload: {
    name: string;
    email: string;
    phone?: string;
    password: string;
    role: 'CANDIDATE' | 'EMPLOYER';
    companyName?: string;
  }) =>
    request<{ token: string; user: Record<string, unknown> }>('/auth/register', {
      method: 'POST',
      body: JSON.stringify(payload),
    }),

  me: () => request<Record<string, unknown>>('/auth/me'),

  sendEmailOtp: (email: string, purpose: 'login' | 'signup') =>
    request<{ sent: boolean; message: string }>('/auth/send-otp', {
      method: 'POST',
      body: JSON.stringify({ email, purpose }),
    }),

  verifyEmailOtp: (payload: {
    email: string;
    otp: string;
    purpose: 'login' | 'signup';
    name?: string;
    phone?: string;
    password?: string;
    role?: 'CANDIDATE' | 'EMPLOYER';
    companyName?: string;
  }) =>
    request<{ token: string; user: Record<string, unknown> }>('/auth/verify-otp', {
      method: 'POST',
      body: JSON.stringify(payload),
    }),

  // Jobs
  getJobs: (params?: Record<string, string>) => {
    const qs = params ? '?' + new URLSearchParams(params).toString() : '';
    return request<Array<Record<string, unknown>>>(`/jobs${qs}`);
  },

  getJob: (id: string) => request<Record<string, unknown>>(`/jobs/${id}`),

  createJob: (payload: Record<string, unknown>) =>
    request<Record<string, unknown>>('/jobs', {
      method: 'POST',
      body: JSON.stringify(payload),
    }),

  updateJob: (id: string, payload: Record<string, unknown>) =>
    request<Record<string, unknown>>(`/jobs/${id}`, {
      method: 'PATCH',
      body: JSON.stringify(payload),
    }),

  deleteJob: (id: string) =>
    request<{ deleted: boolean }>(`/jobs/${id}`, { method: 'DELETE' }),

  // Apply & Save
  applyJob: (
    id: string,
    payload?: {
      screeningAnswers?: Array<{ question: string; answer: string }>;
      resumeSource?: 'jobscrafter' | 'uploaded';
      resumeFileUrl?: string;
      audioIntroUrl?: string;
    },
  ) =>
    request<Record<string, unknown>>(`/jobs/${id}/apply`, {
      method: 'POST',
      body: JSON.stringify(payload || {}),
    }),

  closeJob: (id: string, payload: { status: 'Hiring Done' | 'Closed'; hiringReview?: string; hiringRating?: number }) =>
    request<Record<string, unknown>>(`/jobs/${id}/close`, {
      method: 'POST',
      body: JSON.stringify(payload),
    }),

  getExportCsvUrl: (id: string) => `${API_BASE}/jobs/${id}/export-csv`,

  getPlans: () =>
    request<{
      freeJobCreditsDefault: number;
      plans: Array<{ id: string; name: string; price: number; credits: number; badge: string; features: string[] }>;
    }>('/plans'),

  getAds: (placement?: string) =>
    request<Array<Record<string, unknown>>>(
      placement ? `/ads?placement=${encodeURIComponent(placement)}` : '/ads',
    ),
  clickAd: (id: string) => request<{ clicks: number }>(`/ads/${id}/click`, { method: 'POST' }),

  toggleSaveJob: (id: string) =>
    request<{ saved: boolean; jobId: string }>(`/jobs/${id}/save`, { method: 'POST' }),

  getSavedJobs: () => request<Array<Record<string, unknown>>>('/saved-jobs'),

  // Applications
  getApplications: () => request<Array<Record<string, unknown>>>('/applications'),

  rateCompany: (applicationId: string, rating: number, review?: string) =>
    request<Record<string, unknown>>(`/applications/${applicationId}/rate-company`, {
      method: 'POST',
      body: JSON.stringify({ rating, review }),
    }),

  updateApplicationStatus: (id: string, status: string) =>
    request<Record<string, unknown>>(`/applications/${id}/status`, {
      method: 'PATCH',
      body: JSON.stringify({ status }),
    }),

  // Candidates
  getCandidates: () => request<Array<Record<string, unknown>>>('/candidates'),
  getCandidate: (id: string) => request<Record<string, unknown>>(`/candidates/${id}`),

  // Profile, Resume & Plans
  updateProfile: (payload: Record<string, unknown>) =>
    request<Record<string, unknown>>('/profile', {
      method: 'PATCH',
      body: JSON.stringify(payload),
    }),

  subscribePlan: (plan: string) =>
    request<{ subscribed: boolean; plan: string }>('/plans/subscribe', {
      method: 'POST',
      body: JSON.stringify({ plan }),
    }),

  // Dashboard Stats
  candidateStats: () =>
    request<{ applied: number; shortlisted: number; interview: number; saved: number }>(
      '/dashboard/candidate',
    ),

  employerStats: () =>
    request<{ totalJobs: number; applications: number; shortlisted: number; hired: number }>(
      '/dashboard/employer',
    ),

  // Interview Scheduling
  scheduleInterview: (
    applicationId: string,
    payload: { interviewDate: string; interviewMode: string; interviewNote: string },
  ) =>
    request<Record<string, unknown>>(`/applications/${applicationId}/interview`, {
      method: 'PATCH',
      body: JSON.stringify(payload),
    }),

  // Messages & Notifications
  getMessages: () => request<Array<Record<string, unknown>>>('/messages'),
  sendMessage: (receiverId: string, content: string) =>
    request<Record<string, unknown>>('/messages', {
      method: 'POST',
      body: JSON.stringify({ receiverId, content }),
    }),
  getNotifications: () => request<Array<Record<string, unknown>>>('/notifications'),
  markNotificationsRead: () =>
    request<{ updated: boolean }>('/notifications/read-all', { method: 'PATCH' }),

  // Support Tickets
  createTicket: (payload: {
    subject: string;
    message: string;
    userEmail: string;
    category: string;
  }) =>
    request<Record<string, unknown>>('/tickets', {
      method: 'POST',
      body: JSON.stringify(payload),
    }),

  // Admin Panel APIs
  adminStats: () => request<Record<string, number>>('/admin/stats'),
  adminUsers: () => request<Array<Record<string, unknown>>>('/admin/users'),
  adminUpdateUser: (id: string, payload: Record<string, unknown>) =>
    request<Record<string, unknown>>(`/admin/users/${id}`, {
      method: 'PATCH',
      body: JSON.stringify(payload),
    }),
  adminDeleteUser: (id: string) =>
    request<{ deleted: boolean }>(`/admin/users/${id}`, { method: 'DELETE' }),
  adminCreateUser: (payload: Record<string, unknown>) =>
    request<Record<string, unknown>>('/admin/users', {
      method: 'POST',
      body: JSON.stringify(payload),
    }),
  adminCreateJob: (payload: Record<string, unknown>) =>
    request<Record<string, unknown>>('/admin/jobs', {
      method: 'POST',
      body: JSON.stringify(payload),
    }),
  adminModerateJob: (id: string, payload: Record<string, unknown>) =>
    request<Record<string, unknown>>(`/admin/jobs/${id}`, {
      method: 'PATCH',
      body: JSON.stringify(payload),
    }),
  adminDeleteJob: (id: string) =>
    request<{ deleted: boolean }>(`/admin/jobs/${id}`, { method: 'DELETE' }),
  adminTickets: () => request<Array<Record<string, unknown>>>('/admin/tickets'),
  adminUpdateTicket: (id: string, status: string) =>
    request<Record<string, unknown>>(`/admin/tickets/${id}`, {
      method: 'PATCH',
      body: JSON.stringify({ status }),
    }),
  adminGetSettings: () => request<Record<string, unknown>>('/admin/settings'),
  adminUpdateSettings: (payload: Record<string, unknown>) =>
    request<Record<string, unknown>>('/admin/settings', {
      method: 'PATCH',
      body: JSON.stringify(payload),
    }),
  adminGetAds: () => request<Array<Record<string, unknown>>>('/admin/ads'),
  adminCreateAd: (payload: Record<string, unknown>) =>
    request<Record<string, unknown>>('/admin/ads', {
      method: 'POST',
      body: JSON.stringify(payload),
    }),
  adminUpdateAd: (id: string, payload: Record<string, unknown>) =>
    request<Record<string, unknown>>(`/admin/ads/${id}`, {
      method: 'PATCH',
      body: JSON.stringify(payload),
    }),
  adminDeleteAd: (id: string) =>
    request<{ deleted: boolean }>(`/admin/ads/${id}`, { method: 'DELETE' }),
  adminSendReminders: () =>
    request<{ totalEmployers: number; noJobRemindersSent: number; upgradeRemindersSent: number }>(
      '/admin/reminders/send',
      { method: 'POST' },
    ),

  // ATS Resume Scoring & Auto-Shortlisting
  atsRankJob: (jobId: string) =>
    request<{ jobId: string; jobTitle: string; total: number; ranked: Array<Record<string, unknown>> }>(
      `/jobs/${jobId}/ats-rank`,
    ),
  autoShortlistJob: (jobId: string, minScore: number) =>
    request<{ minScore: number; shortlistedCount: number; shortlistedIds: string[] }>(
      `/jobs/${jobId}/auto-shortlist`,
      {
        method: 'POST',
        body: JSON.stringify({ minScore }),
      },
    ),
  myJobMatch: (jobId: string) =>
    request<{
      score: number;
      recommendation: string;
      matchedSkills: string[];
      missingSkills: string[];
    }>(`/jobs/${jobId}/my-match`),

  // Public Shareable Portfolio & Company Landing Page (No Auth Required)
  getPublicPortfolio: (username: string) =>
    request<Record<string, unknown>>(`/portfolio/${encodeURIComponent(username)}`),
  getPublicCompany: (slug: string) =>
    request<Record<string, unknown>>(`/company/${encodeURIComponent(slug)}`),

  // Public Masters (Categories + Sub-Categories & Hierarchical Locations)
  getMasterCategories: () =>
    request<Array<{ id: string; name: string; subCategories: string[]; isActive: boolean }>>(
      '/masters/categories',
    ),
  getMasterLocations: () =>
    request<{
      locations: Array<{
        id: string;
        country: string;
        state: string;
        district: string;
        city: string;
        pincode?: string | null;
      }>;
      countries: string[];
      states: string[];
      cities: string[];
    }>('/masters/locations'),

  // Admin Masters CRUD
  adminGetCategories: () =>
    request<Array<{ id: string; name: string; subCategories: string[]; isActive: boolean }>>(
      '/admin/categories',
    ),
  adminCreateCategory: (payload: { name: string; subCategories: string[] }) =>
    request<Record<string, unknown>>('/admin/categories', {
      method: 'POST',
      body: JSON.stringify(payload),
    }),
  adminUpdateCategory: (id: string, payload: Record<string, unknown>) =>
    request<Record<string, unknown>>(`/admin/categories/${id}`, {
      method: 'PATCH',
      body: JSON.stringify(payload),
    }),
  adminDeleteCategory: (id: string) =>
    request<{ deleted: boolean }>(`/admin/categories/${id}`, { method: 'DELETE' }),
  adminGetLocations: () =>
    request<
      Array<{
        id: string;
        country: string;
        state: string;
        district: string;
        city: string;
        pincode?: string | null;
      }>
    >('/admin/locations'),
  adminCreateLocation: (payload: {
    country: string;
    state: string;
    district: string;
    city: string;
    pincode?: string;
  }) =>
    request<Record<string, unknown>>('/admin/locations', {
      method: 'POST',
      body: JSON.stringify(payload),
    }),
  adminDeleteLocation: (id: string) =>
    request<{ deleted: boolean }>(`/admin/locations/${id}`, { method: 'DELETE' }),

  // Admin Team (Sub-Admin, Manager, Sales, Marketing) + Password Change
  adminGetTeam: () => request<Array<Record<string, unknown>>>('/admin/team'),
  adminCreateTeam: (payload: Record<string, unknown>) =>
    request<Record<string, unknown>>('/admin/team', {
      method: 'POST',
      body: JSON.stringify(payload),
    }),
  adminUpdateTeam: (id: string, payload: Record<string, unknown>) =>
    request<Record<string, unknown>>(`/admin/team/${id}`, {
      method: 'PATCH',
      body: JSON.stringify(payload),
    }),
  adminChangeTeamPassword: (id: string, password: string) =>
    request<{ updated: boolean }>(`/admin/team/${id}/password`, {
      method: 'PATCH',
      body: JSON.stringify({ password }),
    }),
  adminDeleteTeam: (id: string) =>
    request<{ deleted: boolean }>(`/admin/team/${id}`, { method: 'DELETE' }),

  // Sales Timed Employer Offers (with Countdown Timer)
  adminGetOffers: () => request<Array<Record<string, unknown>>>('/admin/offers'),
  adminCreateOffer: (payload: Record<string, unknown>) =>
    request<Record<string, unknown>>('/admin/offers', {
      method: 'POST',
      body: JSON.stringify(payload),
    }),
  adminDeleteOffer: (id: string) =>
    request<{ deleted: boolean }>(`/admin/offers/${id}`, { method: 'DELETE' }),
  getEmployerOffers: () => request<Array<Record<string, unknown>>>('/employer/offers'),
  claimEmployerOffer: (id: string) =>
    request<{ claimed: boolean; creditsAdded: number; discountPercent: number }>(
      `/employer/offers/${id}/claim`,
      { method: 'POST' },
    ),

  // Company Status (ACTIVE / INACTIVE / SUSPENDED / BANNED) & Duplicate Auto-Suspend
  adminSetCompanyStatus: (id: string, accountStatus: string, isVerified?: boolean) =>
    request<Record<string, unknown>>(`/admin/companies/${id}/status`, {
      method: 'PATCH',
      body: JSON.stringify({ accountStatus, ...(isVerified !== undefined ? { isVerified } : {}) }),
    }),
  adminEnforceReverification: () =>
    request<{ suspendedCount: number }>('/admin/companies/enforce-reverification', {
      method: 'POST',
    }),

  // Blog CMS (Public + Admin)
  getBlogs: (category?: string) =>
    request<Array<Record<string, unknown>>>(
      category && category !== 'All' ? `/blogs?category=${encodeURIComponent(category)}` : '/blogs',
    ),
  getBlogBySlug: (slug: string) =>
    request<Record<string, unknown>>(`/blogs/${encodeURIComponent(slug)}`),
  adminGetBlogs: () => request<Array<Record<string, unknown>>>('/admin/blogs'),
  adminCreateBlog: (payload: Record<string, unknown>) =>
    request<Record<string, unknown>>('/admin/blogs', {
      method: 'POST',
      body: JSON.stringify(payload),
    }),
  adminUpdateBlog: (id: string, payload: Record<string, unknown>) =>
    request<Record<string, unknown>>(`/admin/blogs/${id}`, {
      method: 'PATCH',
      body: JSON.stringify(payload),
    }),
  adminDeleteBlog: (id: string) =>
    request<{ deleted: boolean }>(`/admin/blogs/${id}`, { method: 'DELETE' }),

  // Admin All Applications, Broadcast Notifications & Audit Logs
  adminGetApplications: () => request<Array<Record<string, unknown>>>('/admin/applications'),
  adminBroadcastNotification: (payload: {
    audience: 'ALL' | 'CANDIDATE' | 'EMPLOYER';
    title: string;
    message: string;
    sendEmailFlag?: boolean;
  }) =>
    request<{ sentCount: number }>('/admin/notifications/broadcast', {
      method: 'POST',
      body: JSON.stringify(payload),
    }),
  adminGetAuditLogs: () => request<Array<Record<string, unknown>>>('/admin/audit-logs'),
  adminRecordAudit: (payload: { action: string; module: string; targetId?: string; reason?: string }) =>
    request<Record<string, unknown>>('/admin/audit-logs', {
      method: 'POST',
      body: JSON.stringify(payload),
    }),

  // Live Web & App Logs
  adminGetWebLogs: (params?: { source?: string; level?: string; limit?: number }) => {
    const qs = new URLSearchParams();
    if (params?.source) qs.set('source', params.source);
    if (params?.level) qs.set('level', params.level);
    if (params?.limit) qs.set('limit', String(params.limit));
    return request<{
      logs: Array<Record<string, unknown>>;
      summary: { totalCount: number; errorCount: number; websiteCount: number; appCount: number };
    }>(`/admin/weblogs${qs.toString() ? `?${qs.toString()}` : ''}`);
  },
  adminClearWebLogs: () =>
    request<{ cleared: number }>('/admin/weblogs', { method: 'DELETE' }),
};
