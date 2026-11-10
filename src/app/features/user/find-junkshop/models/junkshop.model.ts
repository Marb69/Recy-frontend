export interface JunkshopMaterial {
  id: number;
  name: string;
  slug: string;
  category: string | null;
  is_active?: boolean;
}

/**
 * Buying-price entry returned inside `prices` by the nearby-junkshops resource.
 *
 * This mirrors the `NearbyJunkshopPrice` shape used by the identify-waste feature
 * (which extends this `Junkshop` model) so the two stay assignable to one another.
 * The backend `decimal:2` cast may serialize min/max as numeric strings at runtime;
 * coerce with `Number()` before doing any math.
 */
export interface MaterialPrice {
  id: number;
  material_id: number;
  min_price: number | null;
  max_price: number | null;
  unit: string;
  currency: string;
  is_verified: boolean;
  observed_at: string | null;
  valid_until: string | null;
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
  is_verified?: boolean;
  accepted_materials?: JunkshopMaterial[];
  prices?: MaterialPrice[];
}

export interface JunkshopSearchLocation {
  latitude: number;
  longitude: number;
}

/** Top-level payload returned by GET /api/v1/junkshops/nearby. */
export interface NearbyJunkshopsResponse {
  success: boolean;
  nearest_junkshop: Junkshop | null;
  total: number;
  data: Junkshop[];
}
