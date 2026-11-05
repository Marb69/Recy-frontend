export interface Material {
  id: number;
  name: string;
  slug: string;
  category: string | null;
  category_id: number | null;
  description: string | null;
  image_path?: string | null;
  image_url?: string | null;
  recyclability: string | null;
  reuse_suggestions: string[];
  disposal_guidance: string[];
  safety_warnings: string[];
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
  category_id: number | null;
  description: string | null;
  image_path?: string | null;
  image_url?: string | null;
  recyclability: string | null;
  reuse_suggestions: string[];
  disposal_guidance: string[];
  safety_warnings: string[];
  is_active: boolean;
  image?: File | null;
}

/** The three repeatable guidance lists shared by the add and edit forms. */
export type GuidanceField = 'reuse_suggestions' | 'disposal_guidance' | 'safety_warnings';

export const GUIDANCE_FIELDS: GuidanceField[] = [
  'reuse_suggestions',
  'disposal_guidance',
  'safety_warnings',
];
