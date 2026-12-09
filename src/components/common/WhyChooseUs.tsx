import React from 'react';
import { Award, ShieldCheck, Wrench, Truck } from 'lucide-react';

const REASONS = [
  {
    icon: Award,
    stat: '50+ Years',
    title: 'G-Body Heritage',
  },
  {
    icon: Wrench,
    stat: 'OEM Spec',
    title: 'Rare Reproductions',
  },
  {
    icon: ShieldCheck,
    stat: '100% Vetted',
    title: 'Enthusiast Tested',
  },
  {
    icon: Truck,
    stat: 'Fast Shipping',
    title: 'Specialist Support',
  },
];

export const WhyChooseUs: React.FC = () => {
  return (
    <section className="space-y-3">
      <div className="flex items-center justify-between">
        <h2 className="text-base font-bold tracking-tight text-[#202124]">
          Why Choose Kirban
        </h2>
        <span className="rounded-full bg-[#C9232D]/10 px-2.5 py-1 text-[10px] font-bold uppercase tracking-wide text-[#C9232D]">
          Since 1970s
        </span>
      </div>

      <div className="grid grid-cols-2 gap-2.5">
        {REASONS.map((item) => {
          const Icon = item.icon;
          return (
            <div
              key={item.title}
              className="flex flex-col items-center rounded-2xl border border-[#E7E7E7] bg-white px-3 py-4 text-center shadow-[0_1px_2px_rgba(0,0,0,0.03)] transition-colors hover:border-[#C9232D]/40"
            >
              <div className="flex h-10 w-10 items-center justify-center rounded-full bg-[#C9232D]/10 text-[#C9232D]">
                <Icon className="h-5 w-5" />
              </div>
              <span className="mt-2.5 text-sm font-extrabold text-[#202124]">
                {item.stat}
              </span>
              <span className="mt-0.5 text-[11px] font-medium text-[#707070]">
                {item.title}
              </span>
            </div>
          );
        })}
      </div>
    </section>
  );
};
