import { Injectable, inject } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable, finalize, map, tap } from 'rxjs';

import { environment } from '../../../environments/environment';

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
  token?: string;
  access_token?: string;
  token_type?: string;
  data?: {
    token?: string;
    access_token?: string;
  };
}

@Injectable({
  providedIn: 'root',
})
export class AuthService {
  private readonly http = inject(HttpClient);
  private readonly apiUrl = `${environment.apiUrl}/auth`;
  private readonly tokenKey = 'recyclens_access_token';

  getCurrentUser(): Observable<AuthUser> {
    return this.http.get<AuthUser | { data?: AuthUser; user?: AuthUser }>(`${this.apiUrl}/me`).pipe(
      map((response) => {
        const wrapped = response as {
          data?: AuthUser;
          user?: AuthUser;
        };

        return wrapped.data ?? wrapped.user ?? (response as AuthUser);
      }),
    );
  }

  login(credentials: LoginCredentials, rememberMe = false): Observable<LoginResponse> {
    return this.http.post<LoginResponse>(`${this.apiUrl}/login`, credentials).pipe(
      tap((response) => {
        const token =
          response.access_token ??
          response.token ??
          response.data?.access_token ??
          response.data?.token;

        if (!token) {
          throw new Error('The login response does not contain an access token.');
        }

        this.clearSession();

        if (rememberMe) {
          localStorage.setItem(this.tokenKey, token);
        } else {
          sessionStorage.setItem(this.tokenKey, token);
        }
      }),
    );
  }

  getToken(): string | null {
    return localStorage.getItem(this.tokenKey) ?? sessionStorage.getItem(this.tokenKey);
  }

  isAuthenticated(): boolean {
    return !!this.getToken();
  }

  clearSession(): void {
    localStorage.removeItem(this.tokenKey);
    sessionStorage.removeItem(this.tokenKey);
  }

  logout(): Observable<unknown> {
    return this.http.post(`${this.apiUrl}/logout`, {}).pipe(finalize(() => this.clearSession()));
  }

  register(payload: {
    name: string;
    email: string;
    password: string;
    password_confirmation: string;
  }): Observable<{ message?: string }> {
    return this.http.post<{ message?: string }>(`${this.apiUrl}/register`, payload);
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
