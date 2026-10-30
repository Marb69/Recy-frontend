import { HttpClient, HttpParams } from '@angular/common/http';
import { Injectable, inject } from '@angular/core';
import { EMPTY, Observable, expand, map, toArray } from 'rxjs';
import { environment } from '../../../../../environments/environment';
import { PaginatedResponse } from '../../../../shared/models/api-response.model';
import { Junkshop, JunkshopMaterial, JunkshopSearchLocation } from '../models/junkshop.model';

@Injectable({ providedIn: 'root' })
export class FindJunkshopService {
  /** Search radius in kilometers; the backend accepts 1–50. */
  static readonly SEARCH_RADIUS_KM = 10;

  private readonly http = inject(HttpClient);
  private readonly apiUrl = environment.apiUrl;

  getMaterials(): Observable<PaginatedResponse<JunkshopMaterial>> {
    const params = new HttpParams().set('per_page', '50');
    return this.http.get<PaginatedResponse<JunkshopMaterial>>(`${this.apiUrl}/materials`, { params });
  }

  getNearbyJunkshops(
    location: JunkshopSearchLocation,
    materialId: number,
  ): Observable<PaginatedResponse<Junkshop>> {
    const baseParams = new HttpParams()
      .set('latitude', String(location.latitude))
      .set('longitude', String(location.longitude))
      .set('material_id', String(materialId))
      .set('radius_km', String(FindJunkshopService.SEARCH_RADIUS_KM))
      .set('per_page', '50');
    const url = `${this.apiUrl}/junkshops/nearby`;
    const loadPage = (page: number) => this.http.get<PaginatedResponse<Junkshop>>(url, {
      params: baseParams.set('page', String(page)),
    });

    return loadPage(1).pipe(
      expand((response) => {
        const currentPage = Number(response.meta?.current_page ?? 1);
        const lastPage = Number(response.meta?.last_page ?? currentPage);
        return Number.isFinite(lastPage) && currentPage < lastPage
          ? loadPage(currentPage + 1)
          : EMPTY;
      }),
      toArray(),
      map((pages) => ({
        ...pages[0],
        data: pages.flatMap((page) => Array.isArray(page.data) ? page.data : []),
      })),
    );
  }
}
