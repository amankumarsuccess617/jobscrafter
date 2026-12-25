'use client';

import { useState } from 'react';
import Link from 'next/link';
import { usePathname, useRouter } from 'next/navigation';
import { LogOut, LayoutDashboard, Menu, X } from 'lucide-react';
import { useStore } from '@/lib/store';

export function Navbar({ portal = 'candidate' }: { portal?: 'candidate' | 'employer' }) {
  const pathname = usePathname();
  const router = useRouter();
  const { user, logout } = useStore();
  const [open, setOpen] = useState(false);
  const isEmployer = portal === 'employer';

  const dashboardHref =
    user?.role === 'ADMIN'
      ? '/admin'
      : user?.role === 'EMPLOYER'
        ? '/employer/dashboard'
        : '/candidate/dashboard';

  const links = isEmployer
    ? [
        { href: '/employer', label: 'Employer Home' },
        { href: '/employer/pricing', label: 'Pricing' },
        { href: '/', label: 'For Job Seekers' },
        ...(user?.role === 'EMPLOYER'
          ? [
              { href: '/employer/post-job', label: 'Post a Job' },
              { href: '/employer/dashboard', label: 'Dashboard' },
            ]
          : []),
      ]
    : [
        { href: '/jobs', label: 'Find Jobs' },
        { href: '/blog', label: 'Blog' },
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
      <div className="max-w-6xl mx-auto px-4 sm:px-6 h-14 flex items-center justify-between gap-2">
        <Link href={isEmployer ? '/employer' : '/'} className="flex items-center shrink-0">
          <img
            src="/images/logo.png"
            alt="Jobscrafter"
            className="h-6 sm:h-6.5 w-auto object-contain"
          />
        </Link>

        {/* Desktop Nav */}
        <nav className="hidden md:flex items-center gap-5 text-[12.5px] font-medium">
          {links.map((l) => {
            const active = pathname === l.href;
            return (
              <Link
                key={l.label}
                href={l.href}
                className={`whitespace-nowrap ${
                  active
                    ? 'text-[#6b21d6] font-semibold'
                    : 'text-[#4b4760] hover:text-[#6b21d6] transition-colors'
                }`}
              >
                {l.label}
              </Link>
            );
          })}
        </nav>

        {/* Desktop Actions */}
        <div className="hidden md:flex items-center gap-2 shrink-0">
          {user ? (
            <>
              <Link
                href={dashboardHref}
                className="inline-flex items-center gap-1.5 text-[12px] font-semibold bg-[#f3eeff] text-[#5b1bc4] hover:bg-[#e9d5ff] px-3 py-1.5 rounded-lg whitespace-nowrap transition"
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
                className="inline-flex items-center gap-1 text-[12px] font-medium text-[#6e6b80] hover:text-[#dc2626] px-2.5 py-1.5 rounded-lg whitespace-nowrap transition cursor-pointer"
              >
                <LogOut className="w-3.5 h-3.5" />
                Logout
              </button>
            </>
          ) : isEmployer ? (
            <>
              <Link
                href="/login?role=employer"
                className="text-[12px] font-semibold text-[#6b21d6] hover:bg-[#f3eeff] px-3 py-1.5 rounded-lg whitespace-nowrap transition"
              >
                Login
              </Link>
              <Link
                href="/login?role=employer&mode=signup"
                className="text-[12px] font-semibold bg-[#6b21d6] hover:bg-[#4c1d95] text-white px-3.5 py-1.5 rounded-lg whitespace-nowrap transition"
              >
                Post a Job
              </Link>
            </>
          ) : (
            <>
              <Link
                href="/login"
                className="text-[12px] font-semibold text-[#4b4760] hover:text-[#6b21d6] px-3 py-1.5 whitespace-nowrap"
              >
                Login
              </Link>
              <Link
                href="/login?mode=signup"
                className="text-[12px] font-semibold bg-[#6b21d6] hover:bg-[#4c1d95] text-white px-3.5 py-1.5 rounded-lg whitespace-nowrap transition"
              >
                Sign Up
              </Link>
            </>
          )}
        </div>

        {/* Mobile Compact Actions + Hamburger */}
        <div className="flex md:hidden items-center gap-2 shrink-0">
          {user ? (
            <Link
              href={dashboardHref}
              className="text-[11.5px] font-bold bg-[#f3eeff] text-[#5b1bc4] px-2.5 py-1.5 rounded-lg whitespace-nowrap"
            >
              Dashboard
            </Link>
          ) : (
            <Link
              href={isEmployer ? '/login?role=employer' : '/login'}
              className="text-[11.5px] font-bold bg-[#6b21d6] text-white px-3 py-1.5 rounded-lg whitespace-nowrap"
            >
              Login
            </Link>
          )}
          <button
            type="button"
            onClick={() => setOpen((v) => !v)}
            className="p-2 rounded-lg border border-[#eae6f4] text-[#4c1d95] cursor-pointer"
            aria-label="Toggle Menu"
          >
            {open ? <X className="w-4.5 h-4.5" /> : <Menu className="w-4.5 h-4.5" />}
          </button>
        </div>
      </div>

      {/* Mobile Dropdown Drawer */}
      {open && (
        <div className="md:hidden bg-white border-t border-[#eae6f4] px-4 py-3 space-y-1.5 shadow-lg">
          {links.map((l) => (
            <Link
              key={l.label}
              href={l.href}
              onClick={() => setOpen(false)}
              className={`block px-3 py-2 rounded-lg text-[13px] font-semibold ${
                pathname === l.href
                  ? 'bg-[#f3eeff] text-[#5b1bc4]'
                  : 'text-[#161326] hover:bg-[#f7f5fc]'
              }`}
            >
              {l.label}
            </Link>
          ))}
          <div className="pt-2 border-t border-[#eae6f4] flex gap-2">
            {user ? (
              <button
                type="button"
                onClick={() => {
                  setOpen(false);
                  logout();
                  router.push('/login');
                }}
                className="w-full py-2 rounded-lg bg-[#fee2e2] text-[#dc2626] text-[12.5px] font-bold"
              >
                Logout
              </button>
            ) : (
              <>
                <Link
                  href={isEmployer ? '/login?role=employer' : '/login'}
                  onClick={() => setOpen(false)}
                  className="flex-1 py-2 text-center rounded-lg border border-[#6b21d6] text-[#6b21d6] text-[12.5px] font-bold"
                >
                  Login
                </Link>
                <Link
                  href={isEmployer ? '/login?role=employer&mode=signup' : '/login?mode=signup'}
                  onClick={() => setOpen(false)}
                  className="flex-1 py-2 text-center rounded-lg bg-[#6b21d6] text-white text-[12.5px] font-bold"
                >
                  {isEmployer ? 'Post a Job' : 'Sign Up'}
                </Link>
              </>
            )}
          </div>
        </div>
      )}
    </header>
  );
}
