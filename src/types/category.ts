export type CategoryDto = {
  id: string;
  name: string;
  description?: string | null;
};

export type CreateCategoryInput = {
  name: string;
  description?: string | null;
};

export type UpdateCategoryInput = {
  id: string;
  name: string;
  description?: string | null;
};
