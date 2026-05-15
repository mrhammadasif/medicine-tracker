import { create } from "zustand";
import type { Medicine, DoseLog, DoseWithMedicine } from "@/lib/types";

interface MedicineState {
  medicines: Medicine[];
  todayDoses: DoseWithMedicine[];
  missedDoses: DoseWithMedicine[];
  isLoading: boolean;

  // Actions — implement business logic in Phase 2
  setMedicines: (medicines: Medicine[]) => void;
  setTodayDoses: (doses: DoseWithMedicine[]) => void;
  setMissedDoses: (doses: DoseWithMedicine[]) => void;
  setLoading: (loading: boolean) => void;
  fetchMedicines: () => Promise<void>;
  fetchTodayDoses: () => Promise<void>;
  fetchMissedDoses: () => Promise<void>;
  markDoseTaken: (
    doseId: string,
    photoBase64: string,
    latitude: number,
    longitude: number
  ) => Promise<void>;
}

export const useMedicineStore = create<MedicineState>((set) => ({
  medicines: [],
  todayDoses: [],
  missedDoses: [],
  isLoading: false,

  setMedicines: (medicines) => set({ medicines }),
  setTodayDoses: (todayDoses) => set({ todayDoses }),
  setMissedDoses: (missedDoses) => set({ missedDoses }),
  setLoading: (isLoading) => set({ isLoading }),

  // Placeholder actions — to be implemented with Supabase queries
  fetchMedicines: async () => {
    // TODO: Fetch from supabase
  },

  fetchTodayDoses: async () => {
    // TODO: Fetch today's doses with medicine join
  },

  fetchMissedDoses: async () => {
    // TODO: Fetch missed doses
  },

  markDoseTaken: async (_doseId, _photoBase64, _latitude, _longitude) => {
    // TODO: Update dose_log in supabase
  },
}));
