import { CommonModule, DatePipe, PercentPipe } from '@angular/common';
import { Component, OnInit, inject, signal } from '@angular/core';
import { PaginationComponent } from '../../../../../shared/components/pagination/pagination.component';
import { LoadingState } from '../../../../../shared/components/data-table/data-table.component';
import { NotificationService } from '../../../../../shared/services/notification.service';
import { IdentificationReport, IdentificationReportStatus } from '../../models/identification-report.model';
import { IdentificationReportsService } from '../../services/identification-reports.service';

const REPORT_STATUSES: IdentificationReportStatus[] = ['pending', 'reviewed', 'resolved', 'rejected'];

@Component({
  selector: 'app-identification-reports',
  standalone: true,
  imports: [CommonModule, DatePipe, PercentPipe, PaginationComponent],
  templateUrl: './identification-reports.html',
  styleUrl: './identification-reports.css',
})
export class IdentificationReports implements OnInit {
  private readonly reportsService = inject(IdentificationReportsService);
  private readonly notifications = inject(NotificationService);

  readonly reports = signal<IdentificationReport[]>([]);
  readonly loadingState = signal<LoadingState>('idle');
  readonly errorMessage = signal<string | null>(null);
  readonly currentPage = signal(1);
  readonly pageSize = signal(20);
  readonly totalPages = signal(1);
  readonly totalReports = signal(0);
  readonly updatingReportId = signal<number | null>(null);
  readonly statuses = REPORT_STATUSES;

  ngOnInit(): void {
    this.loadReports();
  }

  loadReports(): void {
    this.loadingState.set('loading');
    this.errorMessage.set(null);
    this.reportsService.getReports(this.currentPage(), this.pageSize()).subscribe({
      next: (response) => {
        this.reports.set(response.data ?? []);
        this.currentPage.set(response.meta?.current_page ?? this.currentPage());
        this.totalPages.set(response.meta?.last_page ?? 1);
        this.totalReports.set(response.meta?.total ?? 0);
        this.pageSize.set(response.meta?.per_page ?? this.pageSize());
        this.loadingState.set('success');
      },
      error: (error: unknown) => {
        const message = (error as { error?: { message?: unknown } })?.error?.message;
        this.errorMessage.set(typeof message === 'string' ? message : 'Could not load identification reports. Please try again.');
        this.loadingState.set('error');
      },
    });
  }

  changeStatus(report: IdentificationReport, event: Event): void {
    const select = event.target as HTMLSelectElement;
    const status = select.value as IdentificationReportStatus;
    if (!REPORT_STATUSES.includes(status) || status === report.status || this.updatingReportId() !== null) return;

    this.updatingReportId.set(report.id);
    this.reportsService.updateStatus(report.id, status).subscribe({
      next: (response) => {
        this.reports.update((items) => items.map((item) => item.id === report.id ? response.data : item));
        this.notifications.success('Report status updated.');
        this.updatingReportId.set(null);
      },
      error: () => {
        select.value = report.status;
        this.notifications.error('Could not update the report status. Please try again.');
        this.updatingReportId.set(null);
      },
    });
  }

  statusClass(status: IdentificationReportStatus): string {
    const classes: Record<IdentificationReportStatus, string> = {
      pending: 'bg-[#FFF7E7] text-[#805600]',
      reviewed: 'bg-[#EAF2FF] text-[#2757A5]',
      resolved: 'bg-[#E8FFF4] text-[#006C49]',
      rejected: 'bg-[#FFF0F1] text-[#A93434]',
    };
    return classes[status];
  }

  statusLabel(status: IdentificationReportStatus): string {
    return status.charAt(0).toUpperCase() + status.slice(1);
  }
}
