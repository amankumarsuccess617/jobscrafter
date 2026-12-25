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
} from 'lucide-react';
import { useStore } from '@/lib/store';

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
    return (
      <div className="min-h-screen bg-[#f5f3fb] flex items-center justify-center text-[12.5px] font-semibold text-[#6e6b80]">
        Verifying your session...
      </div>
    );
  }

  const navItems =
    portal === 'admin'
      ? [
          { href: '/admin', label: 'Admin Dashboard', icon: LayoutDashboard },
          { href: '/admin/users', label: 'Users & Companies', icon: Users },
          { href: '/admin/jobs', label: 'Job Moderation', icon: ShieldCheck },
          { href: '/admin/team', label: 'Team & Sales Offers', icon: UserCog },
          { href: '/admin/masters', label: 'Categories & Locations', icon: Layers },
          { href: '/admin/blogs', label: 'Blog & Articles', icon: FileText },
          { href: '/admin/ads', label: 'Banner Ads & Marketing', icon: Megaphone },
          { href: '/admin/reports', label: 'Reports & Revenue', icon: Flag },
          { href: '/admin/settings', label: 'Plans & Settings', icon: Settings },
        ]
      : portal === 'employer'
        ? [
            { href: '/employer/dashboard', label: 'Dashboard', icon: LayoutDashboard },
            { href: '/employer/post-job', label: 'Post a Job', icon: PlusSquare },
            { href: '/employer/manage-jobs', label: 'Manage Jobs', icon: Briefcase },
            { href: '/employer/candidates', label: 'Candidates', icon: Users },
            { href: '/employer/messages', label: 'Messages', icon: MessageSquare },
            { href: '/employer/company-profile', label: 'Company & Public Page', icon: Building2 },
            { href: '/employer/pricing', label: 'Subscription', icon: CreditCard },
          ]
        : [
            { href: '/candidate/dashboard', label: 'Dashboard', icon: LayoutDashboard },
            { href: '/candidate/applications', label: 'My Applications', icon: FileText },
            { href: '/candidate/saved-jobs', label: 'Saved Jobs', icon: Bookmark },
            { href: '/resume-builder', label: 'Resume Builder', icon: FileCheck2 },
            { href: '/candidate/portfolio', label: 'Public Portfolio', icon: Globe },
            { href: '/candidate/alerts', label: 'Job Alerts', icon: Bell },
            { href: '/candidate/messages', label: 'Messages', icon: MessageSquare },
            { href: '/candidate/profile', label: 'My Profile', icon: User },
          ];

  const displayName =
    portal === 'admin'
      ? user.name || 'Super Admin'
      : portal === 'employer'
        ? (user as { companyName?: string }).companyName || company.name || user.name
        : user.name || profile.name;

  const initials = (displayName || 'JC')
    .split(' ')
    .map((w) => w[0])
    .join('')
    .slice(0, 2)
    .toUpperCase();

  const avatarSrc = (user as { avatarUrl?: string | null }).avatarUrl || '';

  return (
    <div className="min-h-screen bg-[#f5f3fb] flex flex-col">
      {/* Compact Top Bar */}
      <header className="sticky top-0 z-30 h-13 bg-white border-b border-[#eae6f4] px-4 sm:px-6 flex items-center justify-between">
        <div className="flex items-center gap-3">
          <button
            type="button"
            onClick={() => setMobileMenuOpen((v) => !v)}
            className="md:hidden p-1.5 rounded-lg border border-[#eae6f4] text-[#4c1d95] cursor-pointer"
            aria-label="Open navigation"
          >
            {mobileMenuOpen ? <X className="w-4.5 h-4.5" /> : <Menu className="w-4.5 h-4.5" />}
          </button>
          <Link href={portal === 'employer' ? '/employer' : '/'} className="flex items-center">
            <img src="/images/logo.png" alt="Jobscrafter" className="h-6 w-auto" />
          </Link>
          <span className="hidden sm:inline-flex text-[11px] font-bold uppercase tracking-wider px-2.5 py-0.5 rounded-full bg-[#f3eeff] text-[#5b1bc4]">
            {portal === 'admin'
              ? 'Admin Console'
              : portal === 'employer'
                ? 'Employer Workspace'
                : 'Candidate Workspace'}
          </span>
        </div>

        <div className="flex items-center gap-3">
          {portal === 'candidate' && (
            <Link
              href="/jobs"
              className="hidden sm:inline-block text-[12px] font-semibold text-[#5b1bc4] hover:underline"
            >
              Browse Jobs
            </Link>
          )}
          <Link
            href={
              portal === 'candidate'
                ? '/candidate/alerts'
                : portal === 'employer'
                  ? '/employer/candidates'
                  : '/admin/reports'
            }
            className="relative w-8 h-8 rounded-full hover:bg-[#f3eeff] flex items-center justify-center text-[#4c1d95]"
            aria-label="Notifications"
          >
            <Bell className="w-4 h-4" />
            {unreadCount > 0 && (
              <span className="absolute top-1 right-1 w-2 h-2 rounded-full bg-[#dc2626]" />
            )}
          </Link>
          <Link
            href={
              portal === 'admin'
                ? '/admin/settings'
                : portal === 'employer'
                  ? '/employer/company-profile'
                  : '/candidate/profile'
            }
            className="flex items-center gap-2"
          >
            {avatarSrc ? (
              <img
                src={avatarSrc}
                alt={displayName}
                className="w-8 h-8 rounded-full object-cover border border-[#eae6f4]"
              />
            ) : (
              <div className="w-8 h-8 rounded-full bg-[#5b1bc4] text-white text-[11px] font-bold flex items-center justify-center">
                {initials}
              </div>
            )}
          </Link>
        </div>
      </header>

      {/* Mobile Slide-Down Sidebar */}
      {mobileMenuOpen && (
        <div className="md:hidden bg-[#2b1168] text-white px-4 py-3 space-y-1 border-b border-white/10">
          {navItems.map((item) => {
            const Icon = item.icon;
            const active = pathname === item.href;
            return (
              <Link
                key={item.href}
                href={item.href}
                onClick={() => setMobileMenuOpen(false)}
                className={`flex items-center gap-2.5 px-3 py-2 rounded-lg text-[13px] ${
                  active ? 'bg-[#7c3aed] font-bold' : 'text-white/85 hover:bg-white/10'
                }`}
              >
                <Icon className="w-4 h-4 shrink-0" />
                <span>{item.label}</span>
              </Link>
            );
          })}
          <button
            type="button"
            onClick={() => {
              setMobileMenuOpen(false);
              logout();
              router.push(portal === 'admin' ? '/admin/login' : '/login');
            }}
            className="w-full flex items-center gap-2.5 px-3 py-2 rounded-lg text-[13px] text-white/80 hover:bg-white/10"
          >
            <LogOut className="w-4 h-4" />
            <span>Logout</span>
          </button>
        </div>
      )}

      {/* Flush Sidebar + Compact Content */}
      <div className="flex flex-1">
        <aside className="hidden md:flex flex-col w-56 shrink-0 bg-gradient-to-b from-[#2e1065] via-[#260d57] to-[#1a083d] text-white py-4 px-3 border-r border-white/10">
          <div className="px-3 pb-3 mb-2.5 border-b border-white/10">
            <p className="text-[9.5px] uppercase tracking-widest text-[#c4b5fd] font-bold">
              {portal === 'admin'
                ? 'Administration'
                : portal === 'employer'
                  ? 'Employer Portal'
                  : 'Candidate Portal'}
            </p>
            <p className="text-[12.5px] font-bold truncate mt-0.5 text-white">{displayName}</p>
          </div>

          <nav className="flex-1 space-y-1">
            {navItems.map((item) => {
              const Icon = item.icon;
              const active =
                pathname === item.href ||
                (item.href !== '/admin' &&
                  item.href !== '/employer' &&
                  item.href !== '/' &&
                  pathname.startsWith(item.href + '/'));
              return (
                <Link
                  key={item.href}
                  href={item.href}
                  className={`flex items-center gap-2.5 px-3 py-2 rounded-xl text-[12px] transition-all duration-150 ${
                    active
                      ? 'bg-gradient-to-r from-[#7c3aed] to-[#6b21d6] text-white font-semibold shadow-md shadow-purple-950/40'
                      : 'text-white/75 hover:bg-white/10 hover:text-white hover:translate-x-0.5 font-medium'
                  }`}
                >
                  <Icon className="w-3.5 h-3.5 shrink-0" />
                  <span className="truncate">{item.label}</span>
                </Link>
              );
            })}
          </nav>

          <button
            type="button"
            onClick={() => {
              logout();
              router.push(portal === 'admin' ? '/admin/login' : '/login');
            }}
            className="mt-4 w-full flex items-center gap-2.5 px-3 py-2 rounded-xl text-[12px] text-white/70 hover:bg-white/10 hover:text-white transition cursor-pointer"
          >
            <LogOut className="w-3.5 h-3.5" />
            <span>Logout</span>
          </button>
        </aside>

        <main className="flex-1 min-w-0 p-4 sm:p-5 max-w-6xl w-full">{children}</main>
      </div>
    </div>
  );
}
