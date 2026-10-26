
export interface MaterialPrice {
  id: number;

  junkshop?: {
    id: number;
    name: string;
    address: string;
  } | null;

  material?: {
    id: number;
    name: string;
    slug: string;
  } | null;

  junkshop_id: number;
  material_id: number;
  min_price: number | null;
  max_price: number | null;
  unit: string;
  currency: string;
  source: string | null;
  observed_at: string | null;
  valid_until: string | null;
  is_verified: boolean;
  created_at: string | null;
  updated_at: string | null;
}
