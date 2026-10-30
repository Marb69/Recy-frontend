import { Junkshop, JunkshopSearchLocation } from '../../find-junkshop/models/junkshop.model';

export interface NearbyJunkshopPrice {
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

export interface IdentifyJunkshop extends Junkshop {
  prices?: NearbyJunkshopPrice[];
}

export type { JunkshopSearchLocation };
