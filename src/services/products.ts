import { api } from "./api";
import type { ProductDto, CreateProductInput, UpdateProductInput } from "@/types/product";

export async function listProducts(params?: { search?: string; page?: number; pageSize?: number }) {
  const { data } = await api.get<ProductDto[]>("/api/Products", { params });
  return data;
}

export async function getProduct(id: string) {
  const { data } = await api.get<ProductDto>(`/api/Products/${id}`);
  return data;
}

export async function createProduct(input: CreateProductInput) {
  const { data } = await api.post<ProductDto>("/api/Products", input);
  return data;
}

export async function updateProduct(input: UpdateProductInput) {
  const { data } = await api.put<ProductDto>(`/api/Products/${input.id}`, input);
  return data;
}

export async function deleteProduct(id: string) {
  await api.delete(`/api/Products/${id}`);
}
