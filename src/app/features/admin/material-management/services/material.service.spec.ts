import { TestBed } from '@angular/core/testing';
import { provideHttpClient } from '@angular/common/http';
import { HttpTestingController, provideHttpClientTesting } from '@angular/common/http/testing';
import { environment } from '../../../../../environments/environment';
import { MaterialService } from './material.service';

describe('MaterialService active material filter', () => {
  let service: MaterialService;
  let httpTesting: HttpTestingController;

  beforeEach(() => {
    TestBed.configureTestingModule({ providers: [provideHttpClient(), provideHttpClientTesting()] });
    service = TestBed.inject(MaterialService);
    httpTesting = TestBed.inject(HttpTestingController);
  });

  afterEach(() => httpTesting.verify());

  it('encodes active-only admin material requests using Laravel boolean query values', () => {
    service.getMaterials({ is_active: true, page: 1, per_page: 50 }).subscribe();

    const request = httpTesting.expectOne((req) => req.url === `${environment.apiUrl}/admin/materials`);
    expect(request.request.method).toBe('GET');
    expect(request.request.params.get('is_active')).toBe('1');
    expect(request.request.params.get('per_page')).toBe('50');
    request.flush({ data: [], meta: { current_page: 1, last_page: 1 } });
  });

  it('encodes inactive material management filters without changing the unfiltered listing', () => {
    service.getMaterials({ is_active: false }).subscribe();
    const inactiveRequest = httpTesting.expectOne((req) => req.url === `${environment.apiUrl}/admin/materials`);
    expect(inactiveRequest.request.params.get('is_active')).toBe('0');
    inactiveRequest.flush({ data: [] });

    service.getMaterials().subscribe();
    const allRequest = httpTesting.expectOne((req) => req.url === `${environment.apiUrl}/admin/materials`);
    expect(allRequest.request.params.has('is_active')).toBe(false);
    allRequest.flush({ data: [] });
  });
});
