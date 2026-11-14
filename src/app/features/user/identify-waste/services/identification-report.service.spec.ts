import { provideHttpClient } from '@angular/common/http';
import { HttpTestingController, provideHttpClientTesting } from '@angular/common/http/testing';
import { TestBed } from '@angular/core/testing';
import { environment } from '../../../../../environments/environment';
import { IdentificationReportService } from './identification-report.service';

describe('IdentificationReportService', () => {
  let service: IdentificationReportService;
  let http: HttpTestingController;

  beforeEach(() => {
    TestBed.configureTestingModule({ providers: [provideHttpClient(), provideHttpClientTesting()] });
    service = TestBed.inject(IdentificationReportService);
    http = TestBed.inject(HttpTestingController);
  });

  afterEach(() => http.verify());

  it('loads every page of the active material catalog', () => {
    let materialNames: string[] = [];
    service.getCatalog().subscribe((materials) => materialNames = materials.map((material) => material.name));

    const firstPage = http.expectOne((request) => request.url === `${environment.apiUrl}/materials` && request.params.get('page') === '1');
    expect(firstPage.request.params.get('per_page')).toBe('50');
    firstPage.flush({ data: [{ id: 1, name: 'PET Bottle' }], meta: { current_page: 1, last_page: 2 } });

    const secondPage = http.expectOne((request) => request.url === `${environment.apiUrl}/materials` && request.params.get('page') === '2');
    secondPage.flush({ data: [{ id: 2, name: 'Glass Jar' }], meta: { current_page: 2, last_page: 2 } });

    expect(materialNames).toEqual(['PET Bottle', 'Glass Jar']);
  });

  it('submits the scan, corrected material, and optional comments to the report API', () => {
    let successMessage = '';
    service.submit({ scan_id: 31, correct_material_id: 8, comments: 'It is a jar.' }).subscribe((response) => {
      successMessage = response.message;
    });

    const request = http.expectOne(`${environment.apiUrl}/identification-reports`);
    expect(request.request.method).toBe('POST');
    expect(request.request.body).toEqual({ scan_id: 31, correct_material_id: 8, comments: 'It is a jar.' });
    request.flush({ message: 'Submitted.', data: {} });
    expect(successMessage).toBe('Submitted.');
  });
});
