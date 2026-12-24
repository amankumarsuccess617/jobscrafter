'use client';

import { useState } from 'react';
import { useRouter } from 'next/navigation';
import { ShieldCheck, Lock, Mail, AlertCircle } from 'lucide-react';
import { useStore } from '@/lib/store';

export default function PrivateAdminLoginPage() {
  const router = useRouter();
  const { login, logout } = useStore();
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError('');
    setLoading(true);
    const res = await login(email.trim(), password);
    setLoading(false);
    if (!res.ok) {
      setError(res.error || 'Invalid credentials');
      return;
    }
    if (res.role !== 'ADMIN') {
      logout();
      setError('Access denied: Administrator privileges required.');
      return;
    }
    router.push('/admin');
  };

  return (
    <div className="min-h-screen bg-[#140a2b] flex items-center justify-center p-4">
      <div className="w-full max-w-sm bg-white rounded-2xl shadow-2xl p-6 border border-[#eae6f4]">
        <div className="flex items-center gap-2.5 mb-5">
          <div className="w-9 h-9 rounded-xl bg-[#5b1bc4] text-white flex items-center justify-center">
            <ShieldCheck className="w-5 h-5" />
          </div>
          <div>
            <h1 className="text-[16px] font-extrabold text-[#161326]">Admin Console</h1>
            <p className="text-[11px] text-[#6e6b80]">Restricted internal portal</p>
          </div>
        </div>

        {error && (
          <div className="mb-3.5 px-3 py-2 rounded-lg bg-[#fef2f2] border border-[#fecaca] text-[#b91c1c] text-[12px] flex items-center gap-2">
            <AlertCircle className="w-4 h-4 shrink-0" />
            <span>{error}</span>
          </div>
        )}

        <form onSubmit={handleSubmit} className="space-y-3">
          <div>
            <label className="block text-[11.5px] font-semibold text-[#4b4760] mb-1">
              Admin Email
            </label>
            <div className="relative">
              <Mail className="w-4 h-4 text-[#6e6b80] absolute left-3 top-2.5" />
              <input
                type="email"
                required
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder="admin@jobscrafter.com"
                className="w-full pl-9 pr-3 py-2 rounded-lg border border-[#e2dff0] text-[12.5px] focus:outline-none focus:border-[#6b21d6]"
              />
            </div>
          </div>

          <div>
            <label className="block text-[11.5px] font-semibold text-[#4b4760] mb-1">
              Password
            </label>
            <div className="relative">
              <Lock className="w-4 h-4 text-[#6e6b80] absolute left-3 top-2.5" />
              <input
                type="password"
                required
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                placeholder="••••••••"
                className="w-full pl-9 pr-3 py-2 rounded-lg border border-[#e2dff0] text-[12.5px] focus:outline-none focus:border-[#6b21d6]"
              />
            </div>
          </div>

          <button
            type="submit"
            disabled={loading}
            className="w-full py-2.5 rounded-xl bg-[#5b1bc4] hover:bg-[#4c1d95] text-white text-[13px] font-semibold transition cursor-pointer disabled:opacity-60"
          >
            {loading ? 'Signing in...' : 'Sign In to Admin'}
          </button>
        </form>
      </div>
    </div>
  );
}
