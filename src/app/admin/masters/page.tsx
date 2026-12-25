'use client';

import { useEffect, useState } from 'react';
import { Layers, MapPin, Plus, Trash2, CheckCircle2 } from 'lucide-react';
import { DashboardShell } from '@/components/DashboardShell';
import { api } from '@/lib/api';

interface CategoryItem {
  id: string;
  name: string;
  subCategories: string[];
  isActive: boolean;
}

interface LocationItem {
  id: string;
  country: string;
  state: string;
  district: string;
  city: string;
  pincode?: string | null;
}

export default function AdminMastersPage() {
  const [categories, setCategories] = useState<CategoryItem[]>([]);
  const [locations, setLocations] = useState<LocationItem[]>([]);
  const [notice, setNotice] = useState('');

  // Category form
  const [catName, setCatName] = useState('');
  const [catSubs, setCatSubs] = useState('');

  // Location form
  const [country, setCountry] = useState('India');
  const [state, setState] = useState('Bihar');
  const [district, setDistrict] = useState('');
  const [city, setCity] = useState('');
  const [pincode, setPincode] = useState('');

  const load = async () => {
    try {
      const [c, l] = await Promise.all([api.adminGetCategories(), api.adminGetLocations()]);
      setCategories(c);
      setLocations(l);
    } catch {
      // ignore
    }
  };

  useEffect(() => {
    load();
  }, []);

  const addCategory = async (e: React.FormEvent) => {
    e.preventDefault();
    setNotice('');
    try {
      await api.adminCreateCategory({
        name: catName,
        subCategories: catSubs
          .split(',')
          .map((s) => s.trim())
          .filter(Boolean),
      });
      setCatName('');
      setCatSubs('');
      setNotice('Category & sub-categories published live!');
      await load();
    } catch (err) {
      setNotice(err instanceof Error ? err.message : 'Failed to create category');
    }
  };

  const addLocation = async (e: React.FormEvent) => {
    e.preventDefault();
    setNotice('');
    try {
      await api.adminCreateLocation({ country, state, district, city, pincode });
      setDistrict('');
      setCity('');
      setPincode('');
      setNotice('Location added to live Country → State → District → City master!');
      await load();
    } catch (err) {
      setNotice(err instanceof Error ? err.message : 'Failed to create location');
    }
  };

  return (
    <DashboardShell portal="admin">
      <div className="space-y-4">
        <div className="jc-fade-up bg-white rounded-2xl border border-[#eae6f4] px-5 py-4">
          <h1 className="text-[18px] font-bold text-[#161326] flex items-center gap-2">
            <Layers className="w-5 h-5 text-[#6b21d6]" /> Categories, Sub-Categories &amp; Master
            Locations
          </h1>
          <p className="text-[12px] text-[#6e6b80] mt-0.5">
            Changes made here by Admin / Sub-Admin immediately update Employer Job Posting,
            Company Address dropdowns, Website filters &amp; Android App cities.
          </p>
        </div>

        {notice && (
          <div className="px-3.5 py-2 rounded-xl bg-[#dcfce7] text-[#15803d] text-[12px] font-semibold flex items-center gap-1.5">
            <CheckCircle2 className="w-4 h-4" /> {notice}
          </div>
        )}

        <div className="grid lg:grid-cols-12 gap-4">
          {/* Categories & Sub-Categories */}
          <div className="lg:col-span-6 bg-white rounded-2xl border border-[#eae6f4] p-5 space-y-4">
            <h2 className="text-[14.5px] font-bold text-[#161326]">
              Job Categories &amp; Sub-Categories ({categories.length})
            </h2>
            <form onSubmit={addCategory} className="space-y-2.5 text-[12px]">
              <input
                required
                value={catName}
                onChange={(e) => setCatName(e.target.value)}
                placeholder="Category Name (e.g. Healthcare & Pharmacy) *"
                className="w-full px-3 py-1.5 rounded-lg border border-[#eae6f4]"
              />
              <input
                value={catSubs}
                onChange={(e) => setCatSubs(e.target.value)}
                placeholder="Sub-Categories (comma separated, e.g. Pharmacist, Nurse, Lab Tech)"
                className="w-full px-3 py-1.5 rounded-lg border border-[#eae6f4]"
              />
              <button
                type="submit"
                className="w-full py-2 rounded-xl bg-[#6b21d6] hover:bg-[#4c1d95] text-white font-semibold inline-flex items-center justify-center gap-1.5 cursor-pointer"
              >
                <Plus className="w-3.5 h-3.5" /> Add Category
              </button>
            </form>

            <div className="space-y-2 max-h-96 overflow-y-auto pr-1">
              {categories.map((c) => (
                <div
                  key={c.id}
                  className="p-3 rounded-xl border border-[#eae6f4] flex items-start justify-between gap-2"
                >
                  <div>
                    <p className="text-[12.5px] font-bold text-[#161326]">{c.name}</p>
                    <div className="flex flex-wrap gap-1 mt-1.5">
                      {c.subCategories.map((sub) => (
                        <span
                          key={sub}
                          className="px-2 py-0.5 rounded-full bg-[#f3eeff] text-[#6b21d6] text-[10.5px] font-semibold"
                        >
                          {sub}
                        </span>
                      ))}
                    </div>
                  </div>
                  <button
                    type="button"
                    onClick={async () => {
                      await api.adminDeleteCategory(c.id);
                      await load();
                    }}
                    className="p-1.5 rounded-lg text-[#dc2626] hover:bg-[#fee2e2] cursor-pointer"
                  >
                    <Trash2 className="w-3.5 h-3.5" />
                  </button>
                </div>
              ))}
            </div>
          </div>

          {/* Hierarchical Locations */}
          <div className="lg:col-span-6 bg-white rounded-2xl border border-[#eae6f4] p-5 space-y-4">
            <h2 className="text-[14.5px] font-bold text-[#161326] flex items-center gap-1.5">
              <MapPin className="w-4 h-4 text-[#6b21d6]" /> Master Locations ({locations.length})
            </h2>
            <form onSubmit={addLocation} className="grid grid-cols-2 gap-2.5 text-[12px]">
              <input
                required
                value={country}
                onChange={(e) => setCountry(e.target.value)}
                placeholder="Country *"
                className="px-3 py-1.5 rounded-lg border border-[#eae6f4]"
              />
              <input
                required
                value={state}
                onChange={(e) => setState(e.target.value)}
                placeholder="State *"
                className="px-3 py-1.5 rounded-lg border border-[#eae6f4]"
              />
              <input
                required
                value={district}
                onChange={(e) => setDistrict(e.target.value)}
                placeholder="District *"
                className="px-3 py-1.5 rounded-lg border border-[#eae6f4]"
              />
              <input
                required
                value={city}
                onChange={(e) => setCity(e.target.value)}
                placeholder="City *"
                className="px-3 py-1.5 rounded-lg border border-[#eae6f4]"
              />
              <input
                value={pincode}
                onChange={(e) => setPincode(e.target.value)}
                placeholder="Pin Code (e.g. 800001)"
                className="col-span-2 px-3 py-1.5 rounded-lg border border-[#eae6f4]"
              />
              <button
                type="submit"
                className="col-span-2 py-2 rounded-xl bg-[#6b21d6] hover:bg-[#4c1d95] text-white font-semibold inline-flex items-center justify-center gap-1.5 cursor-pointer"
              >
                <Plus className="w-3.5 h-3.5" /> Add Location
              </button>
            </form>

            <div className="divide-y divide-[#f3eeff] max-h-96 overflow-y-auto pr-1">
              {locations.map((l) => (
                <div key={l.id} className="py-2 flex items-center justify-between gap-2 text-[12px]">
                  <div>
                    <p className="font-semibold text-[#161326]">
                      {l.city}, {l.district}
                    </p>
                    <p className="text-[11px] text-[#6e6b80]">
                      {l.state}, {l.country} {l.pincode ? `• PIN ${l.pincode}` : ''}
                    </p>
                  </div>
                  <button
                    type="button"
                    onClick={async () => {
                      await api.adminDeleteLocation(l.id);
                      await load();
                    }}
                    className="p-1.5 rounded-lg text-[#dc2626] hover:bg-[#fee2e2] cursor-pointer"
                  >
                    <Trash2 className="w-3.5 h-3.5" />
                  </button>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </DashboardShell>
  );
}
