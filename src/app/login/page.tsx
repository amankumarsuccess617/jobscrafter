'use client';

import { Suspense, useState } from 'react';
import Link from 'next/link';
import { useRouter, useSearchParams } from 'next/navigation';
import { Mail, Phone, Lock, User, Building2, Eye, EyeOff, AlertCircle } from 'lucide-react';
import { useStore } from '@/lib/store';

function LoginContent() {
  const router = useRouter();
  const params = useSearchParams();
  const { login, sendEmailOtp, verifyEmailOtp } = useStore();

  const initialRole = params.get('role') === 'employer' ? 'employer' : 'candidate';
  const nextPath = params.get('next');

  const [role, setRole] = useState<'candidate' | 'employer'>(initialRole);
  const [mode, setMode] = useState<'login' | 'signup'>(
    params.get('mode') === 'signup' ? 'signup' : 'login',
  );
  const [name, setName] = useState('');
  const [phone, setPhone] = useState('');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [otp, setOtp] = useState('');
  const [useOtpLogin, setUseOtpLogin] = useState(false);
  const [otpSent, setOtpSent] = useState(false);
  const [infoMsg, setInfoMsg] = useState('');
  const [showPwd, setShowPwd] = useState(false);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');

  const navigateAfterAuth = (userRole?: string) => {
    if (nextPath && nextPath.startsWith('/') && !nextPath.startsWith('/admin')) {
      router.push(nextPath);
      return;
    }
    if (userRole === 'EMPLOYER') router.push('/employer/dashboard');
    else router.push('/candidate/dashboard');
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError('');
    setInfoMsg('');
    setLoading(true);

    if (mode === 'login' && !useOtpLogin) {
      const res = await login(email.trim(), password);
      setLoading(false);
      if (!res.ok) {
        setError(res.error || 'Invalid email or password');
        return;
      }
      if (res.role === 'ADMIN') {
        setError('Please use the private admin portal to sign in.');
        return;
      }
      navigateAfterAuth(res.role);
      return;
    }

    const purpose = mode === 'signup' ? 'signup' : 'login';
    if (!otpSent) {
      const res = await sendEmailOtp(email.trim(), purpose);
      setLoading(false);
      if (!res.ok) {
        setError(res.error || 'Could not send OTP email');
        return;
      }
      setOtpSent(true);
      setInfoMsg(res.message || `6-digit OTP sent to ${email.trim()}`);
      return;
    }

    const res = await verifyEmailOtp({
      email: email.trim(),
      otp: otp.trim(),
      purpose,
      name: mode === 'signup' ? name.trim() : undefined,
      phone: mode === 'signup' ? phone.trim() || undefined : undefined,
      password: mode === 'signup' ? password : undefined,
      role: role === 'employer' ? 'EMPLOYER' : 'CANDIDATE',
      companyName: mode === 'signup' && role === 'employer' ? name.trim() : undefined,
    });
    setLoading(false);
    if (!res.ok) {
      setError(res.error || 'Invalid OTP');
      return;
    }
    navigateAfterAuth(res.role);
  };

  return (
    <div className="min-h-screen bg-[#f5f3fb] flex items-center justify-center p-4">
      <div className="max-w-3xl w-full bg-white rounded-2xl border border-[#eae6f4] shadow-lg overflow-hidden grid md:grid-cols-12">
        <div className="md:col-span-5 bg-gradient-to-br from-[#5b1bc4] to-[#3b1278] p-7 text-white flex flex-col justify-between">
          <div>
            <Link href="/" className="inline-block bg-white px-3 py-1.5 rounded-xl">
              <img src="/images/logo.png" alt="Jobscrafter" className="h-5.5 w-auto" />
            </Link>
            <h2 className="mt-7 text-xl font-extrabold leading-snug">
              {role === 'employer' ? (
                <>
                  Post Jobs
                  <br />
                  Find Candidates
                  <br />
                  <span className="text-[#facc15]">Hire Faster</span>
                </>
              ) : (
                <>
                  Find Verified Jobs
                  <br />
                  Build ATS Resume
                  <br />
                  <span className="text-[#facc15]">Grow Your Career</span>
                </>
              )}
            </h2>
            <p className="mt-2.5 text-[12px] text-white/80 leading-relaxed">
              Sign in to apply for verified jobs, build your professional resume, and manage your
              public profile.
            </p>
          </div>

          <p className="text-[11px] text-white/60 mt-6">© 2026 Jobscrafter · Secure Login</p>
        </div>

        <div className="md:col-span-7 p-6 sm:p-8">
          <div className="flex flex-wrap items-center justify-between gap-2 mb-4">
            <div>
              <h1 className="text-lg font-extrabold text-[#161326]">
                {mode === 'login' ? 'Welcome Back' : 'Create Account'}
              </h1>
              <p className="text-[12px] text-[#6e6b80]">
                {mode === 'login' ? 'Sign in to continue' : 'Register your free account'}
              </p>
            </div>
            <div className="flex bg-[#f3eeff] p-1 rounded-lg text-[11px] font-semibold">
              {(['candidate', 'employer'] as const).map((r) => (
                <button
                  key={r}
                  type="button"
                  onClick={() => {
                    setRole(r);
                    setError('');
                    setOtpSent(false);
                    setInfoMsg('');
                  }}
                  className={`px-3 py-1 rounded-md capitalize cursor-pointer ${
                    role === r ? 'bg-[#6b21d6] text-white' : 'text-[#4c1d95]'
                  }`}
                >
                  {r}
                </button>
              ))}
            </div>
          </div>

          <div className="grid grid-cols-2 bg-[#f7f5fc] p-1 rounded-xl border border-[#eae6f4] mb-4 text-[12.5px] font-semibold">
            <button
              type="button"
              onClick={() => {
                setMode('login');
                setError('');
                setOtpSent(false);
              }}
              className={`py-1.5 rounded-lg cursor-pointer transition ${
                mode === 'login' ? 'bg-[#6b21d6] text-white' : 'text-[#6e6b80]'
              }`}
            >
              Login
            </button>
            <button
              type="button"
              onClick={() => {
                setMode('signup');
                setError('');
                setOtpSent(false);
              }}
              className={`py-1.5 rounded-lg cursor-pointer transition ${
                mode === 'signup' ? 'bg-[#6b21d6] text-white' : 'text-[#6e6b80]'
              }`}
            >
              Sign Up
            </button>
          </div>

          {error && (
            <div className="mb-3 px-3 py-2 rounded-lg bg-[#fee2e2] text-[#dc2626] text-[12px] font-semibold flex items-center gap-2">
              <AlertCircle className="w-4 h-4 shrink-0" />
              <span>{error}</span>
            </div>
          )}

          {infoMsg && (
            <div className="mb-3 px-3 py-2 rounded-lg bg-[#dcfce7] text-[#16a34a] text-[12px] font-semibold">
              ✓ {infoMsg}
            </div>
          )}

          <form onSubmit={handleSubmit} className="space-y-3">
            {mode === 'signup' && (
              <>
                <div className="flex items-center gap-2 px-3 py-2 rounded-xl border border-[#eae6f4] focus-within:border-[#6b21d6]">
                  {role === 'employer' ? (
                    <Building2 className="w-4 h-4 text-[#6e6b80]" />
                  ) : (
                    <User className="w-4 h-4 text-[#6e6b80]" />
                  )}
                  <input
                    required
                    value={name}
                    onChange={(e) => setName(e.target.value)}
                    placeholder={role === 'employer' ? 'Company Name' : 'Full Name'}
                    className="w-full text-[12.5px] outline-none"
                  />
                </div>
                <div className="flex items-center gap-2 px-3 py-2 rounded-xl border border-[#eae6f4] focus-within:border-[#6b21d6]">
                  <Phone className="w-4 h-4 text-[#6e6b80]" />
                  <input
                    value={phone}
                    onChange={(e) => setPhone(e.target.value)}
                    placeholder="Mobile Number (optional)"
                    className="w-full text-[12.5px] outline-none"
                  />
                </div>
              </>
            )}

            <div className="flex items-center gap-2 px-3 py-2 rounded-xl border border-[#eae6f4] focus-within:border-[#6b21d6]">
              <Mail className="w-4 h-4 text-[#6e6b80]" />
              <input
                required
                type="email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder="Email address"
                className="w-full text-[12.5px] outline-none"
              />
            </div>

            {(mode === 'signup' || !useOtpLogin) && (
              <div className="flex items-center gap-2 px-3 py-2 rounded-xl border border-[#eae6f4] focus-within:border-[#6b21d6]">
                <Lock className="w-4 h-4 text-[#6e6b80]" />
                <input
                  required
                  minLength={6}
                  type={showPwd ? 'text' : 'password'}
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  placeholder="Password (min 6 characters)"
                  className="w-full text-[12.5px] outline-none"
                />
                <button
                  type="button"
                  onClick={() => setShowPwd((v) => !v)}
                  className="text-[#6e6b80] cursor-pointer"
                >
                  {showPwd ? <EyeOff className="w-4 h-4" /> : <Eye className="w-4 h-4" />}
                </button>
              </div>
            )}

            {otpSent && (
              <div className="flex items-center gap-2 px-3 py-2 rounded-xl border-2 border-[#6b21d6] bg-[#faf8ff]">
                <Lock className="w-4 h-4 text-[#6b21d6]" />
                <input
                  required
                  value={otp}
                  onChange={(e) => setOtp(e.target.value)}
                  placeholder="Enter 6-digit Email OTP"
                  className="w-full text-[12.5px] font-bold tracking-widest outline-none bg-transparent"
                />
              </div>
            )}

            {mode === 'login' && (
              <div className="flex items-center justify-between text-[11.5px]">
                <button
                  type="button"
                  onClick={() => {
                    setUseOtpLogin((v) => !v);
                    setOtpSent(false);
                    setError('');
                    setInfoMsg('');
                  }}
                  className="font-semibold text-[#6b21d6] hover:underline cursor-pointer"
                >
                  {useOtpLogin ? 'Login with Password instead' : 'Login with Email OTP'}
                </button>
              </div>
            )}

            <button
              type="submit"
              disabled={loading}
              className="w-full py-2.5 rounded-xl bg-[#6b21d6] hover:bg-[#4c1d95] disabled:opacity-60 text-white text-[13px] font-semibold transition cursor-pointer"
            >
              {loading
                ? 'Please wait...'
                : mode === 'login' && !useOtpLogin
                  ? 'Login'
                  : otpSent
                    ? mode === 'signup'
                      ? 'Verify OTP & Create Account'
                      : 'Verify OTP & Login'
                    : 'Send Email OTP'}
            </button>
          </form>
        </div>
      </div>
    </div>
  );
}

export default function LoginPage() {
  return (
    <Suspense fallback={<div className="p-10 text-center text-sm">Loading...</div>}>
      <LoginContent />
    </Suspense>
  );
}
