import { CommonModule } from '@angular/common';
import {
  Component,
  EventEmitter,
  Input,
  OnChanges,
  OnDestroy,
  Output,
  SimpleChanges,
  inject,
  signal,
} from '@angular/core';
import { Subscription } from 'rxjs';
import { IdentificationReport, IdentificationReportStatus } from '../../models/identification-report.model';
import { IdentificationReportsService } from '../../services/identification-reports.service';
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
export class ReportDetailsModal implements OnChanges, OnDestroy {
  @Input() report: IdentificationReport | null = null;
  @Input() updating = false;

  @Output() close = new EventEmitter<void>();
  @Output() statusUpdate = new EventEmitter<{ status: IdentificationReportStatus; adminNotes: string }>();

  readonly statusOptions = REPORT_STATUS_OPTIONS;
  readonly reportStatusLabel = reportStatusLabel;
  readonly reportStatusBadgeClass = reportStatusBadgeClass;
  readonly isOfferedReportStatus = isOfferedReportStatus;
  private readonly reportsService = inject(IdentificationReportsService);
  private imageRequest?: Subscription;
  private readonly imageObjectUrl = signal<string | null>(null);
  private imageLoadSequence = 0;

  selectedStatus: IdentificationReportStatus | '' = '';
  adminNotes = '';
  readonly imageBroken = signal(false);
  readonly imageLoading = signal(false);

  ngOnChanges(changes: SimpleChanges): void {
    if (changes['report']) {
      this.selectedStatus = this.report?.status ?? '';
      this.adminNotes = this.report?.admin_notes ?? '';
      this.imageBroken.set(false);
      this.loadScanImage();
    }
  }

  ngOnDestroy(): void {
    this.cancelImageLoad();
  }

  get scanImageUrl(): string | null {
    return this.report?.scan?.image_url ?? null;
  }

  get scanImage(): string | null {
    return this.imageObjectUrl();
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

  onImageError(event: Event): void {
    if ((event.target as HTMLImageElement | null)?.src !== this.imageObjectUrl()) {
      return;
    }
    this.imageBroken.set(true);
    this.imageLoading.set(false);
    this.releaseImageUrl();
  }

  onImageLoad(event: Event): void {
    if ((event.target as HTMLImageElement | null)?.src !== this.imageObjectUrl()) {
      return;
    }
    this.imageLoading.set(false);
  }

  private loadScanImage(): void {
    this.cancelImageLoad();
    this.imageBroken.set(false);
    const imageUrl = this.scanImageUrl;
    if (!imageUrl) {
      this.imageBroken.set(true);
      return;
    }

    const sequence = this.imageLoadSequence;
    this.imageLoading.set(true);
    let receivedImage = false;
    this.imageRequest = this.reportsService.getScanImage(imageUrl).subscribe({
      next: (blob) => {
        if (sequence !== this.imageLoadSequence) {
          return;
        }
        if (!blob.size || !blob.type.startsWith('image/')) {
          this.imageBroken.set(true);
          this.imageLoading.set(false);
          return;
        }
        try {
          this.releaseImageUrl();
          this.imageObjectUrl.set(URL.createObjectURL(blob));
          receivedImage = true;
        } catch {
          this.imageBroken.set(true);
          this.imageLoading.set(false);
        }
      },
      error: () => {
        if (sequence === this.imageLoadSequence) {
          this.imageBroken.set(true);
          this.imageLoading.set(false);
        }
      },
      complete: () => {
        if (sequence === this.imageLoadSequence && !receivedImage) {
          this.imageBroken.set(true);
          this.imageLoading.set(false);
        }
      },
    });
  }

  private cancelImageLoad(): void {
    this.imageLoadSequence += 1;
    this.imageRequest?.unsubscribe();
    this.imageRequest = undefined;
    this.imageLoading.set(false);
    this.releaseImageUrl();
  }

  private releaseImageUrl(): void {
    const imageObjectUrl = this.imageObjectUrl();
    if (imageObjectUrl) {
      URL.revokeObjectURL(imageObjectUrl);
      this.imageObjectUrl.set(null);
    }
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
