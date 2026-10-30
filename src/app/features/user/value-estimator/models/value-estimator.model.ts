/** Active material returned by the public GET /materials resource. */
export interface EstimatorMaterial {
  id: number;
  name: string;
  slug: string;
  category: string | null;
  description?: string | null;
  recyclability?: string | null;
  is_active?: boolean;
}

/**
 * Verified, unexpired buying-price entry returned inside `prices` by the
 * public nearby-junkshops resource. The backend `decimal:2` cast may
 * serialize min/max as numeric strings at runtime; coerce with `Number()`.
 */
export interface EstimatorShopPrice {
  id: number;
  junkshop_id: number;
  material_id: number;
  min_price: number | string | null;
  max_price: number | string | null;
  unit: string | null;
  currency: string;
  is_verified: boolean;
  observed_at: string | null;
  valid_until: string | null;
}

/** Public junkshop fields used by the estimator (nearby-junkshops resource). */
export interface EstimatorJunkshop {
  id: number;
  name: string;
  address: string;
  barangay: string | null;
  city: string;
  distance_km?: number | null;
  prices?: EstimatorShopPrice[];
  is_verified: boolean;
}

/** Exact POST /value-estimates body expected by the backend ValueEstimateRequest. */
export interface ValueEstimateRequest {
  junkshop_id: number;
  material_id: number;
  weight_kg: number;
}

/** Response returned when a verified, per-kilogram price record is eligible. */
export interface ValueEstimateSuccess {
  estimate_available: true;
  junkshop: { id: number; name: string; address: string | null };
  material: { id: number; name: string; category: string | null };
  weight_kg: number;
  price_per_kg: { min: number; max: number; currency: string };
  estimated_total_value: { min: number; max: number; indicative: number; currency: string };
  price_observed_at: string | null;
  price_valid_until: string | null;
  notice: string;
}

/**
 * Response returned (with HTTP 200) when no eligible price record exists.
 * `reason` is one of: missing_price, unverified_price, outdated_price,
 * unsupported_unit, incomplete_price, invalid_price_data.
 */
export interface ValueEstimateUnavailable {
  estimate_available: false;
  reason: string;
  message: string;
}

export type ValueEstimateData = ValueEstimateSuccess | ValueEstimateUnavailable;

export interface ValueEstimateResponse {
  data: ValueEstimateData;
}

/** Search location used for the nearby-junkshops lookup. */
export interface EstimatorLocation {
  latitude: number;
  longitude: number;
}
