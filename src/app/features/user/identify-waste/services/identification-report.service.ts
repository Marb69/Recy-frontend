import { HttpClient, HttpParams } from '@angular/common/http';
import { inject, Injectable } from '@angular/core';
import { Observable, map, of, switchMap } from 'rxjs';
import { environment } from '../../../../../environments/environment';
import { PaginatedResponse } from '../../../../shared/models/api-response.model';
import { IdentificationReport, ReportMaterial } from '../models/identification-report.model';

@Injectable({ providedIn: 'root' })
export class IdentificationReportService {
  private readonly http = inject(HttpClient);
  private readonly catalogUrl = `${environment.apiUrl}/materials`;
  private readonly reportsUrl = `${environment.apiUrl}/identification-reports`;

  getCatalog(page = 1, materials: ReportMaterial[] = []): Observable<ReportMaterial[]> {
    const params = new HttpParams().set('per_page', '50').set('page', String(page));
    return this.http.get<PaginatedResponse<ReportMaterial>>(this.catalogUrl, { params }).pipe(
      switchMap((response) => {
        const allMaterials = [...materials, ...(response.data ?? [])];
        const lastPage = response.meta?.last_page ?? page;
        return page < lastPage ? this.getCatalog(page + 1, allMaterials) : of(allMaterials);
      }),
      map((items) => items.filter((material) => Number.isInteger(material.id) && !!material.name)),
    );
  }

  submit(data: { scan_id: number; correct_material_id: number; comments: string | null }): Observable<{ message: string; data: IdentificationReport }> {
    // TEMPORARY DIAGNOSTIC: remove after the report submission root cause is confirmed.
    console.log('STEP 5: API request initiated', { url: this.reportsUrl, method: 'POST', body: data });
    return this.http.post<{ message: string; data: IdentificationReport }>(this.reportsUrl, data);
  }
}
