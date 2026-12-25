'use client';

import { useEffect, useRef } from 'react';
import { usePathname } from 'next/navigation';

const API_BASE = process.env.NEXT_PUBLIC_API_URL || 'https://api.jobscrafter.in/api';

export function sendWebLog(payload: {
  level?: 'INFO' | 'WARN' | 'ERROR';
  method?: string;
  path: string;
  statusCode?: number;
  message?: string;
}) {
  try {
    const body = JSON.stringify({
      source: 'WEBSITE',
      level: payload.level || 'INFO',
      method: payload.method || 'VIEW',
      path: payload.path,
      statusCode: payload.statusCode || (payload.level === 'ERROR' ? 500 : 200),
      message: payload.message || `Visited ${payload.path}`,
    });
    if (typeof navigator !== 'undefined' && navigator.sendBeacon) {
      const blob = new Blob([body], { type: 'application/json' });
      navigator.sendBeacon(`${API_BASE}/logs`, blob);
      return;
    }
    fetch(`${API_BASE}/logs`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body,
      keepalive: true,
    }).catch(() => {});
  } catch {
    // never block UI
  }
}

export function WebLogger() {
  const pathname = usePathname();
  const lastPathRef = useRef('');

  useEffect(() => {
    if (!pathname || pathname === lastPathRef.current) return;
    if (pathname.startsWith('/admin/weblogs')) return;
    lastPathRef.current = pathname;
    sendWebLog({
      level: 'INFO',
      method: 'VIEW',
      path: pathname,
      message: `Page view: ${pathname}`,
    });
  }, [pathname]);

  useEffect(() => {
    const onError = (ev: ErrorEvent) => {
      sendWebLog({
        level: 'ERROR',
        method: 'JS_ERR',
        path: window.location.pathname,
        statusCode: 500,
        message: ev.message || 'Unhandled runtime error',
      });
    };
    const onRejection = (ev: PromiseRejectionEvent) => {
      sendWebLog({
        level: 'ERROR',
        method: 'PROMISE',
        path: window.location.pathname,
        statusCode: 500,
        message: String(ev.reason || 'Unhandled promise rejection').slice(0, 300),
      });
    };
    window.addEventListener('error', onError);
    window.addEventListener('unhandledrejection', onRejection);
    return () => {
      window.removeEventListener('error', onError);
      window.removeEventListener('unhandledrejection', onRejection);
    };
  }, []);

  return null;
}
