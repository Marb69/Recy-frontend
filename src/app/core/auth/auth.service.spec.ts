import { TestBed } from '@angular/core/testing';
import { provideHttpClient } from '@angular/common/http';
import { HttpTestingController, provideHttpClientTesting } from '@angular/common/http/testing';

import { environment } from '../../../environments/environment';
import { AuthService } from './auth.service';

describe('AuthService session persistence', () => {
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

  it('keeps the login token across browser sessions when Remember me is selected', () => {
    service.login({ email: 'user@example.com', password: 'secret' }, true).subscribe();
    httpTesting.expectOne(`${environment.apiUrl}/auth/login`).flush({ token: 'persistent-token' });

    expect(localStorage.getItem('recyclens_access_token')).toBe('persistent-token');
    expect(sessionStorage.getItem('recyclens_access_token')).toBeNull();
    expect(service.getToken()).toBe('persistent-token');
  });

  it('keeps the login token for this browser session when Remember me is not selected', () => {
    service.login({ email: 'user@example.com', password: 'secret' }, false).subscribe();
    httpTesting.expectOne(`${environment.apiUrl}/auth/login`).flush({ token: 'session-token' });

    expect(localStorage.getItem('recyclens_access_token')).toBeNull();
    expect(sessionStorage.getItem('recyclens_access_token')).toBe('session-token');
    expect(service.getToken()).toBe('session-token');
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

  it('requests password reset instructions through the auth API', () => {
    service.sendPasswordResetLink('user@example.com').subscribe();

    const request = httpTesting.expectOne(`${environment.apiUrl}/auth/forgot-password`);
    expect(request.request.method).toBe('POST');
    expect(request.request.body).toEqual({ email: 'user@example.com' });
    request.flush({ message: 'If an account exists, instructions will be sent.' });
  });

  it('submits the token and confirmed password to reset an account password', () => {
    const payload = {
      token: 'reset-token',
      email: 'user@example.com',
      password: 'NewStr0ng!Password',
      password_confirmation: 'NewStr0ng!Password',
    };
    service.resetPassword(payload).subscribe();

    const request = httpTesting.expectOne(`${environment.apiUrl}/auth/reset-password`);
    expect(request.request.method).toBe('POST');
    expect(request.request.body).toEqual(payload);
    request.flush({ message: 'Your password has been reset.' });
  });
});
