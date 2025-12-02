import { create } from "zustand";
import type { Person } from "../types";
import { getPeople } from "../services/api/getPeople";
import { getPersonById } from "../services/api/getPersonById";

interface PeopleState {
  people: Person[];
  nextPage: string | null;
  person: Person | null;
  loading: boolean;

  loadPeople: () => Promise<void>;
  loadMorePeople: () => Promise<void>;
  loadPerson: (id: number) => Promise<void>
}

export const usePeopleStore = create<PeopleState>((set, get) => ({
  people: [],
  nextPage: null,
  person: null,
  loading: false,

  loadPeople: async () => {
    set({ loading: true });
    const data = await getPeople();
    set({
      people: data.results,
      nextPage: data.next,
      loading: false,
    });
  },

  loadMorePeople: async () => {
    const { nextPage, loading } = get();
    if (!nextPage || loading) return;

    set({ loading: true });
    const data = await getPeople(nextPage);

    set((state) => ({
      people: [...state.people, ...data.results],
      nextPage: data.next,
      loading: false,
    }));
  },

  loadPerson: async (id: number) => {
    const person = await getPersonById(id);
    set({ person });
  },
}));
