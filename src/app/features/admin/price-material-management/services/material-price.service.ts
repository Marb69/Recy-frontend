import { HttpClient, HttpParams } from '@angular/common/http';
import { inject, Injectable } from '@angular/core';
import { Observable } from 'rxjs';
import { environment } from '../../../../../environments/environment';
import { PaginatedResponse } from '../../../../shared/models/api-response.model';
import { MaterialPrice, MaterialPriceFilters, MaterialPriceFormData } from '../models/material-price.model';

@Injectable({
  providedIn: 'root',
})
export class MaterialPriceService {
  private readonly http = inject(HttpClient);
  private readonly apiUrl = `${environment.apiUrl}/admin/material-prices`;

  getMaterialPrices(filters: MaterialPriceFilters = {}): Observable<PaginatedResponse<MaterialPrice>> {
    let params = new HttpParams();

    if (filters.junkshop_id !== undefined) {
      params = params.set('junkshop_id', String(filters.junkshop_id));
    }
    if (filters.material_id !== undefined) {
      params = params.set('material_id', String(filters.material_id));
    }
    if (filters.search?.trim()) {
      params = params.set('search', filters.search.trim().slice(0, 100));
    }
    if (filters.is_verified !== undefined) {
      params = params.set('is_verified', String(filters.is_verified));
    }
    if (filters.page) {
      params = params.set('page', String(filters.page));
    }
    
    const perPage = Math.min(filters.per_page || 10, 50);
    params = params.set('per_page', String(perPage));

    return this.http.get<PaginatedResponse<MaterialPrice>>(this.apiUrl, { params });
  }

  create(data: MaterialPriceFormData): Observable<{ message: string; data: MaterialPrice }> {
    return this.http.post<{ message: string; data: MaterialPrice }>(this.apiUrl, data);
  }

  update(id: number, data: Partial<MaterialPriceFormData>): Observable<{ message: string; data: MaterialPrice }> {
    return this.http.put<{ message: string; data: MaterialPrice }>(`${this.apiUrl}/${id}`, data);
  }

  delete(id: number): Observable<{ message: string }> {
    return this.http.delete<{ message: string }>(`${this.apiUrl}/${id}`);
  }
}
