'use client';

import { useEffect, useState } from 'react';
import Link from 'next/link';
import { usePathname, useRouter } from 'next/navigation';
import {
  LayoutDashboard,
  FileText,
  Bookmark,
  FileCheck2,
  Bell,
  User,
  LogOut,
  PlusSquare,
  Briefcase,
  Users,
  Building2,
  CreditCard,
  MessageSquare,
  ShieldCheck,
  Flag,
  Settings,
  Globe,
  Megaphone,
  Menu,
  X,
  UserCog,
  Layers,
  Search,
  ChevronRight,
  ClipboardList,
  Receipt,
  Sparkles,
  Scale,
  ScrollText,
  Calendar,
  BarChart3,
  Star,
} from 'lucide-react';
import { useStore } from '@/lib/store';
import { BrandLoader } from '@/components/BrandLoader';

export function DashboardShell({
  portal,
  children,
}: {
  portal: 'candidate' | 'employer' | 'admin';
  children: React.ReactNode;
}) {
  const pathname = usePathname();
  const router = useRouter();
  const { user, authLoaded, logout, notifications, company, profile } = useStore();
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [globalSearch, setGlobalSearch] = useState('');
  const unreadCount = notifications.filter((n) => !n.isRead).length;

  const expectedRole =
    portal === 'admin' ? 'ADMIN' : portal === 'employer' ? 'EMPLOYER' : 'CANDIDATE';

  useEffect(() => {
    if (!authLoaded) return;
    if (!user) {
      router.replace(portal === 'admin' ? '/admin/login' : `/login?role=${portal}`);
      return;
    }
    if (user.role !== expectedRole) {
      if (user.role === 'ADMIN') router.replace('/admin');
      else if (user.role === 'EMPLOYER') router.replace('/employer/dashboard');
      else router.replace('/candidate/dashboard');
    }
  }, [authLoaded, user, portal, expectedRole, router]);

  if (!authLoaded || !user || user.role !== expectedRole) {
    return <BrandLoader fullScreen label="Verifying your session..." />;
  }

  const navItems =
    portal === 'admin'
      ? [
          { href: '/admin', label: 'Overview', icon: LayoutDashboard },
          { href: '/admin/candidates', label: 'Candidates', icon: Users },
          { href: '/admin/employers', label: 'Employers', icon: Building2 },
          { href: '/admin/jobs', label: 'Jobs & Approvals', icon: Briefcase },
          { href: '/admin/applications', label: 'Applications', icon: ClipboardList },
          { href: '/admin/resume-builder', label: 'Resume Builder', icon: FileCheck2 },
          { href: '/admin/payments', label: 'Payments', icon: Receipt },
          { href: '/admin/plans', label: 'Plans & Pricing', icon: CreditCard },
          { href: '/admin/sponsored', label: 'Sponsored Jobs', icon: Sparkles },
          { href: '/admin/ads', label: 'CMS & Banners', icon: Megaphone },
          { href: '/admin/blogs', label: 'Blogs', icon: FileText },
          { href: '/admin/masters', label: 'Categories & Locs', icon: Layers },
          { href: '/admin/notifications', label: 'Notifications', icon: Bell },
          { href: '/admin/reports', label: 'Support Tickets', icon: Flag },
          { href: '/admin/analytics', label: 'Reports & Analytics', icon: BarChart3 },
          { href: '/admin/team', label: 'Staff & Roles', icon: UserCog },
          { href: '/admin/compliance', label: 'Compliance Centre', icon: Scale },
          { href: '/admin/audit-logs', label: 'Audit Logs', icon: ScrollText },
          { href: '/admin/weblogs', label: 'Web & App Logs', icon: Globe },
          { href: '/admin/settings', label: 'Settings', icon: Settings },
        ]
      : portal === 'employer'
        ? [
            { href: '/employer/dashboard', label: 'Dashboard', icon: LayoutDashboard },
            { href: '/employer/post-job', label: 'Post a Job', icon: PlusSquare },
            { href: '/employer/manage-jobs', label: 'My Jobs', icon: Briefcase },
            { href: '/employer/applications', label: 'Applications', icon: ClipboardList },
            { href: '/employer/candidates', label: 'Candidate Search', icon: Users },
            { href: '/employer/shortlisted', label: 'Shortlisted', icon: Star },
            { href: '/employer/saved-candidates', label: 'Saved Candidates', icon: Bookmark },
            { href: '/employer/interviews', label: 'Interviews', icon: Calendar },
            { href: '/employer/messages', label: 'Messages', icon: MessageSquare },
            { href: '/employer/company-profile', label: 'Company Profile', icon: Building2 },
            { href: '/employer/pricing', label: 'Plans & Billing', icon: CreditCard },
            { href: '/employer/invoices', label: 'Payment History', icon: Receipt },
            { href: '/employer/reports', label: 'Reports & Insights', icon: BarChart3 },
            { href: '/employer/team', label: 'Team Members', icon: UserCog },
            { href: '/employer/notifications', label: 'Notifications', icon: Bell },
            { href: '/employer/settings', label: 'Support & Settings', icon: Settings },
          ]
        : [
            { href: '/candidate/dashboard', label: 'Dashboard', icon: LayoutDashboard },
            { href: '/candidate/applications', label: 'My Applications', icon: FileText },
            { href: '/candidate/saved-jobs', label: 'Saved Jobs', icon: Bookmark },
            { href: '/resume-builder', label: 'Resume Builder', icon: FileCheck2 },
            { href: '/candidate/portfolio', label: 'Public Portfolio', icon: Globe },
            { href: '/candidate/messages', label: 'Messages', icon: MessageSquare },
            { href: '/candidate/alerts', label: 'Job Alerts', icon: Bell },
            { href: '/candidate/profile', label: 'My Profile', icon: User },
          ];

  const handleGlobalSearch = (e: React.FormEvent) => {
    e.preventDefault();
    const q = globalSearch.trim();
    if (!q) return;
    if (portal === 'admin') router.push(`/admin/candidates?q=${encodeURIComponent(q)}`);
    else if (portal === 'employer') router.push(`/employer/candidates?q=${encodeURIComponent(q)}`);
    else router.push(`/jobs?q=${encodeURIComponent(q)}`);
  };

  const displayName =
    portal === 'admin'
      ? user.name || 'Super Admin'
      : portal === 'employer'
        ? company.name || user.name
        : profile.name || user.name;

  const roleLabel =
    portal === 'admin'
      ? String((user as unknown as Record<string, unknown>).adminSubRole || 'Super Admin').replace(
          '_',
          ' ',
        )
      : portal === 'employer'
        ? 'Employer'
        : 'Candidate';

  const initials = (displayName || 'JC')
    .split(' ')
    .filter(Boolean)
    .map((s) => s[0])
    .join('')
    .slice(0, 2)
    .toUpperCase();

  const renderSidebarContent = (onNavigate?: () => void) => (
    <div className="flex flex-col h-full">
      {/* Top Brand Header inside Sidebar (matching Image 1 & Image 4) */}
      <div className="px-4 py-4 border-b border-white/10 flex items-center justify-between gap-2">
        <Link
          href={portal === 'admin' ? '/admin' : portal === 'employer' ? '/employer/dashboard' : '/candidate/dashboard'}
          onClick={onNavigate}
          className="flex items-center gap-2.5 min-w-0"
        >
          <div className="w-8 h-8 rounded-full bg-white flex items-center justify-center shrink-0 shadow-sm overflow-hidden">
            <img src="/favicon.png?v=4" alt="Jobscrafter" className="w-8 h-8 object-cover" />
          </div>
          <div className="min-w-0">
            <p className="text-[14.5px] font-bold text-white leading-tight truncate">Jobscrafter</p>
            <p className="text-[10px] text-white/65 truncate">
              {portal === 'admin'
                ? 'Job Portal Admin Panel'
                : portal === 'employer'
                  ? 'Employer Panel'
                  : 'Candidate Portal'}
            </p>
          </div>
        </Link>
        {onNavigate && (
          <button
            type="button"
            onClick={onNavigate}
            className="md:hidden p-1 rounded-lg text-white/75 hover:bg-white/10 cursor-pointer"
          >
            <X className="w-4 h-4" />
          </button>
        )}
      </div>

      {/* Scrollable Navigation */}
      <nav className="flex-1 overflow-y-auto px-2 py-2 space-y-0.5 no-scrollbar">
        {navItems.map((item) => {
          const Icon = item.icon;
          const active = pathname === item.href;
          return (
            <Link
              key={item.href}
              href={item.href}
              onClick={onNavigate}
              className={`group flex items-center justify-between gap-2 px-2.5 py-1.5 rounded-lg text-[11.5px] font-medium transition-all ${
                active
                  ? 'bg-gradient-to-r from-[#7c3aed] to-[#5b21b6] text-white shadow-sm font-semibold'
                  : 'text-white/78 hover:bg-white/[0.08] hover:text-white'
              }`}
            >
              <span className="flex items-center gap-2 min-w-0">
                <Icon className="w-3.5 h-3.5 shrink-0" />
                <span className="truncate">{item.label}</span>
              </span>
              <ChevronRight
                className={`w-3 h-3 shrink-0 transition-transform ${
                  active ? 'text-white/90' : 'text-white/30 group-hover:translate-x-0.5'
                }`}
              />
            </Link>
          );
        })}
      </nav>

      {/* Bottom Platform Status + Logout (exact Image 1 look) */}
      <div className="p-3 border-t border-white/10 space-y-2">
        <div className="rounded-xl bg-white/[0.06] border border-white/10 px-3 py-2.5 text-[10.5px]">
          <div className="flex items-center justify-between text-white/80 font-semibold">
            <span>Platform Status</span>
            <ShieldCheck className="w-3.5 h-3.5 text-[#4ade80]" />
          </div>
          <p className="mt-1 flex items-center gap-1.5 text-[#4ade80] font-semibold">
            <span className="w-1.5 h-1.5 rounded-full bg-[#4ade80] animate-pulse" />
            Operational
          </p>
          <p className="text-white/45 text-[10px] mt-0.5">Version: v1.0.3 • Production</p>
        </div>
        <button
          type="button"
          onClick={() => {
            onNavigate?.();
            logout();
            router.push(portal === 'admin' ? '/admin/login' : `/login?role=${portal}`);
          }}
          className="w-full flex items-center justify-center gap-2 px-3 py-2 rounded-xl text-[12px] font-semibold text-white/80 hover:bg-white/10 hover:text-white transition cursor-pointer"
        >
          <LogOut className="w-3.5 h-3.5" /> Logout
        </button>
      </div>
    </div>
  );

  return (
    <div className="min-h-screen bg-[#f4f2fa] flex">
      {/* Desktop Persistent Deep Purple Sidebar (#2E1065) */}
      <aside className="hidden md:flex md:flex-col w-[228px] shrink-0 bg-[#2E1065] text-white sticky top-0 h-screen">
        {renderSidebarContent()}
      </aside>

      {/* Mobile Slide-Out Drawer */}
      {mobileMenuOpen && (
        <div className="fixed inset-0 z-50 md:hidden flex">
          <div className="w-[248px] bg-[#2E1065] text-white h-full shadow-2xl">
            {renderSidebarContent(() => setMobileMenuOpen(false))}
          </div>
          <button
            type="button"
            aria-label="Close navigation menu"
            className="flex-1 bg-black/50 backdrop-blur-[1px]"
            onClick={() => setMobileMenuOpen(false)}
          />
        </div>
      )}

      {/* Right Main Column: Global Header + Page Content */}
      <div className="flex-1 min-w-0 flex flex-col">
        <header className="sticky top-0 z-30 h-14 bg-white border-b border-[#e8e3f5] px-3 sm:px-5 flex items-center justify-between gap-3">
          <div className="flex items-center gap-2.5 flex-1 min-w-0">
            <button
              type="button"
              onClick={() => setMobileMenuOpen(true)}
              className="md:hidden p-2 rounded-xl border border-[#e8e3f5] text-[#2E1065] hover:bg-[#f3efff] cursor-pointer"
              aria-label="Open menu"
            >
              <Menu className="w-4 h-4" />
            </button>

            <form
              onSubmit={handleGlobalSearch}
              className="flex items-center gap-2 bg-[#f6f4fb] border border-[#e8e3f5] focus-within:border-[#5B21B6] focus-within:bg-white rounded-xl px-3 py-1.5 w-full max-w-md transition"
            >
              <Search className="w-3.5 h-3.5 text-[#6e6b80] shrink-0" />
              <input
                value={globalSearch}
                onChange={(e) => setGlobalSearch(e.target.value)}
                placeholder={
                  portal === 'admin'
                    ? 'Search candidates, employers, jobs, applications...'
                    : portal === 'employer'
                      ? 'Search candidates, jobs, applications...'
                      : 'Search jobs, companies, skills...'
                }
                className="w-full text-[12px] bg-transparent outline-none text-[#17132B] placeholder:text-[#8b85a1]"
              />
              <span className="hidden sm:inline-block px-1.5 py-0.5 rounded bg-white border border-[#e2dcf2] text-[10px] font-semibold text-[#6e6b80] shrink-0">
                Ctrl + K
              </span>
            </form>
          </div>

          <div className="flex items-center gap-2.5 shrink-0">
            <Link
              href={
                portal === 'admin'
                  ? '/admin/notifications'
                  : portal === 'employer'
                    ? '/employer/notifications'
                    : '/candidate/alerts'
              }
              className="relative p-2 rounded-xl hover:bg-[#f3efff] text-[#17132B] transition"
              title="Notifications"
            >
              <Bell className="w-4 h-4" />
              {unreadCount > 0 && (
                <span className="absolute top-1.5 right-1.5 w-2 h-2 rounded-full bg-[#dc2626]" />
              )}
            </Link>

            <div className="flex items-center gap-2 pl-2 border-l border-[#eae6f4]">
              <div className="w-8 h-8 rounded-full bg-[#5B21B6] text-white text-[11px] font-bold flex items-center justify-center shrink-0">
                {initials}
              </div>
              <div className="hidden sm:block leading-tight">
                <p className="text-[12px] font-bold text-[#17132B] max-w-[120px] truncate">
                  {displayName}
                </p>
                <p className="text-[10px] text-[#6e6b80] capitalize">{roleLabel}</p>
              </div>
            </div>
          </div>
        </header>

        <main className="flex-1 p-3.5 sm:p-5 lg:p-6 max-w-[1380px] w-full mx-auto">
          {children}
        </main>
      </div>
    </div>
  );
}
