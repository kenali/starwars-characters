import { useEffect } from "react";
import { usePeopleStore } from "../store/peopleStore";

export const usePeople = () => {
  const people = usePeopleStore((s) => s.people);
  const loading = usePeopleStore((s) => s.loading);
  const loadPeople = usePeopleStore((s) => s.loadPeople);
  const loadMore = usePeopleStore((s) => s.loadMorePeople);

  useEffect(() => {
    loadPeople();
  }, [loadPeople]);

  return { people, loading, loadMore };
};
