import { HttpClient, HttpParams } from '@angular/common/http';
import { inject, Injectable } from '@angular/core';
import { Observable, map, of, switchMap } from 'rxjs';
import { environment } from '../../../../../environments/environment';
import { PaginatedResponse } from '../../../../shared/models/api-response.model';
import { GuidanceField, GUIDANCE_FIELDS, Material, MaterialFilters, MaterialFormData } from '../model/material.model';
import { MaterialCategory, MaterialCategoryFormData } from '../model/material-category.model';

@Injectable({
  providedIn: 'root',
})
export class MaterialService {
  private readonly http = inject(HttpClient);
  private readonly apiUrl = `${environment.apiUrl}/admin/materials`;
  /** Public catalog endpoint, keyed by slug (active materials only). */
  private readonly publicApiUrl = `${environment.apiUrl}/materials`;
  private readonly categoryUrl = `${environment.apiUrl}/admin/material-categories`;

  getCategories(activeOnly = false): Observable<{ data: MaterialCategory[] }> {
    let params = new HttpParams().set('per_page', '100');
    if (activeOnly) params = params.set('is_active', '1');
    return this.http.get<{ data: MaterialCategory[] }>(this.categoryUrl, { params });
  }

  getPublicCategories(): Observable<{ data: MaterialCategory[] }> {
    return this.http.get<{ data: MaterialCategory[] }>(`${environment.apiUrl}/material-categories`);
  }

  createCategory(data: MaterialCategoryFormData): Observable<{ message: string; data: MaterialCategory }> {
    return this.http.post<{ message: string; data: MaterialCategory }>(this.categoryUrl, data);
  }

  updateCategory(id: number, data: Partial<MaterialCategoryFormData>): Observable<{ message: string; data: MaterialCategory }> {
    return this.http.put<{ message: string; data: MaterialCategory }>(`${this.categoryUrl}/${id}`, data);
  }

  deactivateCategory(id: number): Observable<{ message: string }> {
    return this.http.delete<{ message: string }>(`${this.categoryUrl}/${id}`);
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
      // Laravel's boolean validator accepts 1/0 consistently across query clients.
      params = params.set('is_active', filters.is_active ? '1' : '0');
    }
    if (filters.page) {
      params = params.set('page', String(filters.page));
    }
    
    const perPage = Math.min(filters.per_page || 20, 50);
    params = params.set('per_page', String(perPage));

    return this.http.get<PaginatedResponse<Material>>(this.apiUrl, { params });
  }

  /** Checks every server page so filtered or off-page materials are included. */
  hasDuplicateName(name: string, excludeId?: number, page = 1): Observable<boolean> {
    const normalizedName = name.trim().toLowerCase();

    return this.getMaterials({ page, per_page: 50 }).pipe(
      switchMap((response) => {
        const duplicate = (response.data ?? []).some((material) =>
          material.id !== excludeId && material.name.trim().toLowerCase() === normalizedName,
        );
        if (duplicate) return of(true);

        const lastPage = response.meta?.last_page ?? page;
        return page < lastPage ? this.hasDuplicateName(name, excludeId, page + 1) : of(false);
      }),
    );
  }

  /**
   * Fetches a single material through the existing public show endpoint,
   * which is keyed by slug and only returns active materials.
   */
  getBySlug(slug: string): Observable<Material> {
    return this.http
      .get<{ data?: Material }>(`${this.publicApiUrl}/${encodeURIComponent(slug)}`)
      .pipe(
        map((response) => {
          const material = response?.data;
          if (!material?.id) {
            throw new Error('The material response is incomplete.');
          }
          return material;
        }),
      );
  }

  /**
   * Locates a single material through the existing admin list endpoint.
   * Used as the fallback for inactive materials, which the public show
   * endpoint does not return. The search term is capped at 100 characters
   * to satisfy the API's validation, and the match is confirmed by id.
   */
  findById(id: number, name: string): Observable<Material> {
    return this.getMaterials({ search: name.slice(0, 100), per_page: 50 }).pipe(
      map((response) => {
        const material = response.data?.find((item) => item.id === id);
        if (!material) {
          throw new Error('Material not found. It may have been removed.');
        }
        return material;
      }),
    );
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
    if (data.category_id !== undefined) {
      formData.append('category_id', data.category_id === null ? '' : String(data.category_id));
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

    for (const field of GUIDANCE_FIELDS) {
      this.appendGuidance(formData, field, data[field]);
    }

    formData.append('image', image);

    return formData;
  }

  /**
   * Serialises a guidance list for multipart requests using the `field[0]`,
   * `field[1]` … keys Laravel parses back into an array. An empty list is
   * sent as an empty value so clearing guidance is persisted instead of
   * leaving the stored value untouched. Absent fields are omitted, which
   * keeps their existing database value on update.
   */
  private appendGuidance(
    formData: FormData,
    field: GuidanceField,
    values: string[] | null | undefined,
  ): void {
    if (values === undefined || values === null) {
      return;
    }

    if (values.length === 0) {
      formData.append(field, '');
      return;
    }

    values.forEach((value, index) => formData.append(`${field}[${index}]`, value));
  }

  delete(id: number): Observable<{ message: string }> {
    return this.http.delete<{ message: string }>(`${this.apiUrl}/${id}`);
  }
}
