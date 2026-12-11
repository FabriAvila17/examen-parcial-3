import { api } from '../../../conf/Api'
import type { CategoriesResponse } from "../types";

export async function getCategories(
  page: number = 1,
  limit: number = 10
): Promise<CategoriesResponse> {
  const { data } = await api.get<CategoriesResponse>("/categories", {
    params: { page, limit },
  });
  return data;
}