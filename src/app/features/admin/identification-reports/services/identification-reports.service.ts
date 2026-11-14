import { HttpClient, HttpParams } from '@angular/common/http';
import { inject, Injectable } from '@angular/core';
import { Observable } from 'rxjs';
import { environment } from '../../../../../environments/environment';
import {
  IdentificationReport,
  IdentificationReportStatus,
  IdentificationReportsResponse,
  ReportListFilters,
} from '../models/identification-report.model';

@Injectable({ providedIn: 'root' })
export class IdentificationReportsService {
  private readonly http = inject(HttpClient);
  private readonly apiUrl = `${environment.apiUrl}/admin/identification-reports`;

  getReports(
    page: number,
    perPage: number,
    filters: ReportListFilters = {},
  ): Observable<IdentificationReportsResponse> {
    let params = new HttpParams()
      .set('page', String(page))
      .set('per_page', String(perPage))
      .set('sort', 'created_at')
      .set('direction', filters.direction ?? 'desc');

    if (filters.search) {
      params = params.set('search', filters.search);
    }
    if (filters.status) {
      params = params.set('status', filters.status);
    }
    if (filters.reported_date) {
      params = params.set('reported_date', filters.reported_date);
    }
    if (filters.predicted_material) {
      params = params.set('predicted_material', filters.predicted_material);
    }
    if (filters.correct_material_id) {
      params = params.set('correct_material_id', String(filters.correct_material_id));
    }

    return this.http.get<IdentificationReportsResponse>(this.apiUrl, { params });
  }

  updateStatus(
    id: number,
    status: IdentificationReportStatus,
    adminNotes?: string | null,
  ): Observable<{ message: string; data: IdentificationReport }> {
    const body: { status: IdentificationReportStatus; admin_notes?: string | null } = { status };
    if (adminNotes !== undefined) {
      body.admin_notes = adminNotes;
    }

    return this.http.patch<{ message: string; data: IdentificationReport }>(`${this.apiUrl}/${id}`, body);
  }
}
