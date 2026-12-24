'use client';

import Link from 'next/link';
import { usePathname, useRouter } from 'next/navigation';
import { LogOut, LayoutDashboard } from 'lucide-react';
import { useStore } from '@/lib/store';

export function Navbar({ portal = 'candidate' }: { portal?: 'candidate' | 'employer' }) {
  const pathname = usePathname();
  const router = useRouter();
  const { user, logout } = useStore();
  const isEmployer = portal === 'employer';

  const dashboardHref =
    user?.role === 'ADMIN'
      ? '/admin'
      : user?.role === 'EMPLOYER'
        ? '/employer/dashboard'
        : '/candidate/dashboard';

  const links = isEmployer
    ? [
        { href: '/employer', label: 'Home' },
        { href: '/employer/pricing', label: 'Pricing' },
        ...(user?.role === 'EMPLOYER'
          ? [
              { href: '/employer/post-job', label: 'Post a Job' },
              { href: '/employer/dashboard', label: 'Dashboard' },
            ]
          : []),
      ]
    : [
        { href: '/jobs', label: 'Find Jobs' },
        { href: '/employer', label: 'For Employers' },
        {
          href: user ? '/resume-builder' : '/login?next=/resume-builder',
          label: 'Resume Builder',
        },
        ...(user?.role === 'CANDIDATE'
          ? [{ href: '/candidate/dashboard', label: 'Dashboard' }]
          : []),
      ];

  return (
    <header className="sticky top-0 z-40 bg-white/95 backdrop-blur border-b border-[#eae6f4]">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 h-13 flex items-center justify-between gap-4">
        <Link href={isEmployer ? '/employer' : '/'} className="flex items-center shrink-0">
          <img
            src="/images/logo.png"
            alt="Jobscrafter"
            className="h-6.5 w-auto object-contain"
          />
        </Link>

        <nav className="hidden md:flex items-center gap-5 text-[12.5px] font-medium">
          {links.map((l) => {
            const active = pathname === l.href;
            return (
              <Link
                key={l.label}
                href={l.href}
                className={
                  active
                    ? 'text-[#6b21d6] font-semibold'
                    : 'text-[#4b4760] hover:text-[#6b21d6] transition-colors'
                }
              >
                {l.label}
              </Link>
            );
          })}
        </nav>

        <div className="flex items-center gap-2">
          {user ? (
            <>
              <Link
                href={dashboardHref}
                className="inline-flex items-center gap-1.5 text-[12px] font-semibold bg-[#f3eeff] text-[#5b1bc4] hover:bg-[#e9d5ff] px-3 py-1.5 rounded-lg transition"
              >
                <LayoutDashboard className="w-3.5 h-3.5" />
                Dashboard
              </Link>
              <button
                type="button"
                onClick={() => {
                  logout();
                  router.push('/login');
                }}
                className="inline-flex items-center gap-1 text-[12px] font-medium text-[#6e6b80] hover:text-[#dc2626] px-2.5 py-1.5 rounded-lg transition cursor-pointer"
                title="Logout"
              >
                <LogOut className="w-3.5 h-3.5" />
                <span className="hidden sm:inline">Logout</span>
              </button>
            </>
          ) : isEmployer ? (
            <>
              <Link
                href="/"
                className="text-[12px] font-medium text-[#4b4760] hover:text-[#6b21d6] px-2 py-1.5"
              >
                Job Seekers
              </Link>
              <Link
                href="/login?role=employer"
                className="text-[12px] font-semibold text-[#6b21d6] hover:bg-[#f3eeff] px-3 py-1.5 rounded-lg transition"
              >
                Login
              </Link>
              <Link
                href="/login?role=employer&mode=signup"
                className="text-[12px] font-semibold bg-[#6b21d6] hover:bg-[#4c1d95] text-white px-3.5 py-1.5 rounded-lg transition"
              >
                Post a Job
              </Link>
            </>
          ) : (
            <>
              <Link
                href="/login"
                className="text-[12px] font-semibold text-[#4b4760] hover:text-[#6b21d6] px-3 py-1.5"
              >
                Login
              </Link>
              <Link
                href="/login?mode=signup"
                className="text-[12px] font-semibold bg-[#6b21d6] hover:bg-[#4c1d95] text-white px-3.5 py-1.5 rounded-lg transition"
              >
                Sign Up
              </Link>
            </>
          )}
        </div>
      </div>
    </header>
  );
}
