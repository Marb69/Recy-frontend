import { HttpClient, HttpParams } from '@angular/common/http';
import { inject, Injectable } from '@angular/core';
import { Observable } from 'rxjs';
import { environment } from '../../../../../environments/environment';
import { PaginatedResponse } from '../../../../shared/models/api-response.model';
import { Material, MaterialFilters, MaterialFormData } from '../model/material.model';

@Injectable({
  providedIn: 'root',
})
export class MaterialService {
  private readonly http = inject(HttpClient);
  private readonly apiUrl = `${environment.apiUrl}/admin/materials`;

  getMaterials(filters: MaterialFilters = {}): Observable<PaginatedResponse<Material>> {
    let params = new HttpParams();

    if (filters.search) {
      params = params.set('search', filters.search);
    }
    if (filters.category) {
      params = params.set('category', filters.category);
    }
    if (filters.is_active !== undefined) {
      params = params.set('is_active', String(filters.is_active));
    }
    if (filters.page) {
      params = params.set('page', String(filters.page));
    }
    
    const perPage = Math.min(filters.per_page || 20, 50);
    params = params.set('per_page', String(perPage));

    return this.http.get<PaginatedResponse<Material>>(this.apiUrl, { params });
  }

  create(data: MaterialFormData): Observable<{ message: string; data: Material }> {
    return this.http.post<{ message: string; data: Material }>(this.apiUrl, data);
  }

  update(id: number, data: Partial<MaterialFormData>): Observable<{ message: string; data: Material }> {
    return this.http.put<{ message: string; data: Material }>(`${this.apiUrl}/${id}`, data);
  }

  delete(id: number): Observable<{ message: string }> {
    return this.http.delete<{ message: string }>(`${this.apiUrl}/${id}`);
  }
}
