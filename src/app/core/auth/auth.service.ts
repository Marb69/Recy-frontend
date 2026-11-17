import { Injectable, inject, signal } from '@angular/core';
import { DOCUMENT } from '@angular/common';
import { HttpClient } from '@angular/common/http';
import { Observable, catchError, map, of, switchMap, tap } from 'rxjs';

import { environment } from '../../../environments/environment';
import { LocationService } from '../location/location.service';

export interface AuthUser {
  id: number;
  name: string;
  email: string;
  role?: string;
  is_admin?: boolean;
  created_at?: string;
}

export interface LoginCredentials {
  email: string;
  password: string;
}

export interface LoginResponse {
  message?: string;
}

@Injectable({
  providedIn: 'root',
})
export class AuthService {
  private readonly http = inject(HttpClient);
  private readonly document = inject(DOCUMENT);
  private readonly locationService = inject(LocationService);
  private readonly apiUrl = `${environment.apiUrl}/auth`;
  private readonly csrfUrl = `${environment.apiUrl.replace(/\/api\/v1\/?$/, '')}/sanctum/csrf-cookie`;
  readonly authenticated = signal(false);
  private currentUser: AuthUser | null = null;

  restoreSession(): Observable<void> {
    this.clearSession();
    return this.getCsrfCookie().pipe(
      switchMap(() => this.getCurrentUser()),
      map(() => undefined),
      catchError(() => {
        this.clearSession();
        return of(undefined);
      }),
    );
  }

  getCsrfCookie(): Observable<void> {
    return this.http.get<void>(this.csrfUrl, { withCredentials: true });
  }

  getCurrentUser(): Observable<AuthUser> {
    return this.http.get<AuthUser | { data?: AuthUser; user?: AuthUser }>(`${this.apiUrl}/me`, { withCredentials: true }).pipe(
      map((response) => {
        const wrapped = response as {
          data?: AuthUser;
          user?: AuthUser;
        };

        const user = wrapped.data ?? wrapped.user ?? (response as AuthUser);
        this.currentUser = user;
        this.authenticated.set(true);
        return user;
      }),
      catchError((error) => {
        this.clearSession();
        throw error;
      }),
    );
  }

  login(credentials: LoginCredentials, rememberMe = false): Observable<LoginResponse> {
    this.clearSession();
    return this.getCsrfCookie().pipe(
      switchMap(() => this.http.post<LoginResponse>(`${this.apiUrl}/login`, {
        ...credentials,
        remember: rememberMe,
      }, { withCredentials: true })),
      tap(() => this.authenticated.set(true)),
    );
  }

  getCurrentUserSnapshot(): AuthUser | null {
    return this.currentUser;
  }

  isAuthenticated(): boolean {
    return this.authenticated();
  }

  clearSession(): void {
    this.currentUser = null;
    this.authenticated.set(false);
    const storage = this.document.defaultView;
    storage?.localStorage.removeItem('recyclens_access_token');
    storage?.sessionStorage.removeItem('recyclens_access_token');
  }

  logout(): Observable<unknown> {
    return this.getCsrfCookie().pipe(
      switchMap(() => this.http.post(`${this.apiUrl}/logout`, {}, { withCredentials: true })),
      tap(() => {
        this.clearSession();
        this.locationService.stopMonitoring();
      }),
      catchError((error) => {
        this.clearSession();
        this.locationService.stopMonitoring();
        throw error;
      }),
    );
  }

  register(payload: {
    name: string;
    email: string;
    password: string;
    password_confirmation: string;
  }): Observable<{ message?: string }> {
    return this.getCsrfCookie().pipe(
      switchMap(() => this.http.post<{ message?: string }>(`${this.apiUrl}/register`, payload, { withCredentials: true })),
    );
  }

  sendPasswordResetLink(email: string): Observable<{ message: string }> {
    return this.http.post<{ message: string }>(`${this.apiUrl}/forgot-password`, { email });
  }

  resetPassword(payload: {
    token: string;
    email: string;
    password: string;
    password_confirmation: string;
  }): Observable<{ message: string }> {
    return this.http.post<{ message: string }>(`${this.apiUrl}/reset-password`, payload);
  }
}
