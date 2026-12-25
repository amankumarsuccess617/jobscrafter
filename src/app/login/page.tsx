'use client';

import { Suspense, useState } from 'react';
import Link from 'next/link';
import { useRouter, useSearchParams } from 'next/navigation';
import {
  Mail,
  Phone,
  Lock,
  User,
  Building2,
  Eye,
  EyeOff,
  AlertCircle,
  ArrowLeft,
  ArrowRight,
  ShieldCheck,
  Sparkles,
  CheckCircle2,
  FileText,
  MessageCircle,
  Briefcase,
} from 'lucide-react';
import { useStore } from '@/lib/store';
import { BrandLoader } from '@/components/BrandLoader';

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

  const highlights =
    role === 'employer'
      ? [
          {
            icon: Briefcase,
            title: '2 Free Job Credits on Signup',
            desc: 'Verify your account and publish your first 2 jobs completely free.',
          },
          {
            icon: Sparkles,
            title: 'Smart Screening & ATS Ranking',
            desc: 'Set Yes/No, Radio & Checkbox questions and export applicant CSVs.',
          },
          {
            icon: MessageCircle,
            title: 'Direct Call & WhatsApp Hiring',
            desc: 'Connect with verified local candidates instantly and close roles 3x faster.',
          },
        ]
      : [
          {
            icon: CheckCircle2,
            title: '100% Verified Direct-HR Jobs',
            desc: 'Apply in 1 click or call & WhatsApp company HR directly.',
          },
          {
            icon: FileText,
            title: 'Free ATS Resume & Portfolio',
            desc: 'Build a pro resume in 4 templates and share your public profile link.',
          },
          {
            icon: Sparkles,
            title: 'Instant Shortlist & Chat Alerts',
            desc: 'Get real-time email & live chat updates when recruiters shortlist you.',
          },
        ];

  return (
    <div className="min-h-screen w-full grid lg:grid-cols-12 bg-[#f6f4fb]">
      {/* Left Showcase Panel */}
      <div className="hidden lg:flex lg:col-span-6 relative overflow-hidden bg-gradient-to-br from-[#1b0938] via-[#45158c] to-[#6b21d6] text-white p-10 xl:p-14 flex-col justify-between">
        {/* Ambient Animated Glow Orbs + Dot Grid */}
        <div className="absolute inset-0 jc-dot-grid opacity-55 pointer-events-none" />
        <div className="absolute -top-24 -left-24 w-80 h-80 rounded-full bg-[#a855f7]/30 blur-3xl jc-float pointer-events-none" />
        <div className="absolute -bottom-24 -right-16 w-96 h-96 rounded-full bg-[#facc15]/20 blur-3xl jc-float-slow pointer-events-none" />

        {/* Top Bar */}
        <div className="relative z-10 flex items-center justify-between">
          <Link
            href="/"
            className="inline-flex items-center gap-2 bg-white px-3.5 py-2 rounded-xl shadow-md hover:shadow-lg transition"
          >
            <img src="/images/logo.png" alt="Jobscrafter" className="h-5.5 w-auto" />
          </Link>
          <Link
            href="/"
            className="inline-flex items-center gap-1.5 text-[12px] font-semibold text-white/80 hover:text-white bg-white/10 hover:bg-white/15 border border-white/15 px-3 py-1.5 rounded-full transition"
          >
            <ArrowLeft className="w-3.5 h-3.5" /> Back to Home
          </Link>
        </div>

        {/* Center Hero Copy + Role-Specific Glass Cards */}
        <div className="relative z-10 max-w-lg my-auto py-8 space-y-6">
          <div className="jc-fade-up">
            <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-white/10 border border-white/15 text-[11px] font-semibold text-[#fde047] backdrop-blur-sm">
              <Sparkles className="w-3 h-3" />
              {role === 'employer' ? 'Employer Hiring Suite' : 'Candidate Career Portal'}
            </span>
            <h2 className="mt-4 text-3xl xl:text-[34px] font-bold leading-[1.18] tracking-tight">
              {role === 'employer' ? (
                <>
                  Hire Verified Talent{' '}
                  <span className="text-[#facc15]">3× Faster</span>
                </>
              ) : (
                <>
                  Land Your Next Job{' '}
                  <span className="text-[#facc15]">With Confidence</span>
                </>
              )}
            </h2>
            <p className="mt-3 text-[13.5px] text-white/80 leading-relaxed">
              {role === 'employer'
                ? 'Post openings in 2 minutes, screen candidates with structured Naukri/WorkIndia style questions, and manage your entire hiring pipeline in one place.'
                : 'Discover verified openings near you, craft an ATS-ready resume in minutes, and track every shortlist and interview in real time.'}
            </p>
          </div>

          <div className="space-y-2.5">
            {highlights.map((item, idx) => {
              const Icon = item.icon;
              return (
                <div
                  key={item.title}
                  className="jc-fade-up flex items-start gap-3.5 p-3.5 rounded-2xl bg-white/[0.08] hover:bg-white/[0.12] border border-white/12 backdrop-blur-md transition"
                  style={{ animationDelay: `${(idx + 1) * 70}ms` }}
                >
                  <div className="w-9 h-9 rounded-xl bg-white/15 flex items-center justify-center shrink-0 text-[#facc15]">
                    <Icon className="w-4 h-4" />
                  </div>
                  <div>
                    <p className="text-[13px] font-semibold text-white">{item.title}</p>
                    <p className="text-[11.5px] text-white/70 mt-0.5 leading-snug">{item.desc}</p>
                  </div>
                </div>
              );
            })}
          </div>
        </div>

        {/* Bottom Trust Strip */}
        <div className="relative z-10 flex items-center justify-between text-[11.5px] text-white/65 border-t border-white/10 pt-4">
          <span className="inline-flex items-center gap-1.5">
            <ShieldCheck className="w-4 h-4 text-[#4ade80]" />
            256-bit SSL &amp; ZeptoMail OTP Verified
          </span>
          <span>© 2026 Jobscrafter</span>
        </div>
      </div>

      {/* Right Interactive Auth Panel */}
      <div className="lg:col-span-6 flex flex-col justify-center items-center px-4 py-8 sm:px-8 relative overflow-hidden">
        {/* Subtle decorative background accent */}
        <div className="absolute -top-20 -right-20 w-72 h-72 rounded-full bg-[#6b21d6]/[0.06] blur-3xl pointer-events-none" />
        <div className="absolute -bottom-20 -left-20 w-72 h-72 rounded-full bg-[#facc15]/[0.08] blur-3xl pointer-events-none" />

        {/* Mobile Brand Header */}
        <div className="lg:hidden w-full max-w-md flex items-center justify-between mb-5 relative z-10">
          <Link href="/" className="inline-flex items-center">
            <img src="/images/logo.png" alt="Jobscrafter" className="h-6 w-auto" />
          </Link>
          <Link
            href="/"
            className="text-[12px] font-semibold text-[#6b21d6] hover:underline inline-flex items-center gap-1"
          >
            <ArrowLeft className="w-3.5 h-3.5" /> Home
          </Link>
        </div>

        <div className="jc-scale-in relative z-10 w-full max-w-[440px] bg-white rounded-3xl border border-[#e7e1f5] shadow-[0_20px_60px_-24px_rgba(76,29,149,0.22)] p-6 sm:p-8">
          {/* Role Switcher Pill */}
          <div className="flex items-center justify-between gap-2 pb-5 border-b border-[#f2eefb]">
            <div>
              <h1 className="text-[20px] font-bold text-[#161326] tracking-tight">
                {mode === 'login' ? 'Welcome Back' : 'Create Free Account'}
              </h1>
              <p className="text-[12px] text-[#6e6b80] mt-0.5">
                {role === 'employer'
                  ? 'Access your Employer Hiring Console'
                  : 'Continue to your Job Seeker Dashboard'}
              </p>
            </div>
          </div>

          <div className="mt-4 grid grid-cols-2 gap-1.5 p-1 rounded-xl bg-[#f5f2fc] border border-[#eae4f8]">
            {(
              [
                { key: 'candidate', label: 'Candidate', icon: User },
                { key: 'employer', label: 'Employer', icon: Building2 },
              ] as const
            ).map((item) => {
              const Icon = item.icon;
              const active = role === item.key;
              return (
                <button
                  key={item.key}
                  type="button"
                  onClick={() => {
                    setRole(item.key);
                    setError('');
                    setOtpSent(false);
                    setInfoMsg('');
                  }}
                  className={`py-2 rounded-lg text-[12px] font-semibold flex items-center justify-center gap-1.5 cursor-pointer transition-all ${
                    active
                      ? 'bg-[#6b21d6] text-white shadow-sm'
                      : 'text-[#5b5570] hover:text-[#161326]'
                  }`}
                >
                  <Icon className="w-3.5 h-3.5" />
                  {item.label}
                </button>
              );
            })}
          </div>

          {/* Login / Sign Up Mode Tabs */}
          <div className="mt-4 flex border-b border-[#eae6f4] text-[12.5px] font-semibold">
            <button
              type="button"
              onClick={() => {
                setMode('login');
                setError('');
                setOtpSent(false);
                setInfoMsg('');
              }}
              className={`flex-1 pb-2.5 text-center cursor-pointer transition border-b-2 -mb-px ${
                mode === 'login'
                  ? 'border-[#6b21d6] text-[#6b21d6]'
                  : 'border-transparent text-[#6e6b80] hover:text-[#161326]'
              }`}
            >
              Sign In
            </button>
            <button
              type="button"
              onClick={() => {
                setMode('signup');
                setError('');
                setOtpSent(false);
                setInfoMsg('');
              }}
              className={`flex-1 pb-2.5 text-center cursor-pointer transition border-b-2 -mb-px ${
                mode === 'signup'
                  ? 'border-[#6b21d6] text-[#6b21d6]'
                  : 'border-transparent text-[#6e6b80] hover:text-[#161326]'
              }`}
            >
              Create Account
            </button>
          </div>

          {error && (
            <div className="mt-4 px-3.5 py-2.5 rounded-xl bg-[#fef2f2] border border-[#fecaca] text-[#dc2626] text-[12px] font-medium flex items-center gap-2 jc-fade-up">
              <AlertCircle className="w-4 h-4 shrink-0" />
              <span>{error}</span>
            </div>
          )}

          {infoMsg && (
            <div className="mt-4 px-3.5 py-2.5 rounded-xl bg-[#f0fdf4] border border-[#bbf7d0] text-[#15803d] text-[12px] font-medium flex items-center gap-2 jc-fade-up">
              <CheckCircle2 className="w-4 h-4 shrink-0" />
              <span>{infoMsg}</span>
            </div>
          )}

          <form onSubmit={handleSubmit} className="mt-4 space-y-3.5">
            {mode === 'signup' && (
              <>
                <div>
                  <label className="block text-[11.5px] font-semibold text-[#4b4760] mb-1">
                    {role === 'employer' ? 'Company Name' : 'Full Name'}
                  </label>
                  <div className="flex items-center gap-2.5 px-3.5 py-2.5 rounded-xl border border-[#e5e0f2] bg-[#faf9fe] focus-within:bg-white focus-within:border-[#6b21d6] focus-within:ring-2 focus-within:ring-[#6b21d6]/15 transition">
                    {role === 'employer' ? (
                      <Building2 className="w-4 h-4 text-[#7c7491] shrink-0" />
                    ) : (
                      <User className="w-4 h-4 text-[#7c7491] shrink-0" />
                    )}
                    <input
                      required
                      value={name}
                      onChange={(e) => setName(e.target.value)}
                      placeholder={role === 'employer' ? 'e.g. Acme Tech Pvt Ltd' : 'e.g. Aman Kumar'}
                      className="w-full text-[12.5px] outline-none bg-transparent text-[#161326] placeholder:text-[#9c96ad]"
                    />
                  </div>
                </div>

                <div>
                  <label className="block text-[11.5px] font-semibold text-[#4b4760] mb-1">
                    Mobile Number <span className="text-[#9c96ad] font-normal">(optional)</span>
                  </label>
                  <div className="flex items-center gap-2.5 px-3.5 py-2.5 rounded-xl border border-[#e5e0f2] bg-[#faf9fe] focus-within:bg-white focus-within:border-[#6b21d6] focus-within:ring-2 focus-within:ring-[#6b21d6]/15 transition">
                    <Phone className="w-4 h-4 text-[#7c7491] shrink-0" />
                    <input
                      value={phone}
                      onChange={(e) => setPhone(e.target.value)}
                      placeholder="+91 9876543210"
                      className="w-full text-[12.5px] outline-none bg-transparent text-[#161326] placeholder:text-[#9c96ad]"
                    />
                  </div>
                </div>
              </>
            )}

            <div>
              <label className="block text-[11.5px] font-semibold text-[#4b4760] mb-1">
                Email Address
              </label>
              <div className="flex items-center gap-2.5 px-3.5 py-2.5 rounded-xl border border-[#e5e0f2] bg-[#faf9fe] focus-within:bg-white focus-within:border-[#6b21d6] focus-within:ring-2 focus-within:ring-[#6b21d6]/15 transition">
                <Mail className="w-4 h-4 text-[#7c7491] shrink-0" />
                <input
                  required
                  type="email"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  placeholder="you@example.com"
                  className="w-full text-[12.5px] outline-none bg-transparent text-[#161326] placeholder:text-[#9c96ad]"
                />
              </div>
            </div>

            {(mode === 'signup' || !useOtpLogin) && (
              <div>
                <div className="flex items-center justify-between mb-1">
                  <label className="text-[11.5px] font-semibold text-[#4b4760]">Password</label>
                  {mode === 'login' && (
                    <button
                      type="button"
                      onClick={() => {
                        setUseOtpLogin(true);
                        setOtpSent(false);
                        setError('');
                        setInfoMsg('');
                      }}
                      className="text-[11px] font-semibold text-[#6b21d6] hover:underline cursor-pointer"
                    >
                      Use Email OTP instead
                    </button>
                  )}
                </div>
                <div className="flex items-center gap-2.5 px-3.5 py-2.5 rounded-xl border border-[#e5e0f2] bg-[#faf9fe] focus-within:bg-white focus-within:border-[#6b21d6] focus-within:ring-2 focus-within:ring-[#6b21d6]/15 transition">
                  <Lock className="w-4 h-4 text-[#7c7491] shrink-0" />
                  <input
                    required
                    minLength={6}
                    type={showPwd ? 'text' : 'password'}
                    value={password}
                    onChange={(e) => setPassword(e.target.value)}
                    placeholder="Minimum 6 characters"
                    className="w-full text-[12.5px] outline-none bg-transparent text-[#161326] placeholder:text-[#9c96ad]"
                  />
                  <button
                    type="button"
                    onClick={() => setShowPwd((v) => !v)}
                    className="text-[#7c7491] hover:text-[#161326] cursor-pointer"
                  >
                    {showPwd ? <EyeOff className="w-4 h-4" /> : <Eye className="w-4 h-4" />}
                  </button>
                </div>
              </div>
            )}

            {mode === 'login' && useOtpLogin && (
              <div className="flex justify-end">
                <button
                  type="button"
                  onClick={() => {
                    setUseOtpLogin(false);
                    setOtpSent(false);
                    setError('');
                    setInfoMsg('');
                  }}
                  className="text-[11px] font-semibold text-[#6b21d6] hover:underline cursor-pointer"
                >
                  Sign in with Password instead
                </button>
              </div>
            )}

            {otpSent && (
              <div className="jc-fade-up">
                <label className="block text-[11.5px] font-semibold text-[#6b21d6] mb-1">
                  6-Digit Email OTP
                </label>
                <div className="flex items-center gap-2.5 px-3.5 py-2.5 rounded-xl border-2 border-[#6b21d6] bg-[#faf8ff]">
                  <ShieldCheck className="w-4 h-4 text-[#6b21d6] shrink-0" />
                  <input
                    required
                    value={otp}
                    onChange={(e) => setOtp(e.target.value)}
                    placeholder="Enter 6-digit code"
                    className="w-full text-[13px] font-bold tracking-[0.25em] outline-none bg-transparent text-[#161326]"
                  />
                </div>
              </div>
            )}

            <button
              type="submit"
              disabled={loading}
              className="jc-btn w-full py-2.5 rounded-xl bg-gradient-to-r from-[#6b21d6] to-[#5b1bc4] hover:from-[#5b1bc4] hover:to-[#4c1d95] disabled:opacity-65 text-white text-[13px] font-semibold flex items-center justify-center gap-2 cursor-pointer mt-1"
            >
              {loading ? (
                <>
                  <span className="w-4 h-4 rounded-full border-2 border-white/30 border-t-white jc-orbit" />
                  <span>Please wait...</span>
                </>
              ) : (
                <>
                  <span>
                    {mode === 'login' && !useOtpLogin
                      ? 'Sign In to Dashboard'
                      : otpSent
                        ? mode === 'signup'
                          ? 'Verify OTP & Create Account'
                          : 'Verify OTP & Sign In'
                        : 'Send Verification OTP'}
                  </span>
                  <ArrowRight className="w-4 h-4" />
                </>
              )}
            </button>
          </form>

          <p className="mt-5 text-center text-[11px] text-[#6e6b80]">
            By continuing, you agree to Jobscrafter&apos;s{' '}
            <Link href="/privacy-policy" className="text-[#6b21d6] hover:underline font-medium">
              Privacy Policy
            </Link>{' '}
            &amp;{' '}
            <Link href="/data-protection" className="text-[#6b21d6] hover:underline font-medium">
              Data Protection
            </Link>
            .
          </p>
        </div>
      </div>
    </div>
  );
}

export default function LoginPage() {
  return (
    <Suspense fallback={<BrandLoader fullScreen label="Preparing secure sign-in..." />}>
      <LoginContent />
    </Suspense>
  );
}
