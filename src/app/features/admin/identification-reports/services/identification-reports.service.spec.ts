import { TestBed } from '@angular/core/testing';
import { provideHttpClient } from '@angular/common/http';
import { HttpTestingController, provideHttpClientTesting } from '@angular/common/http/testing';

import { environment } from '../../../../../environments/environment';
import { IdentificationReportsService } from './identification-reports.service';

describe('IdentificationReportsService', () => {
  let service: IdentificationReportsService;
  let httpTestingController: HttpTestingController;

  beforeEach(() => {
    TestBed.configureTestingModule({
      providers: [provideHttpClient(), provideHttpClientTesting()],
    });

    service = TestBed.inject(IdentificationReportsService);
    httpTestingController = TestBed.inject(HttpTestingController);
  });

  afterEach(() => httpTestingController.verify());

  it('requests the admin listing with pagination and sort defaults', () => {
    service.getReports(3, 50).subscribe();

    const request = httpTestingController.expectOne(
      (candidate) => candidate.url === `${environment.apiUrl}/admin/identification-reports`,
    );

    expect(request.request.method).toBe('GET');
    expect(request.request.params.get('page')).toBe('3');
    expect(request.request.params.get('per_page')).toBe('50');
    expect(request.request.params.get('sort')).toBe('created_at');
    expect(request.request.params.get('direction')).toBe('desc');
    expect(request.request.params.has('search')).toBe(false);
    expect(request.request.params.has('status')).toBe(false);
    expect(request.request.params.has('reported_date')).toBe(false);
    expect(request.request.params.has('predicted_material')).toBe(false);
    expect(request.request.params.has('correct_material_id')).toBe(false);

    request.flush({ data: [], meta: { current_page: 3, last_page: 3, per_page: 50, total: 100 } });
  });

  it('sends every active filter value together', () => {
    service
      .getReports(1, 20, {
        search: 'PET',
        status: 'under_review',
        reported_date: '2026-11-14',
        predicted_material: 'Plastic',
        correct_material_id: 9,
        direction: 'asc',
      })
      .subscribe();

    const request = httpTestingController.expectOne(
      (candidate) => candidate.url === `${environment.apiUrl}/admin/identification-reports`,
    );

    expect(request.request.params.get('search')).toBe('PET');
    expect(request.request.params.get('status')).toBe('under_review');
    expect(request.request.params.get('reported_date')).toBe('2026-11-14');
    expect(request.request.params.get('predicted_material')).toBe('Plastic');
    expect(request.request.params.get('correct_material_id')).toBe('9');
    expect(request.request.params.get('direction')).toBe('asc');

    request.flush({ data: [] });
  });

  it('patches the existing report endpoint with status and admin notes', () => {
    service.updateStatus(12, 'reviewed', 'Confirmed the correction.').subscribe();

    const request = httpTestingController.expectOne(
      (candidate) => candidate.url === `${environment.apiUrl}/admin/identification-reports/12`,
    );

    expect(request.request.method).toBe('PATCH');
    expect(request.request.body).toEqual({
      status: 'reviewed',
      admin_notes: 'Confirmed the correction.',
    });

    request.flush({ message: 'Report status updated.', data: { id: 12 } });
  });

  it('omits admin notes from the payload when they are not provided', () => {
    service.updateStatus(12, 'pending').subscribe();

    const request = httpTestingController.expectOne(
      (candidate) => candidate.url === `${environment.apiUrl}/admin/identification-reports/12`,
    );

    expect(request.request.body).toEqual({ status: 'pending' });

    request.flush({ message: 'Report status updated.', data: { id: 12 } });
  });

  it('fetches the protected report image from the configured API origin as a blob', () => {
    service.getScanImage('/api/v1/admin/identification-reports/12/image').subscribe();

    const request = httpTestingController.expectOne(
      `${new URL(environment.apiUrl).origin}/api/v1/admin/identification-reports/12/image`,
    );
    expect(request.request.method).toBe('GET');
    expect(request.request.responseType).toBe('blob');
    request.flush(new Blob(['image'], { type: 'image/png' }));
  });

  it('rejects report image URLs outside the configured admin API', () => {
    let failed = false;
    service.getScanImage('https://example.com/private.png').subscribe({
      error: () => { failed = true; },
    });

    expect(failed).toBe(true);
    httpTestingController.expectNone(() => true);
  });
});
