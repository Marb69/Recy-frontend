import { PaginatedResponse } from '../../../../shared/models/api-response.model';

export type IdentificationReportStatus = 'pending' | 'under_review' | 'reviewed' | 'resolved' | 'rejected';

export interface IdentificationReportScan {
  id: number;
  image_path: string | null;
  image_url: string | null;
  confidence_score: number | null;
  identification_source: string | null;
  scanned_at: string;
}

export interface IdentificationReport {
  id: number;
  scan_id: number;
  user: { id: number; name: string; email: string };
  predicted_material: string;
  correct_material: { id: number; name: string };
  confidence_score: number | null;
  comments: string | null;
  admin_notes: string | null;
  status: IdentificationReportStatus;
  scan?: IdentificationReportScan;
  created_at: string;
  updated_at?: string;
}

export interface IdentificationReportSummary {
  total: number;
  pending: number;
  under_review: number;
  reviewed: number;
  rejected: number;
}

export interface IdentificationReportFilterOptions {
  predicted_materials: string[];
  correct_materials: { id: number; name: string }[];
}

export interface ReportListFilters {
  search?: string;
  status?: IdentificationReportStatus;
  reported_date?: string;
  predicted_material?: string;
  correct_material_id?: number;
  direction?: 'asc' | 'desc';
}

export interface IdentificationReportsResponse extends PaginatedResponse<IdentificationReport> {
  summary?: IdentificationReportSummary;
  filter_options?: IdentificationReportFilterOptions;
}
