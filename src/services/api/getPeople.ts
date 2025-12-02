import type { PeoplePageResponse } from "../../types";
import { api } from "./axios";

export async function getPeople(url?: string): Promise<PeoplePageResponse> {
  const currentPageUrl = url ?? "/people";
  const res = await api.get<PeoplePageResponse>(currentPageUrl);
  return res.data;
}
