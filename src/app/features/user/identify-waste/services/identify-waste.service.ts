import { HttpClient } from '@angular/common/http';
import { Injectable, inject } from '@angular/core';
import { Observable, map } from 'rxjs';
import { environment } from '../../../../../environments/environment';
import { IdentificationResponse } from '../models/identification-result.model';

@Injectable({ providedIn: 'root' })
export class IdentifyWasteService {
  private readonly http = inject(HttpClient);
  private readonly apiUrl = `${environment.apiUrl}/scans/identify`;

  identify(image: File): Observable<IdentificationResponse> {
    const body = new FormData();
    body.append('image', image, image.name);
    body.append('identification_source', 'mobilenet_v4');

    return this.http.post<IdentificationResponse>(this.apiUrl, body).pipe(
      map((response) => {
        const identification = response?.data?.identification;
        const validName = typeof identification?.name === 'string' || identification?.name === null;
        const validConfidence = typeof identification?.confidence === 'number' || identification?.confidence === null;
        if (
          !response?.data
          || response.data.status !== 'completed'
          || !identification
          || !validName
          || !validConfidence
          || typeof identification.is_uncertain !== 'boolean'
          || !Array.isArray(response.data.reuse_suggestions)
          || !Array.isArray(response.data.disposal_guidance)
          || !Array.isArray(response.data.safety_warnings)
          || !Array.isArray(response.data.catalog_candidates)
        ) {
          throw new Error('The identification response was incomplete. Please try again.');
        }
        return response;
      }),
    );
  }
}
