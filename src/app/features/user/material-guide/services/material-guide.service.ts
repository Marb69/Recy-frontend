import { HttpClient, HttpParams } from '@angular/common/http';
import { Injectable, inject } from '@angular/core';
import { EMPTY, Observable, expand, map, of, toArray } from 'rxjs';
import { environment } from '../../../../../environments/environment';
import { MaterialCategory } from '../../../admin/material-management/model/material-category.model';
import { PaginatedResponse } from '../../../../shared/models/api-response.model';
import {
  GuideMaterial,
  GuideMaterialResponse,
  MaterialGuideFilters,
} from '../models/material-guide.model';

@Injectable({ providedIn: 'root' })
export class MaterialGuideService {
  private readonly http = inject(HttpClient);
  private readonly apiUrl = `${environment.apiUrl}/materials`;
  private readonly categoryApiUrl = `${environment.apiUrl}/material-categories`;

  getCategories(): Observable<MaterialCategory[]> {
    return this.http.get<{ data: MaterialCategory[] }>(this.categoryApiUrl).pipe(map((response) => response.data ?? []));
  }

  getMaterials(filters: MaterialGuideFilters = {}): Observable<PaginatedResponse<GuideMaterial>> {
    let params = new HttpParams();
    if (filters.search?.trim()) params = params.set('search', filters.search.trim());
    if (filters.category) params = params.set('category', filters.category);
    if (filters.page) params = params.set('page', String(filters.page));
    params = params.set('per_page', String(Math.min(filters.per_page ?? 10, 50)));

    return this.http.get<PaginatedResponse<GuideMaterial>>(this.apiUrl, { params });
  }

  getAllMaterials(): Observable<GuideMaterial[]> {
    const loadPage = (page: number) => this.getMaterials({ page, per_page: 50 });

    return loadPage(1).pipe(
      expand((response) => {
        const currentPage = Number(response.meta?.current_page ?? 1);
        const lastPage = Number(response.meta?.last_page ?? currentPage);
        return Number.isFinite(lastPage) && currentPage < lastPage
          ? loadPage(currentPage + 1)
          : EMPTY;
      }),
      toArray(),
      map((pages) => pages.flatMap((page) => Array.isArray(page.data) ? page.data : [])),
    );
  }

  getMaterial(slug: string): Observable<GuideMaterial> {
    return this.http.get<GuideMaterialResponse>(`${this.apiUrl}/${encodeURIComponent(slug)}`).pipe(
      map((response) => {
        const material = response.data ?? response;
        if (material.id === undefined || !material.name || !material.slug) {
          throw new Error('The material response is incomplete.');
        }
        return material as GuideMaterial;
      }),
    );
  }
}
