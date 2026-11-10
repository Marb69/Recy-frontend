export interface GuideMaterial {
  id: number;
  name: string;
  slug: string;
  category: string | null;
  description: string | null;
  image_url: string | null;
  recyclability: string | null;
  reuse_suggestions?: string[];
  disposal_guidance?: string[];
  safety_warnings?: string[];
  is_active: boolean;
  created_at: string | null;
  updated_at: string | null;
}

export interface MaterialGuideFilters {
  search?: string;
  category?: string;
  page?: number;
  per_page?: number;
}

export interface GuideMaterialResponse {
  data?: GuideMaterial;
  id?: number;
  name?: string;
  slug?: string;
  category?: string | null;
  description?: string | null;
  image_url?: string | null;
  recyclability?: string | null;
  is_active?: boolean;
  created_at?: string | null;
  updated_at?: string | null;
}
