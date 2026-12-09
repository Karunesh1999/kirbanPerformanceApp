import React from 'react';
import { Link } from 'react-router-dom';
import { Car, ChevronRight, X } from 'lucide-react';
import { useVehicleStore } from '../../store/useVehicleStore';

export const VehicleSelector: React.FC = () => {
  const selectedVehicle = useVehicleStore((s) => s.selectedVehicle);
  const clearVehicle = useVehicleStore((s) => s.clearVehicle);

  if (selectedVehicle) {
    return (
      <div className="flex items-center justify-between gap-3 rounded-2xl border border-[#C9232D]/25 bg-white p-3.5">
        <Link
          to="/vehicle-finder/results"
          className="flex min-w-0 flex-1 items-center gap-3"
        >
          <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-[#C9232D]/10 text-[#C9232D]">
            <Car className="h-5 w-5" />
          </div>
          <div className="min-w-0">
            <p className="text-[11px] font-semibold uppercase tracking-wider text-[#C9232D]">
              Selected Vehicle
            </p>
            <p className="truncate text-sm font-bold text-[#202124]">
              {selectedVehicle.year} {selectedVehicle.makeName}{' '}
              {selectedVehicle.modelName}
            </p>
          </div>
        </Link>
        <div className="flex shrink-0 items-center gap-1.5">
          <Link
            to="/vehicle-finder"
            className="rounded-lg border border-[#E7E7E7] px-2.5 py-1.5 text-xs font-semibold text-[#202124] hover:bg-[#F8F8F8]"
          >
            Edit
          </Link>
          <button
            type="button"
            onClick={clearVehicle}
            aria-label="Clear selected vehicle"
            className="flex h-8 w-8 items-center justify-center rounded-lg text-[#707070] hover:bg-[#F8F8F8]"
          >
            <X className="h-4 w-4" />
          </button>
        </div>
      </div>
    );
  }

  return (
    <Link
      to="/vehicle-finder"
      className="flex items-center justify-between gap-3 rounded-2xl border border-[#E7E7E7] bg-white p-3.5 transition-colors hover:border-[#C9232D]/35"
    >
      <div className="flex items-center gap-3">
        <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-[#F8F8F8] text-[#C9232D]">
          <Car className="h-5 w-5" />
        </div>
        <div>
          <p className="text-sm font-bold text-[#202124]">
            Select Your Vehicle
          </p>
        </div>
      </div>
      <ChevronRight className="h-5 w-5 shrink-0 text-[#707070]" />
    </Link>
  );
};
