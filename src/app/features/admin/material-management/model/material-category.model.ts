export interface MaterialCategory {
  id: number;
  name: string;
  slug: string;
  description: string | null;
  ml_class: string | null;
  is_active: boolean;
}

export interface MaterialCategoryFormData {
  name: string;
  slug?: string;
  description: string | null;
  ml_class: string | null;
  is_active: boolean;
}
