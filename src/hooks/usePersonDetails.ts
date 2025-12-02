import { useEffect } from "react";

import { usePeopleStore } from "../store/peopleStore";
import { useFilmsStore } from "../store/filmsStore";
import { useStarshipsStore } from "../store/starshipsStore";

export const usePersonDetails = (id: number) => {
  const person = usePeopleStore((s) => s.person);
  const loadPerson = usePeopleStore((s) => s.loadPerson);

  const loadFilms = useFilmsStore((s) => s.loadFilmsForPerson);
  const loadStarships = useStarshipsStore((s) => s.loadStarshipsForPerson);

  useEffect(() => {
    loadPerson(id);
  }, [id]);

  useEffect(() => {
    if (person) {
      if (person.films.length > 0) {
        loadFilms(person.films);
      }

      if (person.starships.length > 0) {
        loadStarships(person.starships);
      }
    }
  }, [person]);

  return { person };
};
