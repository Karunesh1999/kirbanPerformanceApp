import React, { useState } from 'react';
import { Globe, MapPin, Phone } from 'lucide-react';
import { MainLayout } from '../../components/layout/MainLayout';
import { DEALERS } from '../../data/secondary';
import { SearchBar } from '../../components/common/SearchBar';

export const DealerLocatorPage: React.FC = () => {
  const [query, setQuery] = useState('');
  const [intlOnly, setIntlOnly] = useState(false);

  const filtered = DEALERS.filter((d) => {
    if (intlOnly && !d.isInternational) return false;
    if (!query.trim()) return true;
    const q = query.toLowerCase();
    return (
      d.name.toLowerCase().includes(q) ||
      d.city.toLowerCase().includes(q) ||
      d.state.toLowerCase().includes(q) ||
      d.zip.toLowerCase().includes(q) ||
      d.country.toLowerCase().includes(q)
    );
  });

  return (
    <MainLayout title="Dealer Locator" showBack>
      <div className="space-y-4 px-3.5 pt-3">
        <SearchBar
          value={query}
          onChange={setQuery}
          placeholder="Search by ZIP, city, state, or country..."
        />

        <div className="flex gap-2">
          <button
            type="button"
            onClick={() => setIntlOnly(false)}
            className={`rounded-xl border px-3 py-1.5 text-xs font-semibold ${
              !intlOnly
                ? 'border-[#C9232D] bg-[#C9232D] text-white'
                : 'border-[#E7E7E7] bg-white text-[#202124]'
            }`}
          >
            All Locations
          </button>
          <button
            type="button"
            onClick={() => setIntlOnly(true)}
            className={`inline-flex items-center gap-1 rounded-xl border px-3 py-1.5 text-xs font-semibold ${
              intlOnly
                ? 'border-[#C9232D] bg-[#C9232D] text-white'
                : 'border-[#E7E7E7] bg-white text-[#202124]'
            }`}
          >
            <Globe className="h-3.5 w-3.5" />
            International
          </button>
        </div>

        {/* Map Integration Placeholder */}
        <div className="flex h-40 flex-col items-center justify-center rounded-2xl border border-[#E7E7E7] bg-white p-4 text-center">
          <MapPin className="h-7 w-7 text-[#C9232D]" />
          <p className="mt-1.5 text-sm font-bold text-[#202124]">
            Interactive Map Placeholder
          </p>
          <p className="mt-0.5 text-xs text-[#707070]">
            Kirban Performance HQ: 9000 Ogden Ave, Brookfield, IL 60513
          </p>
        </div>

        <div className="space-y-3">
          {filtered.map((dealer) => (
            <div
              key={dealer.id}
              className="rounded-2xl border border-[#E7E7E7] bg-white p-4 space-y-2"
            >
              <h2 className="text-sm font-bold text-[#202124]">{dealer.name}</h2>
              <p className="text-xs text-[#707070]">
                {dealer.city}, {dealer.state} {dealer.zip} • {dealer.country}
              </p>
              <p className="text-xs text-[#202124]">{dealer.specialty}</p>
              {dealer.phone && (
                <a
                  href={`tel:${dealer.phone}`}
                  className="inline-flex items-center gap-1.5 pt-1 text-xs font-bold text-[#C9232D]"
                >
                  <Phone className="h-3.5 w-3.5" />
                  {dealer.phone}
                </a>
              )}
            </div>
          ))}
        </div>
      </div>
    </MainLayout>
  );
};
