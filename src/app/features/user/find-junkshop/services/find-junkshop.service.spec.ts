import { provideHttpClient } from '@angular/common/http';
import { HttpTestingController, provideHttpClientTesting } from '@angular/common/http/testing';
import { TestBed } from '@angular/core/testing';
import { environment } from '../../../../../environments/environment';
import { FindJunkshopService } from './find-junkshop.service';

describe('FindJunkshopService', () => {
  let service: FindJunkshopService;
  let http: HttpTestingController;

  beforeEach(() => {
    TestBed.configureTestingModule({ providers: [provideHttpClient(), provideHttpClientTesting()] });
    service = TestBed.inject(FindJunkshopService);
    http = TestBed.inject(HttpTestingController);
  });

  afterEach(() => http.verify());

  it('loads active material choices from the existing public endpoint', () => {
    service.getMaterials().subscribe();

    const request = http.expectOne(`${environment.apiUrl}/materials?per_page=50`);
    expect(request.request.method).toBe('GET');
    request.flush({ data: [] });
  });

  it('queries the existing nearby endpoint with coordinates and material ID without a radius cutoff', () => {
    service.getNearbyJunkshops({ latitude: 7.448, longitude: 125.804 }, 12).subscribe();

    const request = http.expectOne((candidate) => candidate.url === `${environment.apiUrl}/junkshops/nearby`);
    expect(request.request.method).toBe('GET');
    expect(request.request.params.get('latitude')).toBe('7.448');
    expect(request.request.params.get('longitude')).toBe('125.804');
    expect(request.request.params.get('material_id')).toBe('12');
    expect(request.request.params.has('radius_km')).toBe(false);
    expect(request.request.params.has('per_page')).toBe(false);
    expect(request.request.params.has('page')).toBe(false);
    request.flush({ success: true, nearest_junkshop: null, total: 0, data: [] });
  });

  it('reads the complete nearby-junkshop data array from the API response', () => {
    let resultCount = 0;
    service.getNearbyJunkshops({ latitude: 7.448, longitude: 125.804 }, 12)
      .subscribe((response) => (resultCount = response.data.length));

    const request = http.expectOne((candidate) => candidate.url === `${environment.apiUrl}/junkshops/nearby`);
    expect(request.request.params.has('radius_km')).toBe(false);
    request.flush({
      success: true,
      nearest_junkshop: { id: 1, name: 'Shop 1' },
      total: 2,
      data: [{ id: 1, name: 'Shop 1' }, { id: 2, name: 'Shop 2' }],
    });

    expect(resultCount).toBe(2);
  });
});
