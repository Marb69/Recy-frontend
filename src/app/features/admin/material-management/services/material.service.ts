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

  create(data: MaterialFormData, image?: File | null): Observable<{ message: string; data: Material }> {
    if (image) {
      return this.http.post<{ message: string; data: Material }>(
        this.apiUrl,
        this.buildFormData(data, image),
      );
    }

    return this.http.post<{ message: string; data: Material }>(this.apiUrl, data);
  }

  update(id: number, data: Partial<MaterialFormData>, image?: File | null): Observable<{ message: string; data: Material }> {
    if (image) {
      const formData = this.buildFormData(data, image);
      // PHP cannot parse multipart bodies on PUT requests, so the method is
      // spoofed via POST. HttpClient sets the multipart Content-Type itself.
      formData.set('_method', 'PUT');

      return this.http.post<{ message: string; data: Material }>(`${this.apiUrl}/${id}`, formData);
    }

    return this.http.put<{ message: string; data: Material }>(`${this.apiUrl}/${id}`, data);
  }

  private buildFormData(data: Partial<MaterialFormData>, image: File): FormData {
    const formData = new FormData();

    if (data.name !== undefined) {
      formData.append('name', data.name);
    }
    if (data.category !== undefined) {
      formData.append('category', data.category ?? '');
    }
    if (data.description !== undefined) {
      formData.append('description', data.description ?? '');
    }
    if (data.recyclability !== undefined) {
      formData.append('recyclability', data.recyclability ?? '');
    }
    if (data.is_active !== undefined) {
      formData.append('is_active', data.is_active ? '1' : '0');
    }

    formData.append('image', image);

    return formData;
  }

  delete(id: number): Observable<{ message: string }> {
    return this.http.delete<{ message: string }>(`${this.apiUrl}/${id}`);
  }
}
