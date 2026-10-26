import { HttpClient, HttpParams } from '@angular/common/http';
import { inject, Injectable } from '@angular/core';
import { environment } from '../../../../../environments/environment';
import { PaginatedResponse } from '../../../../shared/models/api-response.model';
import { EMPTY, expand, map, Observable, reduce } from 'rxjs';
import { Material } from '../models/material.model';

export interface MaterialFilters {
  search?: string;
  category?: string;
  is_active?: boolean;
  page?: number;
  per_page?: number;
}

export interface MaterialFormData {
  name: string;
  category: string | null;
  description: string | null;
  recyclability: string | null;
  is_active: boolean;
}

@Injectable({
  providedIn: 'root',
})
export class MaterialService {
  private readonly http = inject(HttpClient);
  private readonly apiUrl = `${environment.apiUrl}/admin/materials`;

  getPage(page = 1, perPage = 50): Observable<PaginatedResponse<Material>> {
    const params = new HttpParams().set('page', page).set('per_page', perPage);

    return this.http.get<PaginatedResponse<Material>>(this.apiUrl, { params });
  }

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
    if (filters.per_page) {
      params = params.set('per_page', String(filters.per_page));
    }

    return this.http.get<PaginatedResponse<Material>>(this.apiUrl, { params });
  }

  getAll(): Observable<Material[]> {
    return this.getPage().pipe(
      expand((response) => {
        const currentPage = response.meta?.current_page ?? 1;
        const lastPage = response.meta?.last_page ?? currentPage;

        return currentPage < lastPage ? this.getPage(currentPage + 1) : EMPTY;
      }),
      map((response) => response.data ?? []),
      reduce((all, materials) => [...all, ...materials], [] as Material[]),
    );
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
