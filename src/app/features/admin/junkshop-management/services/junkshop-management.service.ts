import { HttpClient, HttpParams } from '@angular/common/http';
import { inject, Injectable } from '@angular/core';
import { Observable } from 'rxjs';
import { environment } from '../../../../../environments/environment';
import { PaginatedResponse } from '../../../../shared/models/api-response.model';
import { Junkshop, JunkshopFilters, JunkshopFormData } from '../models/junkshop.model';

@Injectable({
  providedIn: 'root',
})
export class JunkshopManagementService {
  private readonly http = inject(HttpClient);
  private readonly apiUrl = `${environment.apiUrl}/admin/junkshops`;

  getJunkshops(filters: JunkshopFilters = {}): Observable<PaginatedResponse<Junkshop> & { summary?: { total: number; active: number; verified: number } }> {
    let params = new HttpParams();

    if (filters.search) {
      params = params.set('search', filters.search);
    }
    if (filters.is_verified !== undefined && filters.is_verified !== null) {
      params = params.set('is_verified', String(filters.is_verified));
    }
    if (filters.is_active !== undefined && filters.is_active !== null) {
      params = params.set('is_active', String(filters.is_active));
    }
    if (filters.page) {
      params = params.set('page', String(filters.page));
    }

    const perPage = Math.min(filters.per_page || 10, 50);
    params = params.set('per_page', String(perPage));

    return this.http.get<PaginatedResponse<Junkshop> & { summary?: { total: number; active: number; verified: number } }>(this.apiUrl, { params });
  }

  create(data: JunkshopFormData): Observable<{ message: string; data: Junkshop }> {
    return this.http.post<{ message: string; data: Junkshop }>(this.apiUrl, data);
  }

  update(id: number, data: Partial<JunkshopFormData>): Observable<{ message: string; data: Junkshop }> {
    return this.http.put<{ message: string; data: Junkshop }>(`${this.apiUrl}/${id}`, data);
  }

  delete(id: number): Observable<{ message: string }> {
    return this.http.delete<{ message: string }>(`${this.apiUrl}/${id}`);
  }
}
