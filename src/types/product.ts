export type ProductDto = {
  id: string;
  name: string;
  price: number;
  stock: number;
  categoryId: string;
  categoryName?: string;
};

export type CreateProductInput = {
  name: string;
  price: number;
  stock: number;
  categoryId: string;
};

export type UpdateProductInput = CreateProductInput & { id: string };
