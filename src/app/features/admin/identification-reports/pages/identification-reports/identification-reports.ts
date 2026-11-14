import { CommonModule, DatePipe, PercentPipe } from '@angular/common';
import { Component, DestroyRef, OnInit, computed, inject, signal } from '@angular/core';
import { ActivatedRoute } from '@angular/router';
import { Subject } from 'rxjs';
import { debounceTime, distinctUntilChanged, take } from 'rxjs/operators';
import { LoadingState } from '../../../../../shared/components/data-table/data-table.component';
import { PaginationComponent } from '../../../../../shared/components/pagination/pagination.component';
import { NotificationService } from '../../../../../shared/services/notification.service';
import { ReportDetailsModal } from '../../components/report-details-modal/report-details-modal';
import { ReportFilters } from '../../components/report-filters/report-filters';
import { ReportSummaryCards } from '../../components/report-summary-cards/report-summary-cards';
import {
  IdentificationReport,
  IdentificationReportFilterOptions,
  IdentificationReportStatus,
  IdentificationReportSummary,
  ReportListFilters,
} from '../../models/identification-report.model';
import { IdentificationReportsService } from '../../services/identification-reports.service';
import { reportStatusBadgeClass, reportStatusLabel } from '../../utils/report-status.util';

@Component({
  selector: 'app-identification-reports',
  standalone: true,
  imports: [
    CommonModule,
    DatePipe,
    PercentPipe,
    PaginationComponent,
    ReportSummaryCards,
    ReportFilters,
    ReportDetailsModal,
  ],
  templateUrl: './identification-reports.html',
  styleUrl: './identification-reports.css',
})
export class IdentificationReports implements OnInit {
  private readonly reportsService = inject(IdentificationReportsService);
  private readonly notifications = inject(NotificationService);
  private readonly destroyRef = inject(DestroyRef);
  private readonly route = inject(ActivatedRoute);

  readonly reports = signal<IdentificationReport[]>([]);
  readonly loadingState = signal<LoadingState>('idle');
  readonly errorMessage = signal<string | null>(null);
  readonly summary = signal<IdentificationReportSummary | null>(null);
  readonly filterOptions = signal<IdentificationReportFilterOptions | null>(null);
  readonly currentPage = signal(1);
  readonly pageSize = signal(20);
  readonly totalPages = signal(1);
  readonly totalReports = signal(0);

  readonly searchDraft = signal('');
  readonly appliedSearch = signal('');
  readonly statusFilter = signal<IdentificationReportStatus | ''>('');
  readonly reportedDateFilter = signal('');
  readonly predictedMaterialFilter = signal('');
  readonly correctMaterialFilter = signal<number | ''>('');
  readonly sortDirection = signal<'asc' | 'desc'>('desc');

  readonly selectedReport = signal<IdentificationReport | null>(null);
  readonly updatingReportId = signal<number | null>(null);

  readonly reportStatusLabel = reportStatusLabel;
  readonly reportStatusBadgeClass = reportStatusBadgeClass;

  readonly activeFilterCount = computed(() => {
    let count = 0;
    if (this.searchDraft().trim()) count += 1;
    if (this.statusFilter()) count += 1;
    if (this.reportedDateFilter()) count += 1;
    if (this.predictedMaterialFilter()) count += 1;
    if (this.correctMaterialFilter() !== '') count += 1;
    return count;
  });

  private readonly searchInput = new Subject<string>();
  private requestSequence = 0;

  constructor() {
    const searchSubscription = this.searchInput
      .pipe(debounceTime(300), distinctUntilChanged())
      .subscribe((value) => {
        const nextSearch = value.trim();
        if (nextSearch === this.appliedSearch()) {
          return;
        }
        this.appliedSearch.set(nextSearch);
        this.currentPage.set(1);
        this.loadReports();
      });

    this.destroyRef.onDestroy(() => searchSubscription.unsubscribe());
  }

  ngOnInit(): void {
    this.route.queryParams.pipe(take(1)).subscribe((params) => {
      const reportId = params['reportId'];
      if (reportId) {
        this.searchDraft.set(reportId);
        this.appliedSearch.set(reportId);
      }
      this.loadReports();
    });
  }

  loadReports(): void {
    const requestId = ++this.requestSequence;
    this.loadingState.set('loading');
    this.errorMessage.set(null);

    this.reportsService.getReports(this.currentPage(), this.pageSize(), this.currentFilters()).subscribe({
      next: (response) => {
        if (requestId !== this.requestSequence) return;
        this.reports.set(response.data ?? []);
        this.currentPage.set(response.meta?.current_page ?? this.currentPage());
        this.totalPages.set(response.meta?.last_page ?? 1);
        this.totalReports.set(response.meta?.total ?? 0);
        this.pageSize.set(response.meta?.per_page ?? this.pageSize());
        if (response.summary) this.summary.set(response.summary);
        if (response.filter_options) this.filterOptions.set(response.filter_options);
        this.loadingState.set('success');
      },
      error: (error: unknown) => {
        if (requestId !== this.requestSequence) return;
        const message = (error as { error?: { message?: unknown } })?.error?.message;
        this.errorMessage.set(
          typeof message === 'string' ? message : 'Could not load identification reports. Please try again.',
        );
        this.loadingState.set('error');
      },
    });
  }

  onSearchInput(value: string): void {
    this.searchDraft.set(value);
    this.searchInput.next(value);
  }

  onStatusFilterChange(status: IdentificationReportStatus | ''): void {
    if (status === this.statusFilter()) return;
    this.statusFilter.set(status);
    this.reloadFromFilterChange();
  }

  onReportedDateFilterChange(value: string): void {
    if (value === this.reportedDateFilter()) return;
    this.reportedDateFilter.set(value);
    this.reloadFromFilterChange();
  }

  onPredictedMaterialFilterChange(value: string): void {
    if (value === this.predictedMaterialFilter()) return;
    this.predictedMaterialFilter.set(value);
    this.reloadFromFilterChange();
  }

  onCorrectMaterialFilterChange(value: number | ''): void {
    if (value === this.correctMaterialFilter()) return;
    this.correctMaterialFilter.set(value);
    this.reloadFromFilterChange();
  }

  clearFilters(): void {
    if (this.activeFilterCount() === 0) return;

    this.searchDraft.set('');
    this.appliedSearch.set('');
    this.searchInput.next('');
    this.statusFilter.set('');
    this.reportedDateFilter.set('');
    this.predictedMaterialFilter.set('');
    this.correctMaterialFilter.set('');
    this.currentPage.set(1);
    this.loadReports();
  }

  onPageChange(page: number): void {
    if (page === this.currentPage()) return;
    this.currentPage.set(page);
    this.loadReports();
  }

  onPageSizeChange(size: number): void {
    if (size === this.pageSize()) return;
    this.pageSize.set(size);
    this.currentPage.set(1);
    this.loadReports();
  }

  toggleSortDirection(): void {
    this.sortDirection.update((direction) => (direction === 'desc' ? 'asc' : 'desc'));
    this.loadReports();
  }

  openDetails(report: IdentificationReport): void {
    if (this.updatingReportId() !== null) return;
    this.selectedReport.set(report);
  }

  closeDetails(): void {
    if (this.updatingReportId() !== null) return;
    this.selectedReport.set(null);
  }

  onStatusUpdateRequest(request: { status: IdentificationReportStatus; adminNotes: string }): void {
    const report = this.selectedReport();
    if (!report || this.updatingReportId() !== null) return;

    this.updatingReportId.set(report.id);
    this.reportsService.updateStatus(report.id, request.status, request.adminNotes).subscribe({
      next: (response) => {
        // Reflect the confirmed server response immediately; refresh afterward for
        // server-calculated summary counts and the canonical paginated list.
        this.reports.update((rows) => rows.map((row) => row.id === response.data.id ? response.data : row));
        this.updatingReportId.set(null);
        this.selectedReport.set(null);
        this.notifications.success('Report review saved successfully.');
        this.loadReports();
      },
      error: (error: unknown) => {
        this.updatingReportId.set(null);
        const message = (error as { error?: { message?: unknown } })?.error?.message;
        this.notifications.error(
          typeof message === 'string' ? message : 'Could not update the report status. Please try again.',
        );
      },
    });
  }

  private reloadFromFilterChange(): void {
    this.currentPage.set(1);
    this.loadReports();
  }

  private currentFilters(): ReportListFilters {
    const filters: ReportListFilters = { direction: this.sortDirection() };

    const search = this.appliedSearch();
    const status = this.statusFilter();
    const reportedDate = this.reportedDateFilter();
    const predictedMaterial = this.predictedMaterialFilter();
    const correctMaterialId = this.correctMaterialFilter();

    if (search) filters.search = search;
    if (status) filters.status = status;
    if (reportedDate) filters.reported_date = reportedDate;
    if (predictedMaterial) filters.predicted_material = predictedMaterial;
    if (correctMaterialId !== '') filters.correct_material_id = Number(correctMaterialId);

    return filters;
  }
}
