import React from 'react';
import { useNavigate } from 'react-router-dom';
import { useQuery } from '@tanstack/react-query';
import { Car, Edit3, Trash2 } from 'lucide-react';
import { MainLayout } from '../../components/layout/MainLayout';
import { useVehicleStore } from '../../store/useVehicleStore';
import { catalogService } from '../../services/catalogService';
import { ProductGrid } from '../../components/product/ProductGrid';
import { EmptyState, LoadingSkeleton } from '../../components/common/StateViews';
import { PrimaryButton } from '../../components/common/Buttons';

export const VehicleResultsPage: React.FC = () => {
  const navigate = useNavigate();
  const { selectedVehicle, clearVehicle } = useVehicleStore();

  const { data: products = [], isLoading } = useQuery({
    queryKey: ['vehicle-products', selectedVehicle],
    queryFn: () =>
      selectedVehicle
        ? catalogService.getProducts({ vehicle: selectedVehicle })
        : Promise.resolve([]),
    enabled: Boolean(selectedVehicle),
  });

  if (!selectedVehicle) {
    return (
      <MainLayout title="Compatible Parts" showBack>
        <div className="px-3.5 pt-6">
          <EmptyState
            icon={<Car className="h-6 w-6" />}
            title="No Vehicle Selected"
            description="Choose your vehicle make, model, and year to see matching Kirban Performance parts."
            actionLabel="Open Vehicle Finder"
            onAction={() => navigate('/vehicle-finder')}
          />
        </div>
      </MainLayout>
    );
  }

  return (
    <MainLayout title="Compatible Parts" showBack>
      <div className="space-y-4 px-3.5 pt-3">
        {/* Selected Vehicle Summary */}
        <div className="rounded-2xl border border-[#C9232D]/25 bg-white p-4">
          <div className="flex items-start justify-between gap-3">
            <div>
              <p className="text-[11px] font-semibold uppercase tracking-wider text-[#C9232D]">
                Selected Vehicle
              </p>
              <h2 className="mt-0.5 text-base font-extrabold text-[#202124]">
                {selectedVehicle.year} {selectedVehicle.makeName}{' '}
                {selectedVehicle.modelName}
              </h2>
              <p className="mt-1 text-xs text-[#707070]">
                Showing {products.length} catalog items with verified compatibility notes for this vehicle.
              </p>
            </div>
            <div className="flex gap-1.5">
              <button
                type="button"
                onClick={() => navigate('/vehicle-finder')}
                aria-label="Edit vehicle"
                className="flex h-9 w-9 items-center justify-center rounded-xl border border-[#E7E7E7] text-[#202124] hover:bg-[#F8F8F8]"
              >
                <Edit3 className="h-4 w-4" />
              </button>
              <button
                type="button"
                onClick={() => {
                  clearVehicle();
                  navigate('/vehicle-finder');
                }}
                aria-label="Clear vehicle"
                className="flex h-9 w-9 items-center justify-center rounded-xl border border-[#E7E7E7] text-[#707070] hover:text-[#C9232D]"
              >
                <Trash2 className="h-4 w-4" />
              </button>
            </div>
          </div>
        </div>

        {isLoading ? (
          <LoadingSkeleton />
        ) : products.length === 0 ? (
          <EmptyState
            title="No Exact Matches in Current Local Catalog"
            description="Some models (such as Mustang, GTO, or Corvette) require browsing the full Kirban catalog or contacting support at 215-766-1611."
            actionLabel="Browse All Parts"
            onAction={() => navigate('/shop')}
          />
        ) : (
          <ProductGrid products={products} />
        )}

        <div className="rounded-2xl border border-[#E7E7E7] bg-white p-4 text-center">
          <p className="text-xs text-[#707070]">
            Need help confirming fitment for your {selectedVehicle.year}{' '}
            {selectedVehicle.modelName}?
          </p>
          <PrimaryButton
            className="mt-3"
            size="sm"
            onClick={() => navigate('/contact')}
          >
            Contact Technical Support
          </PrimaryButton>
        </div>
      </div>
    </MainLayout>
  );
};
