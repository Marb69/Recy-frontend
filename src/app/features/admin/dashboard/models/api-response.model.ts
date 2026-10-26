import { Junkshop } from "./junkshop.model";
export type { PaginatedResponse } from "../../../../shared/models/api-response.model";
import { PaginatedResponse as SharedPaginatedResponse } from "../../../../shared/models/api-response.model";

export interface JunkshopSummary {
  total: number;
  active: number;
  verified: number;
}

export interface JunkshopDashboardResponse extends SharedPaginatedResponse<Junkshop> {
  summary?: JunkshopSummary;
}
