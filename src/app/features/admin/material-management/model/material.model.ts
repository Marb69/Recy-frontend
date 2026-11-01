export interface Material {
  id: number;
  name: string;
  slug: string;
  category: string | null;
  description: string | null;
  image_path?: string | null;
  image_url?: string | null;
  recyclability: string | null;
  is_active: boolean;
  created_at: string | null;
  updated_at: string | null;
}

export interface MaterialFilters {
  search?: string;
  category?: string;
  is_active?: boolean;
  page?: number;
  per_page?: number;
}

export interface MaterialFormData {
  name: string;
  category: string | null;
  description: string | null;
  image_path?: string | null;
  image_url?: string | null;
  recyclability: string | null;
  is_active: boolean;
  image?: File | null;
}
