export interface AcceptedMaterial {
  id: number;
  name: string;
  slug: string;
  category: string | null;
  is_active: boolean;
  is_accepted: boolean;
  pivot_notes?: string | null;
}

export interface Junkshop {
  id: number;
  name: string;
  address: string;
  barangay: string | null;
  city: string;
  province: string;
  latitude: number | null;
  longitude: number | null;
  phone: string | null;
  operating_hours: string | null;
  notes: string | null;
  is_verified: boolean;
  is_active: boolean;
  accepted_materials?: AcceptedMaterial[];
  created_at: string;
  updated_at: string;
}

export interface JunkshopSummary {
  total: number;
  active: number;
  verified: number;
}

export interface JunkshopFilters {
  search?: string;
  is_verified?: boolean | null;
  is_active?: boolean | null;
  page?: number;
  per_page?: number;
}

export interface JunkshopFormData {
  name: string;
  address: string;
  barangay?: string | null;
  latitude?: number | null;
  longitude?: number | null;
  phone?: string | null;
  operating_hours?: string | null;
  notes?: string | null;
  is_verified?: boolean;
  is_active?: boolean;
  accepted_material_ids?: number[];
}
