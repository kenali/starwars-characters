import type { Starship } from "../../types";
import { api } from "./axios";

export async function getStarshipById(id: number): Promise<Starship> {
  const res = await api.get<Starship>(`/starships/${id}`);
  return res.data;
}
