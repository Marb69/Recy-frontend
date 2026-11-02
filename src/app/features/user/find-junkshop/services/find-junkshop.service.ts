import { HttpClient, HttpParams } from '@angular/common/http';
import { Injectable, inject } from '@angular/core';
import { EMPTY, Observable, expand, map, toArray } from 'rxjs';
import { environment } from '../../../../../environments/environment';
import { PaginatedResponse } from '../../../../shared/models/api-response.model';
import { JunkshopMaterial, JunkshopSearchLocation, NearbyJunkshopsResponse } from '../models/junkshop.model';

@Injectable({ providedIn: 'root' })
export class FindJunkshopService {
  private readonly http = inject(HttpClient);
  private readonly apiUrl = environment.apiUrl;

  getMaterials(): Observable<PaginatedResponse<JunkshopMaterial>> {
    const params = new HttpParams().set('per_page', '50');
    return this.http.get<PaginatedResponse<JunkshopMaterial>>(`${this.apiUrl}/materials`, { params });
  }

  getAllMaterials(): Observable<JunkshopMaterial[]> {
    const baseParams = new HttpParams().set('per_page', '50');
    const loadPage = (page: number) => this.http.get<PaginatedResponse<JunkshopMaterial>>(
      `${this.apiUrl}/materials`,
      { params: baseParams.set('page', String(page)) },
    );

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

  getNearbyJunkshops(
    location: JunkshopSearchLocation,
    materialId: number,
  ): Observable<NearbyJunkshopsResponse> {
    const params = new HttpParams()
      .set('latitude', String(location.latitude))
      .set('longitude', String(location.longitude))
      .set('material_id', String(materialId));

    return this.http.get<NearbyJunkshopsResponse>(`${this.apiUrl}/junkshops/nearby`, { params });
  }
}
