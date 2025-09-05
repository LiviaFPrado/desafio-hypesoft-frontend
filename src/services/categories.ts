import { api } from "./api";
import type { CategoryDto, CreateCategoryInput, UpdateCategoryInput } from "@/types/category";

export async function listCategories() {
  const { data } = await api.get<CategoryDto[]>("/api/Categories");
  return data;
}

export async function getCategory(id: string) {
  const { data } = await api.get<CategoryDto>(`/api/Categories/${id}`);
  return data;
}

export async function createCategory(input: CreateCategoryInput) {
  const { data } = await api.post<CategoryDto>("/api/Categories", input);
  return data;
}

export async function updateCategory(input: UpdateCategoryInput) {
  const { data } = await api.put<CategoryDto>(`/api/Categories/${input.id}`, input);
  return data;
}

export async function deleteCategory(id: string) {
  await api.delete(`/api/Categories/${id}`);
}
