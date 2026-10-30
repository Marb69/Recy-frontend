
export interface AcceptedMaterial {
  id: number;
  name: string;
  slug: string;
  category: string | null;
  is_active: boolean;
  is_accepted: boolean;
  pivot_notes: string | null;
}

export interface Junkshop {
  id: number;
  name: string;
  address: string;
  barangay: string | null;
  city: string;
  province: string;
  latitude: number | string | null;
  longitude: number | string | null;
  phone: string | null;
  operating_hours: string | null;
  notes: string | null;
  is_verified: boolean;
  is_active: boolean;
  accepted_materials?: AcceptedMaterial[];
  created_at: string | null;
  updated_at: string | null;
}
    