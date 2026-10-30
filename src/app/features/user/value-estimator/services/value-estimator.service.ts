import { HttpClient, HttpParams } from '@angular/common/http';
import { Injectable, inject } from '@angular/core';
import { EMPTY, Observable, expand, map, toArray } from 'rxjs';
import { environment } from '../../../../../environments/environment';
import { PaginatedResponse } from '../../../../shared/models/api-response.model';
import {
  EstimatorJunkshop,
  EstimatorLocation,
  EstimatorMaterial,
  ValueEstimateRequest,
  ValueEstimateResponse,
} from '../models/value-estimator.model';

@Injectable({ providedIn: 'root' })
export class ValueEstimatorService {
  /** Search radius in kilometers; the backend accepts 1–50. */
  static readonly SEARCH_RADIUS_KM = 10;

  private readonly http = inject(HttpClient);
  private readonly apiUrl = environment.apiUrl;

  /** Public GET /materials — active materials for the material selector. */
  getMaterials(): Observable<PaginatedResponse<EstimatorMaterial>> {
    const params = new HttpParams().set('per_page', '50');
    return this.http.get<PaginatedResponse<EstimatorMaterial>>(`${this.apiUrl}/materials`, { params });
  }

  /**
   * Public GET /junkshops/nearby — verified Tagum City shops that accept the
   * given material, including their verified, unexpired price records for it.
   * All pages are loaded so the selector shows every compatible shop.
   */
  getJunkshopsAcceptingMaterial(
    location: EstimatorLocation,
    materialId: number,
  ): Observable<PaginatedResponse<EstimatorJunkshop>> {
    const baseParams = new HttpParams()
      .set('latitude', String(location.latitude))
      .set('longitude', String(location.longitude))
      .set('material_id', String(materialId))
      .set('radius_km', String(ValueEstimatorService.SEARCH_RADIUS_KM))
      .set('per_page', '50');
    const url = `${this.apiUrl}/junkshops/nearby`;
    const loadPage = (page: number) => this.http.get<PaginatedResponse<EstimatorJunkshop>>(url, {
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

  /**
   * Public POST /value-estimates — submits the exact body shape expected by
   * the backend ValueEstimateRequest (junkshop_id, material_id, weight_kg).
   */
  createEstimate(request: ValueEstimateRequest): Observable<ValueEstimateResponse> {
    return this.http.post<ValueEstimateResponse>(`${this.apiUrl}/value-estimates`, {
      junkshop_id: request.junkshop_id,
      material_id: request.material_id,
      weight_kg: request.weight_kg,
    });
  }
}
