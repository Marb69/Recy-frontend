import { IdentificationReportStatus } from '../models/identification-report.model';

/**
 * The four statuses offered by the admin review workflow.
 * Legacy `resolved` rows still render, but admins are not offered it.
 */
export const REPORT_STATUS_OPTIONS: ReadonlyArray<{ value: IdentificationReportStatus; label: string }> = [
  { value: 'pending', label: 'Pending' },
  { value: 'under_review', label: 'Under Review' },
  { value: 'reviewed', label: 'Reviewed' },
  { value: 'rejected', label: 'Rejected' },
];

export const REPORT_STATUS_LABELS: Record<IdentificationReportStatus, string> = {
  pending: 'Pending',
  under_review: 'Under Review',
  reviewed: 'Reviewed',
  resolved: 'Resolved',
  rejected: 'Rejected',
};

export const REPORT_STATUS_BADGE_CLASSES: Record<IdentificationReportStatus, string> = {
  pending: 'bg-[#FFF7E7] text-[#805600]',
  under_review: 'bg-[#EAF1FF] text-[#2757A5]',
  reviewed: 'bg-[#E8FFF4] text-[#006C49]',
  resolved: 'bg-[#E8FFF4] text-[#006C49]',
  rejected: 'bg-[#FFF0F1] text-[#A93434]',
};

export function reportStatusLabel(status: IdentificationReportStatus): string {
  return REPORT_STATUS_LABELS[status] ?? status;
}

export function reportStatusBadgeClass(status: IdentificationReportStatus): string {
  return REPORT_STATUS_BADGE_CLASSES[status] ?? 'bg-[#f0f2f4] text-[#485756]';
}

export function isOfferedReportStatus(status: IdentificationReportStatus): boolean {
  return REPORT_STATUS_OPTIONS.some((option) => option.value === status);
}
