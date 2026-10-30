import { HttpClient, HttpParams } from '@angular/common/http';
import { Injectable, inject } from '@angular/core';
import { Observable } from 'rxjs';
import { environment } from '../../../../../environments/environment';
import { JunkshopSearchLocation } from '../models/nearby-junkshop.model';

export interface OsrmRouteResponse {
  code: string;
  routes?: Array<{ distance: number; duration: number; geometry: { coordinates: [number, number][] } }>;
}

@Injectable({ providedIn: 'root' })
export class NearbyJunkshopService {
  private readonly http = inject(HttpClient);

  getRoadRoute(start: JunkshopSearchLocation, end: JunkshopSearchLocation): Observable<OsrmRouteResponse> {
    const coordinates = start.longitude + ',' + start.latitude + ';' + end.longitude + ',' + end.latitude;
    return this.http.get<OsrmRouteResponse>('https://router.project-osrm.org/route/v1/driving/' + coordinates, {
      params: new HttpParams().set('overview', 'full').set('geometries', 'geojson').set('steps', 'false'),
    });
  }
}
