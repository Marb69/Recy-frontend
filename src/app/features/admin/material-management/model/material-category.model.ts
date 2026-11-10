export interface MaterialCategory {
  id: number;
  name: string;
  slug: string;
  description: string | null;
  ml_class: string | null;
  is_active: boolean;
  created_at?: string | null;
  updated_at?: string | null;
}

export interface MaterialCategoryFormData {
  name: string;
  slug?: string;
  description: string | null;
  ml_class: string | null;
  is_active: boolean;
}
