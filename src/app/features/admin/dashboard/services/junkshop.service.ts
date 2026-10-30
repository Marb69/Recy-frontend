import { HttpClient, HttpParams } from '@angular/common/http';
import { inject, Injectable } from '@angular/core';
import { JunkshopDashboardResponse } from '../models/api-response.model';
import { environment } from '../../../../../environments/environment';

@Injectable({
  providedIn: 'root',
})
export class JunkshopService {
  private readonly http = inject(HttpClient);
  private readonly apiUrl = `${environment.apiUrl}/admin/junkshops`;

  getDashboardData() {
    const params = new HttpParams()
      .set('per_page', 5)
      .set('is_active', '1')
      .set('is_verified', '1');

    return this.http.get<JunkshopDashboardResponse>(
      this.apiUrl,
      { params },
    );
  }
}
