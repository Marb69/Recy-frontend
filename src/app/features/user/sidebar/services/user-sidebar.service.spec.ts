import { TestBed } from '@angular/core/testing';
import { provideHttpClient } from '@angular/common/http';
import { HttpTestingController, provideHttpClientTesting } from '@angular/common/http/testing';
import { environment } from '../../../../../environments/environment';
import { UserSidebarService } from './user-sidebar.service';

describe('UserSidebarService', () => {
  let service: UserSidebarService;
  let http: HttpTestingController;

  beforeEach(() => {
    TestBed.configureTestingModule({
      providers: [provideHttpClient(), provideHttpClientTesting()],
    });
    service = TestBed.inject(UserSidebarService);
    http = TestBed.inject(HttpTestingController);
  });

  afterEach(() => http.verify());

  it('loads the authenticated account from the existing API', () => {
    let account: unknown;
    service.getAccount().subscribe((value) => (account = value));

    const request = http.expectOne(`${environment.apiUrl}/auth/me`);
    expect(request.request.method).toBe('GET');
    request.flush({
      user: { id: 7, name: 'RecycLens User', email: 'user@example.com', role: 'user' },
    });

    expect(account).toEqual({
      id: 7,
      name: 'RecycLens User',
      email: 'user@example.com',
      role: 'user',
      is_admin: undefined,
    });
  });
});
