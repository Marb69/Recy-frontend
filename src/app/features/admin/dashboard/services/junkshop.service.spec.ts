import { TestBed } from '@angular/core/testing';
import { provideHttpClient } from '@angular/common/http';
import { HttpTestingController, provideHttpClientTesting } from '@angular/common/http/testing';

import { environment } from '../../../../../environments/environment';
import { JunkshopService } from './junkshop.service';

describe('JunkshopService', () => {
  let service: JunkshopService;
  let httpTestingController: HttpTestingController;

  beforeEach(() => {
    TestBed.configureTestingModule({
      providers: [provideHttpClient(), provideHttpClientTesting()],
    });

    service = TestBed.inject(JunkshopService);
    httpTestingController = TestBed.inject(HttpTestingController);
  });

  afterEach(() => httpTestingController.verify());

  it('sends valid active and verified filter values', () => {
    service.getDashboardData().subscribe();

    const request = httpTestingController.expectOne(
      (candidate) => candidate.url === `${environment.apiUrl}/admin/junkshops`,
    );

    expect(request.request.params.get('is_active')).toBe('1');
    expect(request.request.params.get('is_verified')).toBe('1');
    expect(request.request.params.get('per_page')).toBe('5');

    request.flush({ data: [], summary: { total: 0, active: 0, verified: 0 } });
  });
});
