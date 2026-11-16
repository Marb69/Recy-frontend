import { ComponentFixture, TestBed } from '@angular/core/testing';
import { By } from '@angular/platform-browser';
import { Observable, Subject, of, throwError } from 'rxjs';
import { vi } from 'vitest';

import { IdentificationReports } from './identification-reports';
import { ReportDetailsModal } from '../../components/report-details-modal/report-details-modal';
import {
  IdentificationReport,
  IdentificationReportStatus,
  IdentificationReportsResponse,
  ReportListFilters,
} from '../../models/identification-report.model';
import { IdentificationReportsService } from '../../services/identification-reports.service';
import { NotificationService } from '../../../../../shared/services/notification.service';

const buildReport = (overrides: Partial<IdentificationReport> = {}): IdentificationReport => ({
  id: 5,
  scan_id: 77,
  user: { id: 2, name: 'Ada Lovelace', email: 'ada@example.com' },
  predicted_material: 'Plastic',
  correct_material: { id: 9, name: 'PET Bottle' },
  confidence_score: 0.9123,
  comments: 'The item is a PET bottle.',
  admin_notes: null,
  status: 'pending',
  scan: { id: 77, image_path: null, image_url: null, confidence_score: 0.91, identification_source: 'mobilenet', scanned_at: '2026-11-10T08:00:00Z' },
  created_at: '2026-11-12T08:00:00Z',
  updated_at: '2026-11-12T08:00:00Z',
  ...overrides,
});

const buildResponse = (reports: IdentificationReport[]): IdentificationReportsResponse => ({
  data: reports,
  meta: { current_page: 1, last_page: 1, per_page: 20, total: reports.length },
  summary: { total: 4, pending: 2, under_review: 1, reviewed: 1, rejected: 0 },
  filter_options: {
    predicted_materials: ['Metal', 'Plastic'],
    correct_materials: [{ id: 9, name: 'PET Bottle' }],
  },
});

type GetReportsMock = ReturnType<
  typeof vi.fn<(page: number, perPage: number, filters?: ReportListFilters) => Observable<IdentificationReportsResponse>>
>;
type UpdateStatusMock = ReturnType<
  typeof vi.fn<
    (id: number, status: IdentificationReportStatus, adminNotes?: string | null) => Observable<{ message: string; data: IdentificationReport }>
  >
>;

describe('IdentificationReports', () => {
  let component: IdentificationReports;
  let fixture: ComponentFixture<IdentificationReports>;
  let report: IdentificationReport;
  let serverReport: IdentificationReport;
  let getReports: GetReportsMock;
  let updateStatus: UpdateStatusMock;
  let successMock: ReturnType<typeof vi.fn>;
  let errorMock: ReturnType<typeof vi.fn>;

  const pageText = (): string => (fixture.nativeElement as HTMLElement).textContent ?? '';

  const modalText = (): string =>
    (fixture.nativeElement as HTMLElement).querySelector('app-report-details-modal')?.textContent ?? '';

  const findButton = (label: string, root: ParentNode = fixture.nativeElement as HTMLElement): HTMLButtonElement | undefined =>
    Array.from(root.querySelectorAll('button')).find((button) => button.textContent?.includes(label));

  beforeEach(async () => {
    report = buildReport();
    serverReport = report;
    getReports = vi.fn<(page: number, perPage: number, filters?: ReportListFilters) => Observable<IdentificationReportsResponse>>(
      () => of(buildResponse([serverReport])),
    );
    updateStatus = vi.fn<
      (id: number, status: IdentificationReportStatus, adminNotes?: string | null) => Observable<{ message: string; data: IdentificationReport }>
    >((id, status, adminNotes) => {
      serverReport = buildReport({ id, status, admin_notes: adminNotes ?? null });
      return of({ message: 'Report status updated.', data: serverReport });
    });
    successMock = vi.fn();
    errorMock = vi.fn();

    await TestBed.configureTestingModule({
      imports: [IdentificationReports],
      providers: [
        { provide: IdentificationReportsService, useValue: { getReports, updateStatus } },
        {
          provide: NotificationService,
          useValue: { success: successMock, error: errorMock, info: vi.fn(), warning: vi.fn() },
        },
      ],
    }).compileComponents();

    fixture = TestBed.createComponent(IdentificationReports);
    component = fixture.componentInstance;
    fixture.detectChanges();
    await fixture.whenStable();
  });

  it('should create and load reports from the API', () => {
    expect(component).toBeTruthy();
    expect(getReports).toHaveBeenCalledTimes(1);
    expect(getReports).toHaveBeenCalledWith(1, 20, { direction: 'desc' });
    expect(component.reports()).toHaveLength(1);
    expect(component.loadingState()).toBe('success');
  });

  it('renders summary card counts returned by the backend', () => {
    fixture.detectChanges();

    expect(component.summary()).toEqual({ total: 4, pending: 2, under_review: 1, reviewed: 1, rejected: 0 });
    const statValues = Array.from((fixture.nativeElement as HTMLElement).querySelectorAll('[aria-live="polite"]')).map(
      (element) => element.textContent?.trim(),
    );
    expect(statValues).toEqual(['4', '2', '1', '0']);
    expect(pageText()).toContain('TOTAL REPORTS');
    expect(pageText()).toContain('REJECTED REPORTS');
  });

  it('renders table rows with distinct status badges and a View Details action', () => {
    fixture.detectChanges();

    const text = pageText();
    expect(text).toContain('Report #5');
    expect(text).toContain('Scan #77');
    expect(text).toContain('Ada Lovelace');
    expect(text).toContain('PET Bottle');
    expect(text).toContain('Pending');
    expect(findButton('View Details')).toBeTruthy();
  });

  it('debounces search input and skips requests for unchanged search values', () => {
    vi.useFakeTimers();
    try {
      component.onSearchInput('pl');
      component.onSearchInput('plas');
      component.onSearchInput('plastic');
      expect(getReports).toHaveBeenCalledTimes(1);

      vi.advanceTimersByTime(310);
      expect(getReports).toHaveBeenCalledTimes(2);
      expect(getReports.mock.calls[1][0]).toBe(1);
      expect(getReports.mock.calls[1][2]).toMatchObject({ search: 'plastic', direction: 'desc' });

      component.onSearchInput('plastic');
      vi.advanceTimersByTime(310);
      expect(getReports).toHaveBeenCalledTimes(2);
    } finally {
      vi.useRealTimers();
    }
  });

  it('combines status and date filters in a single request and resets to page one', () => {
    component.onStatusFilterChange('rejected');
    component.onReportedDateFilterChange('2026-11-14');

    expect(getReports).toHaveBeenCalledTimes(3);
    expect(getReports.mock.calls[2][0]).toBe(1);
    expect(getReports.mock.calls[2][2]).toMatchObject({
      status: 'rejected',
      reported_date: '2026-11-14',
      direction: 'desc',
    });
  });

  it('does not issue a request when a filter value did not actually change', () => {
    component.onStatusFilterChange('');
    component.onReportedDateFilterChange('');
    component.onPredictedMaterialFilterChange('');
    component.onCorrectMaterialFilterChange('');

    expect(getReports).toHaveBeenCalledTimes(1);
  });

  it('clears all filters with one request and skips when nothing is active', () => {
    vi.useFakeTimers();
    try {
      component.onStatusFilterChange('rejected');
      component.onSearchInput('plastic');
      expect(component.activeFilterCount()).toBe(2);

      component.clearFilters();
      expect(component.activeFilterCount()).toBe(0);
      expect(getReports).toHaveBeenCalledTimes(3);
      expect(getReports.mock.calls[2][2]).toMatchObject({ direction: 'desc' });
      expect(getReports.mock.calls[2][2]?.search).toBeUndefined();
      expect(getReports.mock.calls[2][2]?.status).toBeUndefined();

      vi.advanceTimersByTime(400);
      expect(getReports).toHaveBeenCalledTimes(3);

      component.clearFilters();
      expect(getReports).toHaveBeenCalledTimes(3);
    } finally {
      vi.useRealTimers();
    }
  });

  it('opens a responsive details modal with every report section', () => {
    fixture.detectChanges();

    findButton('View Details')?.click();
    fixture.detectChanges();

    expect(component.selectedReport()?.id).toBe(report.id);
    const text = modalText();
    expect(text).toContain('REPORT INFORMATION');
    expect(text).toContain('#5');
    expect(text).toContain('#77');
    expect(text).toContain('USER INFORMATION');
    expect(text).toContain('ada@example.com');
    expect(text).toContain('IDENTIFICATION INFORMATION');
    expect(text).toContain('Original scan image unavailable');
    expect(text).toContain('Plastic');
    expect(text).toContain('PET Bottle');
    expect(text).toContain('91%');
    expect(text).toContain('mobilenet');
    expect(text).toContain('USER FEEDBACK');
    expect(text).toContain('The item is a PET bottle.');
    expect(text).toContain('ADMIN REVIEW');
    expect(text).toContain('Admin review notes');
  });

  it('saves the review, closes after success, and refreshes the table and summary', () => {
    fixture.detectChanges();
    component.openDetails(report);
    fixture.detectChanges();

    const select = fixture.debugElement.query(By.css('#report-status-select')).nativeElement as HTMLSelectElement;
    expect(select.value).toBe('pending');
    select.value = 'reviewed';
    select.dispatchEvent(new Event('change'));

    const notes = fixture.debugElement.query(By.css('#report-admin-notes')).nativeElement as HTMLTextAreaElement;
    notes.value = 'Checked against the scan history.';
    notes.dispatchEvent(new Event('input'));
    fixture.detectChanges();

    const modal = fixture.debugElement.query(By.directive(ReportDetailsModal)).componentInstance as ReportDetailsModal;
    expect(modal.selectedStatus).toBe('reviewed');
    expect(modal.hasChanges).toBe(true);

    const saveButton = findButton('Save review', fixture.nativeElement as HTMLElement);
    expect(saveButton).toBeTruthy();
    expect(saveButton?.disabled).toBe(false);

    saveButton?.click();
    fixture.detectChanges();

    expect(updateStatus).toHaveBeenCalledWith(report.id, 'reviewed', 'Checked against the scan history.');
    expect(successMock).toHaveBeenCalledWith('Report review saved successfully.');
    expect(errorMock).not.toHaveBeenCalled();
    expect(component.updatingReportId()).toBeNull();
    expect(component.selectedReport()).toBeNull();
    expect(component.reports()[0]).toMatchObject({ status: 'reviewed', admin_notes: 'Checked against the scan history.' });
    expect(getReports).toHaveBeenCalledTimes(2);
  });

  it('saves notes without a status change and shows them when the report is reopened', () => {
    component.openDetails(report);
    component.onStatusUpdateRequest({ status: 'pending', adminNotes: 'Reviewed against the image.' });

    expect(updateStatus).toHaveBeenCalledWith(report.id, 'pending', 'Reviewed against the image.');
    expect(component.selectedReport()).toBeNull();
    expect(component.reports()[0].admin_notes).toBe('Reviewed against the image.');

    component.openDetails(component.reports()[0]);
    fixture.detectChanges();
    const notes = fixture.debugElement.query(By.css('#report-admin-notes')).nativeElement as HTMLTextAreaElement;
    expect(notes.value).toBe('Reviewed against the image.');
  });

  it('keeps Save disabled while nothing has changed', () => {
    fixture.detectChanges();
    component.openDetails(report);
    fixture.detectChanges();

    const saveButton = findButton('Save review', fixture.nativeElement as HTMLElement);
    expect(saveButton?.disabled).toBe(true);

    const notes = fixture.debugElement.query(By.css('#report-admin-notes')).nativeElement as HTMLTextAreaElement;
    notes.value = 'A new internal note.';
    notes.dispatchEvent(new Event('input'));
    fixture.detectChanges();

    expect(saveButton?.disabled).toBe(false);
  });

  it('keeps the modal open and preserves edited values when the API fails', () => {
    component.openDetails(report);
    updateStatus.mockReturnValue(throwError(() => ({ error: { message: 'Review service unavailable.' } })));
    component.onStatusUpdateRequest({ status: 'reviewed', adminNotes: 'Keep these notes' });

    expect(updateStatus).toHaveBeenCalledWith(report.id, 'reviewed', 'Keep these notes');
    expect(component.selectedReport()).toBe(report);
    expect(errorMock).toHaveBeenCalledWith('Review service unavailable.');
    expect(successMock).not.toHaveBeenCalled();
    expect(component.updatingReportId()).toBeNull();
    expect(getReports).toHaveBeenCalledTimes(1);
  });

  it('prevents duplicate update requests while one is still pending', () => {
    const pending = new Subject<{ message: string; data: IdentificationReport }>();
    updateStatus.mockImplementation(() => pending.asObservable());

    component.openDetails(report);
    component.onStatusUpdateRequest({ status: 'under_review', adminNotes: 'First pass' });
    expect(updateStatus).toHaveBeenCalledTimes(1);
    expect(component.updatingReportId()).toBe(report.id);

    component.onStatusUpdateRequest({ status: 'rejected', adminNotes: 'Second pass' });
    expect(updateStatus).toHaveBeenCalledTimes(1);
    component.closeDetails();
    expect(component.selectedReport()).not.toBeNull();

    pending.next({ message: 'Report status updated.', data: buildReport({ status: 'under_review', admin_notes: 'First pass' }) });
    expect(component.updatingReportId()).toBeNull();
    expect(component.selectedReport()).toBeNull();
  });

  it('keeps filters applied while paginating', () => {
    component.onStatusFilterChange('reviewed');
    component.onPageChange(3);

    expect(getReports.mock.calls[2][0]).toBe(3);
    expect(getReports.mock.calls[2][2]).toMatchObject({ status: 'reviewed' });
  });

  it('keeps the current page when toggling the report date sort', () => {
    component.toggleSortDirection();

    expect(getReports).toHaveBeenCalledTimes(2);
    expect(getReports.mock.calls[1][2]).toMatchObject({ direction: 'asc' });
  });

  it('shows an error state and recovers when retried', () => {
    getReports.mockReset();
    getReports.mockImplementationOnce(() => throwError(() => ({ error: { message: 'Server exploded.' } })));

    component.loadReports();
    fixture.detectChanges();

    expect(component.loadingState()).toBe('error');
    expect(component.errorMessage()).toBe('Server exploded.');
    expect(pageText()).toContain('Server exploded.');

    getReports.mockImplementation(() => of(buildResponse([report])));
    findButton('Try again')?.click();

    expect(component.loadingState()).toBe('success');
    expect(component.reports()).toHaveLength(1);
  });

  it('distinguishes an empty list from an empty filtered result', () => {
    getReports.mockImplementation(() => of(buildResponse([])));

    component.loadReports();
    fixture.detectChanges();
    expect(pageText()).toContain('No identification reports yet');

    component.onStatusFilterChange('rejected');
    fixture.detectChanges();
    expect(pageText()).toContain('No reports match your filters');
    expect(pageText()).toContain('Clear Filters');
  });
});
