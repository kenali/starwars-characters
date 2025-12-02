import { create } from "zustand";
import type { Starship } from "../types";
import { getStarshipById } from "../services/api/getStarshipById";

interface StarshipsState {
  starships: Record<number, Starship>;
  loadStarshipsForPerson: (ids: number[]) => Promise<void>;
}

export const useStarshipsStore = create<StarshipsState>((set, get) => ({
  starships: {},

  loadStarshipsForPerson: async (ids) => {
    const stored = get().starships;

    for (const id of ids) {
      if (!stored[id]) {
        const data = await getStarshipById(id);
        set((state) => ({
          starships: { ...state.starships, [id]: data },
        }));
      }
    }
  },
}));
