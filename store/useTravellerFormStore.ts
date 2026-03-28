import { create } from "zustand";
import { persist } from "zustand/middleware";
import { TravellerFormData } from "../types/booking";

export type StepId = 1 | 2 | 3;

interface TravellerFormState {
  currentStep: StepId;
  completedSteps: StepId[];
  travellerFormValues: Partial<TravellerFormData>;

  goToStep: (step: StepId) => void;
  completeStep: (step: StepId) => void;
  isStepAccessible: (step: StepId) => boolean;
  setTravellerFormValues: (values: Partial<TravellerFormData>) => void;
}

export const useTravellerFormStore = create<TravellerFormState>()(
  persist(
    (set, get) => ({
      currentStep: 1,
      completedSteps: [],
      travellerFormValues: {},

      goToStep: (step) => {
        if (get().isStepAccessible(step)) {
          set({ currentStep: step });
        }
      },

      completeStep: (step) => {
        set((state) => ({
          completedSteps: state.completedSteps.includes(step)
            ? state.completedSteps
            : [...state.completedSteps, step],
          currentStep: (step + 1) as StepId,
        }));
      },

      isStepAccessible: (step) => {
        if (step === 1) return true;
        return get().completedSteps.includes((step - 1) as StepId);
      },

      setTravellerFormValues: (values) => {
        set((state) => ({
          travellerFormValues: { ...state.travellerFormValues, ...values },
        }));
      },
    }),
    {
      name: "travellocal-booking",
    },
  ),
);
