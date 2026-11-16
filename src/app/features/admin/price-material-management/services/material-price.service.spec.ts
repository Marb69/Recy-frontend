import { provideHttpClient } from '@angular/common/http';
import { HttpTestingController, provideHttpClientTesting } from '@angular/common/http/testing';
import { TestBed } from '@angular/core/testing';
import { environment } from '../../../../../environments/environment';
import { MaterialPriceService } from './material-price.service';

describe('MaterialPriceService', () => {
  let service: MaterialPriceService;
  let httpTesting: HttpTestingController;

  beforeEach(() => {
    TestBed.configureTestingModule({
      providers: [provideHttpClient(), provideHttpClientTesting()],
    });
    service = TestBed.inject(MaterialPriceService);
    httpTesting = TestBed.inject(HttpTestingController);
  });

  afterEach(() => httpTesting.verify());

  it('includes the search term with the price list filters', () => {
    service.getMaterialPrices({ page: 2, per_page: 20, search: '  PET bottle  ' }).subscribe();

    const request = httpTesting.expectOne((candidate) =>
      candidate.url === `${environment.apiUrl}/admin/material-prices`,
    );
    expect(request.request.params.get('search')).toBe('PET bottle');
    expect(request.request.params.get('page')).toBe('2');
    expect(request.request.params.get('per_page')).toBe('20');
    request.flush({ data: [], links: {}, meta: {} });
  });
});
