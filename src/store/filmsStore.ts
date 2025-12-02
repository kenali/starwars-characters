import { create } from "zustand";
import type { Film } from "../types";
import { getFilmById } from "../services/api/getFilmById";

interface FilmsState {
  films: Record<number, Film>;
  loadFilmsForPerson: (ids: number[]) => Promise<void>;
}

export const useFilmsStore = create<FilmsState>((set, get) => ({
  films: {},
  loadFilmsForPerson: async (ids) => {
    const stored = get().films;

    for (const id of ids) {
      if (!stored[id]) {
        const data = await getFilmById(id);
        set((state) => ({
          films: { ...state.films, [id]: data },
        }));
      }
    }
  },
}));
