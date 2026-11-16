export interface MaterialPrice {
  id: number;
  junkshop_id: number;
  material_id: number;
  junkshop?: {
    id: number;
    name: string;
    address: string;
  };
  material?: {
    id: number;
    name: string;
    slug: string;
    is_active?: boolean;
  };
  min_price: number;
  max_price: number;
  unit: 'kg' | 'piece';
  currency: string;
  source: string;
  observed_at: string;
  valid_until: string | null;
  is_verified: boolean;
  created_at: string;
  updated_at: string;
}

export interface MaterialPriceFormData {
  junkshop_id: number | null;
  material_id: number | null;
  min_price: number | null;
  max_price: number | null;
  unit: 'kg' | 'piece';
  observed_at: string;
  valid_until: string | null;
  is_verified: boolean;
}

export interface MaterialPriceFilters {
  search?: string;
  junkshop_id?: number;
  material_id?: number;
  is_verified?: boolean;
  page?: number;
  per_page?: number;
}

export interface Junkshop {
  id: number;
  name: string;
  address: string;
  city: string;
  is_active: boolean;
  is_verified: boolean;
}

export interface Material {
  id: number;
  name: string;
  slug: string;
  category: string | null;
  is_active: boolean;
}
