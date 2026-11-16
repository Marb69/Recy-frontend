import { TestBed } from '@angular/core/testing';
import { provideHttpClient } from '@angular/common/http';
import { HttpTestingController, provideHttpClientTesting } from '@angular/common/http/testing';

import { environment } from '../../../environments/environment';
import { AuthService } from './auth.service';

describe('AuthService cookie sessions', () => {
  let service: AuthService;
  let httpTesting: HttpTestingController;
  const csrfUrl = `${environment.apiUrl.replace(/\/api\/v1\/?$/, '')}/sanctum/csrf-cookie`;

  beforeEach(() => {
    TestBed.configureTestingModule({
      providers: [provideHttpClient(), provideHttpClientTesting()],
    });
    service = TestBed.inject(AuthService);
    httpTesting = TestBed.inject(HttpTestingController);
  });

  afterEach(() => httpTesting.verify());

  it('posts credentials and Remember me choice after obtaining a CSRF cookie', () => {
    service.login({ email: 'user@example.com', password: 'secret' }, true).subscribe();

    httpTesting.expectOne(csrfUrl).flush(null);
    const login = httpTesting.expectOne(`${environment.apiUrl}/auth/login`);
    expect(login.request.body).toEqual({ email: 'user@example.com', password: 'secret', remember: true });
    expect(login.request.withCredentials).toBe(true);
    login.flush({ message: 'Login successful.' });
    expect(service.isAuthenticated()).toBe(true);
  });

  it('restores the current user from the server cookie on startup', () => {
    service.restoreSession().subscribe();
    httpTesting.expectOne(csrfUrl).flush(null);
    const me = httpTesting.expectOne(`${environment.apiUrl}/auth/me`);
    expect(me.request.withCredentials).toBe(true);
    me.flush({ user: { id: 1, name: 'User', email: 'user@example.com', role: 'user' } });
    expect(service.isAuthenticated()).toBe(true);
    expect(service.getCurrentUserSnapshot()?.id).toBe(1);
  });

  it('clears local auth state when the server session is expired', () => {
    service.restoreSession().subscribe();
    httpTesting.expectOne(csrfUrl).flush(null);
    httpTesting.expectOne(`${environment.apiUrl}/auth/me`).flush({}, { status: 401, statusText: 'Unauthorized' });
    expect(service.isAuthenticated()).toBe(false);
  });

  it('sends logout through the cookie session', () => {
    service.logout().subscribe();
    httpTesting.expectOne(csrfUrl).flush(null);
    const logout = httpTesting.expectOne(`${environment.apiUrl}/auth/logout`);
    expect(logout.request.withCredentials).toBe(true);
    logout.flush({ message: 'Logout successful.' });
    expect(service.isAuthenticated()).toBe(false);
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
    expect(request.request.body).toEqual(payload);
    request.flush({ message: 'Your password has been reset.' });
  });
});
