export interface IdentifiedMaterial {
  id: number;
  name: string;
  slug: string;
  category: string | null;
  description: string | null;
  recyclability: string | null;
  is_active: boolean;
  created_at: string | null;
  updated_at: string | null;
}

export interface MaterialIdentification {
  name: string | null;
  category: string | null;
  description: string | null;
  confidence: number | null;
  is_uncertain: boolean;
}

export interface DisposalGuidance {
  waste_category?: string;
  preparation_steps?: string[];
  disposal_instructions?: string[];
  warnings?: string[];
}

export interface IdentificationResult {
  id: number;
  status: string;
  identification: MaterialIdentification;
  matched_material: IdentifiedMaterial | null;
  reuse_suggestions: string[];
  disposal_guidance: DisposalGuidance;
  created_at: string | null;
}

export interface IdentificationResponse {
  message?: string;
  data: IdentificationResult;
}

export interface IdentificationErrorResponse {
  message?: string;
  scan_id?: number;
  errors?: Record<string, string[]>;
}
