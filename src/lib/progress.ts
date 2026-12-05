import { create } from "zustand";
import { persist } from "zustand/middleware";

type ProgressState = {
  slow: boolean;
  studied: Record<string, boolean>;
  best: Record<string, { correct: number; total: number }>;
  setSlow: (slow: boolean) => void;
  markStudied: (id: string) => void;
  saveScore: (id: string, correct: number, total: number) => void;
};

export const useProgress = create<ProgressState>()(
  persist(
    (set, get) => ({
      slow: false,
      studied: {},
      best: {},
      setSlow: (slow) => set({ slow }),
      markStudied: (id) =>
        set({ studied: { ...get().studied, [id]: true } }),
      saveScore: (id, correct, total) => {
        const prev = get().best[id];
        const ratio = total === 0 ? 0 : correct / total;
        const prevRatio = prev && prev.total ? prev.correct / prev.total : -1;
        if (!prev || ratio >= prevRatio) {
          set({ best: { ...get().best, [id]: { correct, total } } });
        }
        if (ratio >= 0.8) {
          set({ studied: { ...get().studied, [id]: true } });
        }
      },
    }),
    { name: "quaderno-italiano", skipHydration: true },
  ),
);
