import { create } from 'zustand';
import { persist } from 'zustand/middleware';
import type { SelectedVehicle } from '../types';

interface VehicleState {
  selectedVehicle: SelectedVehicle | null;
  setVehicle: (vehicle: SelectedVehicle) => void;
  clearVehicle: () => void;
}

export const useVehicleStore = create<VehicleState>()(
  persist(
    (set) => ({
      selectedVehicle: null,
      setVehicle: (vehicle) => set({ selectedVehicle: vehicle }),
      clearVehicle: () => set({ selectedVehicle: null }),
    }),
    {
      name: 'kirban_vehicle_storage',
    }
  )
);
