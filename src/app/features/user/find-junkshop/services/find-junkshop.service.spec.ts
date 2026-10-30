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

  it('queries the existing nearby endpoint with its required coordinates and material ID', () => {
    service.getNearbyJunkshops({ latitude: 7.448, longitude: 125.804 }, 12).subscribe();

    const request = http.expectOne((candidate) => candidate.url === `${environment.apiUrl}/junkshops/nearby`);
    expect(request.request.method).toBe('GET');
    expect(request.request.params.get('latitude')).toBe('7.448');
    expect(request.request.params.get('longitude')).toBe('125.804');
    expect(request.request.params.get('material_id')).toBe('12');
    expect(request.request.params.get('radius_km')).toBe('10');
    expect(request.request.params.get('per_page')).toBe('50');
    expect(request.request.params.get('page')).toBe('1');
    request.flush({ data: [], meta: { current_page: 1, last_page: 1 } });
  });

  it('follows the API pagination links metadata for all returned nearby shops', () => {
    let resultCount = 0;
    service.getNearbyJunkshops({ latitude: 7.448, longitude: 125.804 }, 12)
      .subscribe((response) => (resultCount = response.data.length));

    http.expectOne((request) => request.url === `${environment.apiUrl}/junkshops/nearby`
      && request.params.get('page') === '1').flush({
        data: [{ id: 1, name: 'Shop 1' }],
        meta: { current_page: 1, last_page: 2 },
      });

    http.expectOne((request) => request.url === `${environment.apiUrl}/junkshops/nearby`
      && request.params.get('page') === '2').flush({
        data: [{ id: 2, name: 'Shop 2' }],
        meta: { current_page: 2, last_page: 2 },
      });

    expect(resultCount).toBe(2);
  });
});
