import { provideHttpClient } from '@angular/common/http';
import { HttpTestingController, provideHttpClientTesting } from '@angular/common/http/testing';
import { TestBed } from '@angular/core/testing';
import { environment } from '../../../../../environments/environment';
import { MaterialGuideService } from './material-guide.service';

describe('MaterialGuideService', () => {
  let service: MaterialGuideService;
  let http: HttpTestingController;

  beforeEach(() => {
    TestBed.configureTestingModule({ providers: [provideHttpClient(), provideHttpClientTesting()] });
    service = TestBed.inject(MaterialGuideService);
    http = TestBed.inject(HttpTestingController);
  });

  afterEach(() => http.verify());

  it('requests the existing public materials endpoint with supported filters', () => {
    service.getMaterials({ search: 'bottle', category: 'Plastic', page: 2, per_page: 20 }).subscribe();
    const request = http.expectOne((req) => req.url === `${environment.apiUrl}/materials`);
    expect(request.request.method).toBe('GET');
    expect(request.request.params.get('search')).toBe('bottle');
    expect(request.request.params.get('category')).toBe('Plastic');
    expect(request.request.params.get('page')).toBe('2');
    expect(request.request.params.get('per_page')).toBe('20');
    request.flush({ data: [], meta: { current_page: 2, last_page: 2, per_page: 20, total: 21 } });
  });

  it('loads one material from its existing slug endpoint', () => {
    let materialName = '';
    service.getMaterial('pet-bottle').subscribe((material) => (materialName = material.name));
    const request = http.expectOne(`${environment.apiUrl}/materials/pet-bottle`);
    expect(request.request.method).toBe('GET');
    request.flush({ data: { id: 1, name: 'PET Bottle', slug: 'pet-bottle', category: 'Plastic' } });
    expect(materialName).toBe('PET Bottle');
  });
});
