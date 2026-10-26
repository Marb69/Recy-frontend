export interface JunkshopMaterial {
  id: number;
  name: string;
  slug: string;
  category: string | null;
}

/** Public fields returned by the existing nearby-junkshops API resource. */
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
  distance_km?: number | null;
  accepted_materials?: JunkshopMaterial[];
  is_verified: boolean;
}

export interface JunkshopSearchLocation {
  latitude: number;
  longitude: number;
}
