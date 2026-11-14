export type IdentificationReportStatus = 'pending' | 'reviewed' | 'resolved' | 'rejected';

export interface IdentificationReport {
  id: number;
  scan_id: number;
  user: { id: number; name: string; email: string };
  predicted_material: string;
  correct_material: { id: number; name: string };
  confidence_score: number | null;
  comments: string | null;
  status: IdentificationReportStatus;
  created_at: string;
}
