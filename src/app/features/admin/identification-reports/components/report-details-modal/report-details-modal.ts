import { CommonModule } from '@angular/common';
import { Component, EventEmitter, Input, OnChanges, Output, SimpleChanges } from '@angular/core';
import { IdentificationReport, IdentificationReportStatus } from '../../models/identification-report.model';
import {
  REPORT_STATUS_OPTIONS,
  isOfferedReportStatus,
  reportStatusBadgeClass,
  reportStatusLabel,
} from '../../utils/report-status.util';

@Component({
  selector: 'app-report-details-modal',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './report-details-modal.html',
})
export class ReportDetailsModal implements OnChanges {
  @Input() report: IdentificationReport | null = null;
  @Input() updating = false;

  @Output() close = new EventEmitter<void>();
  @Output() statusUpdate = new EventEmitter<{ status: IdentificationReportStatus; adminNotes: string }>();

  readonly statusOptions = REPORT_STATUS_OPTIONS;
  readonly reportStatusLabel = reportStatusLabel;
  readonly reportStatusBadgeClass = reportStatusBadgeClass;
  readonly isOfferedReportStatus = isOfferedReportStatus;

  selectedStatus: IdentificationReportStatus | '' = '';
  adminNotes = '';
  imageBroken = false;

  ngOnChanges(changes: SimpleChanges): void {
    if (changes['report']) {
      this.selectedStatus = this.report?.status ?? '';
      this.adminNotes = this.report?.admin_notes ?? '';
      this.imageBroken = false;
    }
  }

  get scanImage(): string | null {
    return this.report?.scan?.image_url ?? null;
  }

  get identificationSource(): string | null {
    const source = this.report?.scan?.identification_source ?? null;
    return source && source.trim().length > 0 ? source : null;
  }

  get hasChanges(): boolean {
    if (!this.report) {
      return false;
    }
    return this.selectedStatus !== this.report.status || this.adminNotes.trim() !== (this.report.admin_notes ?? '');
  }

  get canSave(): boolean {
    return !!this.report && this.selectedStatus !== '' && this.hasChanges && !this.updating;
  }

  onStatusSelect(event: Event): void {
    this.selectedStatus = ((event.target as HTMLSelectElement).value || '') as IdentificationReportStatus | '';
  }

  onNotesInput(event: Event): void {
    this.adminNotes = (event.target as HTMLTextAreaElement).value;
  }

  onImageError(): void {
    this.imageBroken = true;
  }

  save(): void {
    if (!this.canSave || !this.report || this.selectedStatus === '') {
      return;
    }
    this.statusUpdate.emit({ status: this.selectedStatus, adminNotes: this.adminNotes.trim() });
  }

  onBackdropClick(event: MouseEvent): void {
    if (event.target !== event.currentTarget || this.updating) {
      return;
    }
    this.close.emit();
  }
}
