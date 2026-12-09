import React, { useState } from 'react';
import { Link, useParams } from 'react-router-dom';
import { Car, ChevronRight, Phone } from 'lucide-react';
import { MainLayout } from '../../components/layout/MainLayout';
import { CARS_FOR_SALE, CLASSIFIED_ADS } from '../../data/secondary';
import { SearchBar } from '../../components/common/SearchBar';
import { EmptyState } from '../../components/common/StateViews';
import { PrimaryButton } from '../../components/common/Buttons';

export const CarsForSalePage: React.FC = () => {
  return (
    <MainLayout title="Cars for Sale" showBack>
      <div className="space-y-4 px-3.5 pt-3">
        <div className="rounded-2xl border border-[#E4A52C]/40 bg-[#E4A52C]/10 p-3.5 text-xs text-[#202124]">
          <p className="font-bold">Demonstration Showcase</p>
          <p className="mt-0.5 text-[#707070]">
            Collector vehicles turn over quickly. Call 215-766-1611 for current verified consignment and Cars for Sale inventory.
          </p>
        </div>

        <div className="space-y-3">
          {CARS_FOR_SALE.map((car) => (
            <Link
              key={car.id}
              to={`/cars-for-sale/${car.id}`}
              className="block overflow-hidden rounded-2xl border border-[#E7E7E7] bg-white"
            >
              <div className="aspect-[16/9] w-full bg-[#F8F8F8]">
                <img
                  src={car.images[0]}
                  alt={car.title}
                  className="h-full w-full object-cover"
                />
              </div>
              <div className="p-4">
                <div className="flex items-center justify-between">
                  <span className="rounded-md bg-[#F8F8F8] px-2 py-0.5 text-[10px] font-bold uppercase text-[#707070]">
                    {car.status}
                  </span>
                  <span className="text-xs font-semibold text-[#C9232D]">
                    {car.priceText}
                  </span>
                </div>
                <h2 className="mt-2 text-base font-bold text-[#202124]">
                  {car.title}
                </h2>
                <p className="mt-1 line-clamp-2 text-xs text-[#707070]">
                  {car.description}
                </p>
              </div>
            </Link>
          ))}
        </div>
      </div>
    </MainLayout>
  );
};

export const CarDetailPage: React.FC = () => {
  const { id } = useParams<{ id: string }>();
  const car = CARS_FOR_SALE.find((c) => c.id === id);

  if (!car) {
    return (
      <MainLayout title="Vehicle Details" showBack>
        <div className="p-4">
          <EmptyState
            icon={<Car className="h-6 w-6" />}
            title="Listing Not Found"
            description="This vehicle showcase could not be found."
          />
        </div>
      </MainLayout>
    );
  }

  return (
    <MainLayout title={`${car.year} ${car.make} ${car.model}`} showBack>
      <div className="space-y-4 px-3.5 pt-3">
        <div className="overflow-hidden rounded-2xl border border-[#E7E7E7] bg-white">
          <img
            src={car.images[0]}
            alt={car.title}
            className="aspect-[16/10] w-full object-cover"
          />
          <div className="p-4">
            <span className="rounded-md bg-[#E4A52C]/15 px-2 py-0.5 text-[10px] font-bold uppercase text-[#202124]">
              {car.status}
            </span>
            <h1 className="mt-2 text-lg font-extrabold text-[#202124]">
              {car.title}
            </h1>
            <p className="mt-1 text-sm font-bold text-[#C9232D]">
              {car.priceText}
            </p>
            <p className="mt-2 text-xs leading-relaxed text-[#707070]">
              {car.description}
            </p>
          </div>
        </div>

        <div className="rounded-2xl border border-[#E7E7E7] bg-white p-4">
          <h2 className="text-sm font-bold text-[#202124]">Listing Details</h2>
          <dl className="mt-2 divide-y divide-[#E7E7E7]">
            {car.details.map((d) => (
              <div key={d.label} className="flex justify-between py-2 text-xs">
                <dt className="text-[#707070]">{d.label}</dt>
                <dd className="font-semibold text-[#202124]">{d.value}</dd>
              </div>
            ))}
          </dl>
        </div>

        <a href="tel:215-766-1611" className="block">
          <PrimaryButton fullWidth>
            <Phone className="h-4 w-4" />
            Inquire by Phone: 215-766-1611
          </PrimaryButton>
        </a>
      </div>
    </MainLayout>
  );
};

export const ClassifiedsPage: React.FC = () => {
  const [query, setQuery] = useState('');
  const filtered = CLASSIFIED_ADS.filter(
    (ad) =>
      ad.title.toLowerCase().includes(query.toLowerCase()) ||
      ad.category.toLowerCase().includes(query.toLowerCase())
  );

  return (
    <MainLayout title="Classified Ads" showBack>
      <div className="space-y-4 px-3.5 pt-3">
        <SearchBar
          value={query}
          onChange={setQuery}
          placeholder="Search classified ads..."
        />
        <div className="space-y-2.5">
          {filtered.map((ad) => (
            <Link
              key={ad.id}
              to={`/classifieds/${ad.id}`}
              className="flex items-center justify-between rounded-2xl border border-[#E7E7E7] bg-white p-4"
            >
              <div className="min-w-0 pr-3">
                <span className="text-[10px] font-bold uppercase tracking-wider text-[#C9232D]">
                  {ad.category}
                </span>
                <h2 className="mt-0.5 text-sm font-bold text-[#202124]">
                  {ad.title}
                </h2>
                <p className="mt-1 line-clamp-2 text-xs text-[#707070]">
                  {ad.description}
                </p>
              </div>
              <ChevronRight className="h-4 w-4 shrink-0 text-[#707070]" />
            </Link>
          ))}
        </div>
      </div>
    </MainLayout>
  );
};

export const ClassifiedDetailPage: React.FC = () => {
  const { id } = useParams<{ id: string }>();
  const ad = CLASSIFIED_ADS.find((c) => c.id === id);

  if (!ad) {
    return (
      <MainLayout title="Classified Detail" showBack>
        <div className="p-4">
          <EmptyState
            title="Classified Not Found"
            description="This classified entry could not be found."
          />
        </div>
      </MainLayout>
    );
  }

  return (
    <MainLayout title="Classified Ad" showBack>
      <div className="px-3.5 pt-3">
        <div className="rounded-2xl border border-[#E7E7E7] bg-white p-4 space-y-3">
          <span className="inline-block rounded-md bg-[#F8F8F8] px-2 py-0.5 text-[10px] font-bold uppercase text-[#C9232D]">
            {ad.category}
          </span>
          <h1 className="text-lg font-extrabold text-[#202124]">{ad.title}</h1>
          <p className="text-xs text-[#707070]">
            {ad.location} • {ad.postedDate}
          </p>
          <p className="text-sm leading-relaxed text-[#202124]">
            {ad.description}
          </p>
          <div className="rounded-xl bg-[#F8F8F8] p-3 text-xs">
            <p className="font-bold text-[#202124]">Contact Information</p>
            <p className="mt-0.5 text-[#707070]">{ad.contactInfo}</p>
          </div>
        </div>
      </div>
    </MainLayout>
  );
};
