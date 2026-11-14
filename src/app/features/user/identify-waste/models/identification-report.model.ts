export interface ReportMaterial {
  id: number;
  name: string;
}

export interface IdentificationReport {
  id: number;
  scan_id: number;
  user: { id: number; name: string; email: string };
  predicted_material: string;
  correct_material: ReportMaterial;
  confidence_score: number | null;
  comments: string | null;
  status: 'pending' | 'reviewed' | 'resolved' | 'rejected';
  created_at: string;
}
