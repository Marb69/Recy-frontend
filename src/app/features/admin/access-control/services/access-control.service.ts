import { HttpClient, HttpParams } from '@angular/common/http';
import { inject, Injectable } from '@angular/core';
import { Observable } from 'rxjs';
import { environment } from '../../../../../environments/environment';
import { PaginatedResponse } from '../../../../shared/models/api-response.model';
import { AdminUser, AdminUserFilters, AdminUserFormData, AdminUserSummary } from '../models/admin-user.model';

@Injectable({
  providedIn: 'root',
})
export class AccessControlService {
  private readonly http = inject(HttpClient);
  private readonly apiUrl = `${environment.apiUrl}/admin/users`;

  getUsers(filters: AdminUserFilters = {}): Observable<PaginatedResponse<AdminUser> & { summary?: AdminUserSummary }> {
    let params = new HttpParams();

    if (filters.search) {
      params = params.set('search', filters.search);
    }
    if (filters.role) {
      params = params.set('role', filters.role);
    }
    if (filters.page) {
      params = params.set('page', String(filters.page));
    }

    const perPage = Math.min(filters.per_page || 10, 50);
    params = params.set('per_page', String(perPage));

    return this.http.get<PaginatedResponse<AdminUser> & { summary?: AdminUserSummary }>(this.apiUrl, { params });
  }

  getUser(id: number): Observable<{ data: AdminUser }> {
    return this.http.get<{ data: AdminUser }>(`${this.apiUrl}/${id}`);
  }

  create(data: AdminUserFormData): Observable<{ message: string; data: AdminUser }> {
    return this.http.post<{ message: string; data: AdminUser }>(this.apiUrl, data);
  }

  update(id: number, data: Partial<AdminUserFormData>): Observable<{ message: string; data: AdminUser }> {
    return this.http.put<{ message: string; data: AdminUser }>(`${this.apiUrl}/${id}`, data);
  }

  delete(id: number): Observable<{ message: string }> {
    return this.http.delete<{ message: string }>(`${this.apiUrl}/${id}`);
  }
}
