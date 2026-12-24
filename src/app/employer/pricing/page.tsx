'use client';

import { useEffect, useState } from 'react';
import { useRouter } from 'next/navigation';
import { CheckCircle2, Sparkles } from 'lucide-react';
import { Navbar } from '@/components/Navbar';
import { Footer } from '@/components/Footer';
import { useStore } from '@/lib/store';
import { api } from '@/lib/api';

interface PlanItem {
  id: string;
  name: string;
  price: number;
  credits: number;
  badge: string;
  features: string[];
}

export default function EmployerPricingPage() {
  const router = useRouter();
  const { user, company, updateCompany } = useStore();
  const [freeCredits, setFreeCredits] = useState(2);
  const [plans, setPlans] = useState<PlanItem[]>([
    {
      id: 'Starter',
      name: 'Starter Plan',
      price: 249,
      credits: 5,
      badge: 'Starts ₹249',
      features: [
        '5 Paid Boosted Job Posts',
        '5x Higher Visibility',
        'Full Candidate CSV Export',
        'Direct Call & WhatsApp HR',
      ],
    },
    {
      id: 'Growth',
      name: 'Growth Plan',
      price: 699,
      credits: 15,
      badge: 'Most Popular',
      features: [
        '15 Paid Boosted Job Posts',
        'Top Feed Priority Visibility',
        'ATS Auto-Shortlisting + CSV',
        'Public Company Landing Page',
      ],
    },
    {
      id: 'Enterprise',
      name: 'Enterprise Plan',
      price: 1499,
      credits: 50,
      badge: 'High Volume',
      features: [
        '50 Paid Boosted Job Posts',
        'Dedicated Support & Featured Tag',
        'Unlimited Candidate CSV Export',
        'Priority Hiring Alerts',
      ],
    },
  ]);
  const [selected, setSelected] = useState(company.plan);
  const [notice, setNotice] = useState('');

  useEffect(() => {
    api
      .getPlans()
      .then((res) => {
        if (res.freeJobCreditsDefault !== undefined) setFreeCredits(res.freeJobCreditsDefault);
        if (Array.isArray(res.plans) && res.plans.length > 0) setPlans(res.plans);
      })
      .catch(() => {});
  }, []);

  const subscribe = async (plan: PlanItem) => {
    if (!user) {
      router.push('/login?role=employer&mode=signup');
      return;
    }
    try {
      await api.subscribePlan(plan.id);
      setSelected(plan.id);
      updateCompany({ plan: plan.id });
      setNotice(`Activated ${plan.name} (+${plan.credits} Paid Boosted Job Credits added)!`);
    } catch {
      setNotice('Could not activate plan. Please login as Employer.');
    }
  };

  return (
    <div className="min-h-screen bg-[#f7f5fc] flex flex-col">
      <Navbar portal="employer" />

      <div className="max-w-5xl w-full mx-auto px-4 sm:px-6 py-10 flex-1">
        <div className="text-center max-w-xl mx-auto">
          <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-[#f3eeff] text-[#5b1bc4] text-[11px] font-bold">
            <Sparkles className="w-3.5 h-3.5" /> New Verified Employers Get {freeCredits} FREE Job
            Posts!
          </span>
          <h1 className="text-2xl sm:text-3xl font-extrabold text-[#161326] mt-3">
            Simple, Affordable Hiring Plans
          </h1>
          <p className="mt-2 text-[13px] text-[#6e6b80]">
            Start free with {freeCredits} standard job posts, then upgrade for 5x higher candidate
            visibility &amp; full CSV exports.
          </p>
        </div>

        {notice && (
          <div className="mt-5 px-4 py-2.5 rounded-xl bg-[#dcfce7] text-[#15803d] text-[12.5px] font-semibold text-center">
            ✓ {notice}
          </div>
        )}

        <div className="mt-8 grid md:grid-cols-3 gap-5 items-stretch">
          {plans.map((p, idx) => {
            const active = selected === p.id;
            const popular = idx === 1;
            return (
              <div
                key={p.id}
                className={`bg-white rounded-2xl p-6 flex flex-col justify-between relative ${
                  popular ? 'border-2 border-[#6b21d6] shadow-lg' : 'border border-[#eae6f4]'
                }`}
              >
                <span
                  className={`absolute -top-3 left-1/2 -translate-x-1/2 text-[10.5px] font-bold px-3 py-0.5 rounded-full ${
                    popular ? 'bg-[#6b21d6] text-white' : 'bg-[#f3eeff] text-[#5b1bc4]'
                  }`}
                >
                  {p.badge}
                </span>

                <div>
                  <h2 className="text-base font-extrabold text-[#161326]">{p.name}</h2>
                  <p className="mt-2">
                    <span className="text-3xl font-black text-[#161326]">₹{p.price}</span>
                    <span className="text-[12.5px] text-[#6e6b80]"> / pack ({p.credits} jobs)</span>
                  </p>
                  <ul className="mt-5 space-y-2.5 text-[12.5px] text-[#4b4760]">
                    {p.features.map((f) => (
                      <li key={f} className="flex items-center gap-2">
                        <CheckCircle2 className="w-4 h-4 text-[#16a34a] shrink-0" />
                        {f}
                      </li>
                    ))}
                  </ul>
                </div>

                <button
                  type="button"
                  onClick={() => subscribe(p)}
                  className={`mt-6 w-full py-2.5 rounded-xl text-[12.5px] font-bold transition cursor-pointer ${
                    active
                      ? 'bg-[#16a34a] text-white'
                      : popular
                        ? 'bg-[#6b21d6] hover:bg-[#4c1d95] text-white'
                        : 'border border-[#6b21d6] text-[#6b21d6] hover:bg-[#f3eeff]'
                  }`}
                >
                  {active ? 'Current Plan ✓' : `Activate ₹${p.price} Plan`}
                </button>
              </div>
            );
          })}
        </div>
      </div>

      <Footer portal="employer" />
    </div>
  );
}
