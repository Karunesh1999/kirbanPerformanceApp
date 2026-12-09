import React from 'react';
import { X } from 'lucide-react';
import type { Product, VehicleMakeId } from '../../types';
import { VEHICLE_MAKES } from '../../data/vehicles';
import { PrimaryButton, SecondaryButton } from '../common/Buttons';

export interface FilterState {
  make?: VehicleMakeId;
  productType: Product['productType'] | 'all';
  maxPrice?: number;
}

interface FilterDrawerProps {
  open: boolean;
  onClose: () => void;
  filters: FilterState;
  onApply: (next: FilterState) => void;
  onReset: () => void;
  hideMakeFilter?: boolean;
}

const PRODUCT_TYPES: { value: Product['productType'] | 'all'; label: string }[] = [
  { value: 'all', label: 'All Types' },
  { value: 'reproduction', label: 'Reproduction' },
  { value: 'performance', label: 'Performance' },
  { value: 'additive', label: 'Oil Additive' },
  { value: 'merchandise', label: 'Merchandise' },
];

const PRICE_CAPS = [
  { label: 'Any Price', value: undefined },
  { label: 'Under $50', value: 50 },
  { label: 'Under $150', value: 150 },
  { label: 'Under $300', value: 300 },
  { label: 'Under $500', value: 500 },
];

export const FilterDrawer: React.FC<FilterDrawerProps> = ({
  open,
  onClose,
  filters,
  onApply,
  onReset,
  hideMakeFilter = false,
}) => {
  const [draft, setDraft] = React.useState<FilterState>(filters);

  React.useEffect(() => {
    setDraft(filters);
  }, [filters, open]);

  if (!open) return null;

  return (
    <div className="fixed inset-0 z-50 flex items-end justify-center bg-black/45 sm:items-center">
      <div className="max-h-[85vh] w-full max-w-md overflow-y-auto rounded-t-3xl bg-white p-5 sm:rounded-2xl">
        <div className="flex items-center justify-between border-b border-[#E7E7E7] pb-3">
          <h3 className="text-base font-bold text-[#202124]">Filter Parts</h3>
          <button
            type="button"
            onClick={onClose}
            aria-label="Close filters"
            className="rounded-lg p-1.5 text-[#707070] hover:bg-[#F8F8F8]"
          >
            <X className="h-5 w-5" />
          </button>
        </div>

        <div className="mt-4 space-y-5">
          {!hideMakeFilter && (
            <div>
            <p className="mb-2 text-xs font-semibold uppercase tracking-wider text-[#707070]">
              Vehicle Make
            </p>
            <div className="flex flex-wrap gap-2">
              <button
                type="button"
                onClick={() => setDraft((d) => ({ ...d, make: undefined }))}
                className={`rounded-xl border px-3 py-1.5 text-xs font-semibold ${
                  !draft.make
                    ? 'border-[#C9232D] bg-[#C9232D]/10 text-[#C9232D]'
                    : 'border-[#E7E7E7] text-[#202124]'
                }`}
              >
                All Makes
              </button>
              {VEHICLE_MAKES.map((m) => (
                <button
                  key={m.id}
                  type="button"
                  onClick={() => setDraft((d) => ({ ...d, make: m.id }))}
                  className={`rounded-xl border px-3 py-1.5 text-xs font-semibold ${
                    draft.make === m.id
                      ? 'border-[#C9232D] bg-[#C9232D]/10 text-[#C9232D]'
                      : 'border-[#E7E7E7] text-[#202124]'
                  }`}
                >
                  {m.name}
                </button>
              ))}
            </div>
          </div>
          )}

          <div>
            <p className="mb-2 text-xs font-semibold uppercase tracking-wider text-[#707070]">
              Part Type
            </p>
            <div className="flex flex-wrap gap-2">
              {PRODUCT_TYPES.map((t) => (
                <button
                  key={t.value}
                  type="button"
                  onClick={() => setDraft((d) => ({ ...d, productType: t.value }))}
                  className={`rounded-xl border px-3 py-1.5 text-xs font-semibold ${
                    draft.productType === t.value
                      ? 'border-[#C9232D] bg-[#C9232D]/10 text-[#C9232D]'
                      : 'border-[#E7E7E7] text-[#202124]'
                  }`}
                >
                  {t.label}
                </button>
              ))}
            </div>
          </div>

          <div>
            <p className="mb-2 text-xs font-semibold uppercase tracking-wider text-[#707070]">
              Max Price
            </p>
            <div className="flex flex-wrap gap-2">
              {PRICE_CAPS.map((p) => (
                <button
                  key={p.label}
                  type="button"
                  onClick={() => setDraft((d) => ({ ...d, maxPrice: p.value }))}
                  className={`rounded-xl border px-3 py-1.5 text-xs font-semibold ${
                    draft.maxPrice === p.value
                      ? 'border-[#C9232D] bg-[#C9232D]/10 text-[#C9232D]'
                      : 'border-[#E7E7E7] text-[#202124]'
                  }`}
                >
                  {p.label}
                </button>
              ))}
            </div>
          </div>
        </div>

        <div className="mt-6 grid grid-cols-2 gap-2.5 border-t border-[#E7E7E7] pt-4">
          <SecondaryButton
            onClick={() => {
              onReset();
              onClose();
            }}
          >
            Reset
          </SecondaryButton>
          <PrimaryButton
            onClick={() => {
              onApply(draft);
              onClose();
            }}
          >
            Apply Filters
          </PrimaryButton>
        </div>
      </div>
    </div>
  );
};
