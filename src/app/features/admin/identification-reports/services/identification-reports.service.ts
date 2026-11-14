import { HttpClient, HttpParams } from '@angular/common/http';
import { inject, Injectable } from '@angular/core';
import { Observable } from 'rxjs';
import { environment } from '../../../../../environments/environment';
import { PaginatedResponse } from '../../../../shared/models/api-response.model';
import { IdentificationReport, IdentificationReportStatus } from '../models/identification-report.model';

@Injectable({ providedIn: 'root' })
export class IdentificationReportsService {
  private readonly http = inject(HttpClient);
  private readonly apiUrl = `${environment.apiUrl}/admin/identification-reports`;

  getReports(page: number, perPage: number): Observable<PaginatedResponse<IdentificationReport>> {
    const params = new HttpParams().set('page', String(page)).set('per_page', String(perPage));
    return this.http.get<PaginatedResponse<IdentificationReport>>(this.apiUrl, { params });
  }

  updateStatus(id: number, status: IdentificationReportStatus): Observable<{ data: IdentificationReport }> {
    return this.http.patch<{ data: IdentificationReport }>(`${this.apiUrl}/${id}`, { status });
  }
}
