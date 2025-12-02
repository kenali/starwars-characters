import type { Person } from "../../types";
import { api } from "./axios";

export async function getPersonById(id: number): Promise<Person> {
  const res = await api.get<Person>(`/people/${id}`);
  return res.data;
}
