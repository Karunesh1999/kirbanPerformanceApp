import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { Car, Check, ChevronRight, RotateCcw } from 'lucide-react';
import { MainLayout } from '../../components/layout/MainLayout';
import { VEHICLE_MAKES } from '../../data/vehicles';
import { useVehicleStore } from '../../store/useVehicleStore';
import type { VehicleMake, VehicleModel } from '../../types';
import { SecondaryButton } from '../../components/common/Buttons';

export const VehicleFinderPage: React.FC = () => {
  const navigate = useNavigate();
  const { selectedVehicle, setVehicle, clearVehicle } = useVehicleStore();

  const [step, setStep] = useState<1 | 2 | 3>(1);
  const [pickedMake, setPickedMake] = useState<VehicleMake | null>(null);
  const [pickedModel, setPickedModel] = useState<VehicleModel | null>(null);

  const handleSelectMake = (make: VehicleMake) => {
    setPickedMake(make);
    setPickedModel(null);
    setStep(2);
  };

  const handleSelectModel = (model: VehicleModel) => {
    setPickedModel(model);
    setStep(3);
  };

  const handleSelectYear = (year: number) => {
    if (!pickedMake || !pickedModel) return;
    setVehicle({
      makeId: pickedMake.id,
      makeName: pickedMake.name,
      modelId: pickedModel.id,
      modelName: pickedModel.name,
      year,
    });
    navigate('/vehicle-finder/results');
  };

  return (
    <MainLayout title="Vehicle Finder" showBack>
      <div className="space-y-5 px-3.5 pt-4">
        {/* Progress Stepper */}
        <div className="grid grid-cols-3 gap-2">
          {[
            { num: 1, label: '1. Make', val: pickedMake?.name },
            { num: 2, label: '2. Model', val: pickedModel?.name },
            { num: 3, label: '3. Year', val: undefined },
          ].map((s) => {
            const active = step === s.num;
            const done = step > s.num;
            return (
              <button
                key={s.num}
                type="button"
                disabled={s.num > step}
                onClick={() => setStep(s.num as 1 | 2 | 3)}
                className={`rounded-xl border p-2.5 text-left transition-colors ${
                  active
                    ? 'border-[#C9232D] bg-[#C9232D]/5'
                    : done
                      ? 'border-[#27834A]/40 bg-white'
                      : 'border-[#E7E7E7] bg-white opacity-60'
                }`}
              >
                <div className="flex items-center justify-between">
                  <span className="text-[11px] font-bold uppercase tracking-wider text-[#707070]">
                    {s.label}
                  </span>
                  {done && <Check className="h-3.5 w-3.5 text-[#27834A]" />}
                </div>
                <p className="mt-0.5 truncate text-xs font-semibold text-[#202124]">
                  {s.val ?? 'Select'}
                </p>
              </button>
            );
          })}
        </div>

        {/* Active Vehicle Banner if already saved */}
        {selectedVehicle && (
          <div className="flex items-center justify-between gap-3 rounded-2xl border border-[#E7E7E7] bg-white p-3.5">
            <div className="flex items-center gap-2.5">
              <Car className="h-5 w-5 text-[#C9232D]" />
              <div>
                <p className="text-[11px] text-[#707070]">Currently saved</p>
                <p className="text-xs font-bold text-[#202124]">
                  {selectedVehicle.year} {selectedVehicle.makeName}{' '}
                  {selectedVehicle.modelName}
                </p>
              </div>
            </div>
            <div className="flex gap-2">
              <SecondaryButton
                size="sm"
                onClick={() => navigate('/vehicle-finder/results')}
              >
                View Parts
              </SecondaryButton>
              <button
                type="button"
                onClick={clearVehicle}
                aria-label="Clear saved vehicle"
                className="flex h-9 w-9 items-center justify-center rounded-xl border border-[#E7E7E7] text-[#707070] hover:text-[#C9232D]"
              >
                <RotateCcw className="h-4 w-4" />
              </button>
            </div>
          </div>
        )}

        {/* Step 1: Select Make */}
        {step === 1 && (
          <div className="space-y-2.5">
            <h2 className="text-base font-bold text-[#202124]">
              Select Vehicle Make
            </h2>
            <p className="text-xs text-[#707070]">
              Choose from makes supported in the Kirban Performance catalog.
            </p>
            <div className="space-y-2.5 pt-1">
              {VEHICLE_MAKES.map((make) => (
                <button
                  key={make.id}
                  type="button"
                  onClick={() => handleSelectMake(make)}
                  className="flex w-full items-center justify-between rounded-2xl border border-[#E7E7E7] bg-white p-4 text-left transition-colors hover:border-[#C9232D]"
                >
                  <div>
                    <p className="text-base font-bold text-[#202124]">
                      {make.name}
                    </p>
                    <p className="mt-0.5 text-xs text-[#707070]">
                      {make.tagline}
                    </p>
                  </div>
                  <ChevronRight className="h-5 w-5 shrink-0 text-[#C9232D]" />
                </button>
              ))}
            </div>
          </div>
        )}

        {/* Step 2: Select Model */}
        {step === 2 && pickedMake && (
          <div className="space-y-2.5">
            <h2 className="text-base font-bold text-[#202124]">
              Select {pickedMake.name} Model
            </h2>
            <div className="space-y-2.5 pt-1">
              {pickedMake.models.map((model) => (
                <button
                  key={model.id}
                  type="button"
                  onClick={() => handleSelectModel(model)}
                  className="flex w-full items-center justify-between rounded-2xl border border-[#E7E7E7] bg-white p-4 text-left transition-colors hover:border-[#C9232D]"
                >
                  <div>
                    <p className="text-sm font-bold text-[#202124]">
                      {model.name}
                    </p>
                    {model.notes && (
                      <p className="mt-0.5 text-xs text-[#707070]">
                        {model.notes}
                      </p>
                    )}
                  </div>
                  <ChevronRight className="h-5 w-5 shrink-0 text-[#C9232D]" />
                </button>
              ))}
            </div>
          </div>
        )}

        {/* Step 3: Select Year */}
        {step === 3 && pickedMake && pickedModel && (
          <div className="space-y-3">
            <h2 className="text-base font-bold text-[#202124]">
              Select {pickedMake.name} {pickedModel.name} Year
            </h2>
            <div className="grid grid-cols-3 gap-2.5 sm:grid-cols-4">
              {pickedModel.years.map((year) => (
                <button
                  key={year}
                  type="button"
                  onClick={() => handleSelectYear(year)}
                  className="flex h-12 items-center justify-center rounded-xl border border-[#E7E7E7] bg-white text-sm font-bold text-[#202124] transition-colors hover:border-[#C9232D] hover:bg-[#C9232D] hover:text-white"
                >
                  {year}
                </button>
              ))}
            </div>
          </div>
        )}
      </div>
    </MainLayout>
  );
};
