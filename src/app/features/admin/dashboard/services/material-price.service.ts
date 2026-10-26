import { HttpClient, HttpParams } from '@angular/common/http';
import { inject, Injectable } from '@angular/core';
import { environment } from '../../../../../environments/environment';
import { PaginatedResponse } from '../models/api-response.model';
import { MaterialPrice } from '../models/material-price.model';

@Injectable({
  providedIn: 'root',
})
export class MaterialPriceService {
  private readonly http = inject(HttpClient);
  private readonly apiUrl = `${environment.apiUrl}/admin/material-prices`;

  getRecent() {
    const params = new HttpParams().set('per_page', 5);

    return this.http.get<PaginatedResponse<MaterialPrice>>(this.apiUrl, { params });
  }
}
