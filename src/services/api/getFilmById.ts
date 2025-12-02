import type { Film } from "../../types";
import { api } from "./axios";

export async function getFilmById(id: number): Promise<Film> {
  const res = await api.get<Film>(`/films/${id}`);
  return res.data;
}
