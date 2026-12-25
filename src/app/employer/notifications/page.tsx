'use client';

import { Bell, CheckCheck } from 'lucide-react';
import { DashboardShell } from '@/components/DashboardShell';
import { useStore } from '@/lib/store';

export default function EmployerNotificationsPage() {
  const { notifications, markAllNotificationsRead } = useStore();

  return (
    <DashboardShell portal="employer">
      <div className="space-y-4">
        <div className="flex items-center justify-between gap-2">
          <div>
            <h1 className="text-[19px] font-bold text-[#17132B] flex items-center gap-2">
              <Bell className="w-5 h-5 text-[#5B21B6]" /> Notifications
            </h1>
            <p className="text-[12px] text-[#6e6b80]">
              New candidate applications, interview alerts, sales offers &amp; KYC updates
            </p>
          </div>
          <button
            type="button"
            onClick={markAllNotificationsRead}
            className="px-3.5 py-1.5 rounded-xl bg-white border border-[#e8e3f5] text-[12px] font-semibold text-[#5B21B6] inline-flex items-center gap-1.5 cursor-pointer"
          >
            <CheckCheck className="w-3.5 h-3.5" /> Mark All Read
          </button>
        </div>

        <div className="bg-white rounded-2xl border border-[#e8e3f5] divide-y divide-[#f3efff]">
          {notifications.length === 0 ? (
            <p className="py-10 text-center text-[12.5px] text-[#6e6b80]">
              You&apos;re all caught up — no new notifications.
            </p>
          ) : (
            notifications.map((n) => (
              <div
                key={n.id}
                className={`p-4 flex items-start justify-between gap-3 ${n.isRead ? '' : 'bg-[#faf8ff]'}`}
              >
                <div>
                  <p className="text-[13px] font-bold text-[#17132B]">{n.title}</p>
                  <p className="text-[12px] text-[#4b4760] mt-0.5">{n.body}</p>
                </div>
                <span className="text-[11px] text-[#6e6b80] shrink-0">{n.time}</span>
              </div>
            ))
          )}
        </div>
      </div>
    </DashboardShell>
  );
}
