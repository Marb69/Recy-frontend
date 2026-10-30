import { TestBed } from '@angular/core/testing';
import { provideHttpClient } from '@angular/common/http';
import { HttpTestingController, provideHttpClientTesting } from '@angular/common/http/testing';

import { environment } from '../../../environments/environment';
import { AuthService } from './auth.service';

describe('AuthService logout', () => {
  let service: AuthService;
  let httpTesting: HttpTestingController;

  beforeEach(() => {
    TestBed.configureTestingModule({
      providers: [provideHttpClient(), provideHttpClientTesting()],
    });
    service = TestBed.inject(AuthService);
    httpTesting = TestBed.inject(HttpTestingController);
  });

  afterEach(() => {
    httpTesting.verify();
    localStorage.removeItem('recyclens_access_token');
    sessionStorage.removeItem('recyclens_access_token');
  });

  it('clears the stored token after the API confirms logout', () => {
    localStorage.setItem('recyclens_access_token', 'persistent-token');
    sessionStorage.setItem('recyclens_access_token', 'session-token');

    service.logout().subscribe();
    httpTesting.expectOne(`${environment.apiUrl}/auth/logout`).flush({ message: 'Logout successful.' });

    expect(localStorage.getItem('recyclens_access_token')).toBeNull();
    expect(sessionStorage.getItem('recyclens_access_token')).toBeNull();
  });

  it('clears the stored token even when the API request fails', () => {
    localStorage.setItem('recyclens_access_token', 'persistent-token');
    sessionStorage.setItem('recyclens_access_token', 'session-token');

    service.logout().subscribe({ error: () => {} });
    httpTesting.expectOne(`${environment.apiUrl}/auth/logout`).flush({}, { status: 500, statusText: 'Server Error' });

    expect(localStorage.getItem('recyclens_access_token')).toBeNull();
    expect(sessionStorage.getItem('recyclens_access_token')).toBeNull();
  });
});
