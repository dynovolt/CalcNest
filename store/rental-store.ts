"use client";

import { create } from "zustand";

type RentalDraft = {
  calculatorSlug?: string;
  unit: "hourly" | "daily" | "weekly";
  duration: number;
  setDraft: (draft: Partial<Omit<RentalDraft, "setDraft">>) => void;
};

export const useRentalStore = create<RentalDraft>((set) => ({
  unit: "daily",
  duration: 1,
  setDraft: (draft) => set(draft)
}));
