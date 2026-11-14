import { Component, EventEmitter, Input, Output } from '@angular/core';
import { IdentificationReportFilterOptions, IdentificationReportStatus } from '../../models/identification-report.model';
import { REPORT_STATUS_OPTIONS } from '../../utils/report-status.util';

@Component({
  selector: 'app-report-filters',
  standalone: true,
  templateUrl: './report-filters.html',
})
export class ReportFilters {
  @Input() search = '';
  @Input() status: IdentificationReportStatus | '' = '';
  @Input() reportedDate = '';
  @Input() predictedMaterial = '';
  @Input() correctMaterialId: number | '' = '';
  @Input() filterOptions: IdentificationReportFilterOptions | null = null;
  @Input() activeFilterCount = 0;
  @Input() disabled = false;

  @Output() searchChange = new EventEmitter<string>();
  @Output() statusChange = new EventEmitter<IdentificationReportStatus | ''>();
  @Output() reportedDateChange = new EventEmitter<string>();
  @Output() predictedMaterialChange = new EventEmitter<string>();
  @Output() correctMaterialIdChange = new EventEmitter<number | ''>();
  @Output() clearFilters = new EventEmitter<void>();

  readonly statusOptions = REPORT_STATUS_OPTIONS;

  onSearchInput(event: Event): void {
    this.searchChange.emit((event.target as HTMLInputElement).value);
  }

  onStatusChange(event: Event): void {
    this.statusChange.emit(((event.target as HTMLSelectElement).value || '') as IdentificationReportStatus | '');
  }

  onReportedDateChange(event: Event): void {
    this.reportedDateChange.emit((event.target as HTMLInputElement).value);
  }

  onPredictedMaterialChange(event: Event): void {
    this.predictedMaterialChange.emit((event.target as HTMLSelectElement).value);
  }

  onCorrectMaterialChange(event: Event): void {
    const value = (event.target as HTMLSelectElement).value;
    this.correctMaterialIdChange.emit(value === '' ? '' : Number(value));
  }

  onClear(): void {
    if (this.disabled || this.activeFilterCount === 0) {
      return;
    }
    this.clearFilters.emit();
  }
}
