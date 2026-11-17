import { DOCUMENT } from '@angular/common';
import { Injectable, inject } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Router } from '@angular/router';
import { firstValueFrom } from 'rxjs';
import { environment } from '../../../environments/environment';

export type LocationFailure = 'permission-denied' | 'unavailable' | 'timeout' | 'inaccurate' | 'restricted' | 'verification' | 'unauthorized';

export class LocationAccessError extends Error {
  constructor(readonly reason: LocationFailure) {
    super(reason);
  }
}

interface VerificationResponse {
  authorized: boolean;
  expires_at: string | null;
  expires_in_seconds?: number;
  admin_exemption?: boolean;
}

interface Coordinates {
  latitude: number;
  longitude: number;
  accuracy: number;
}

@Injectable({ providedIn: 'root' })
export class LocationService {
  private readonly http = inject(HttpClient);
  private readonly document = inject(DOCUMENT);
  private readonly router = inject(Router);
  private readonly endpoint = `${environment.apiUrl}/location/verify`;
  private expiresAt = 0;
  private latest: Coordinates | null = null;
  private watchId: number | null = null;
  private renewalTimer: number | null = null;
  private verifying = false;

  async verify(): Promise<void> {
    this.expiresAt = 0;
    const position = await this.readPosition();
    const coords = this.toCoordinates(position);
    this.latest = coords;

    try {
      const result = await firstValueFrom(this.http.post<VerificationResponse>(this.endpoint, coords, { withCredentials: true }));
      if (!result.authorized) throw new LocationAccessError('verification');
      this.expiresAt = result.expires_at ? Date.parse(result.expires_at) : Date.now() + 300_000;
      this.startMonitoring();
    } catch (error: any) {
      if (error instanceof LocationAccessError) throw error;
      if (error?.status === 401 || error?.status === 419) throw new LocationAccessError('unauthorized');
      if (error?.error?.code === 'TAGUM_LOCATION_RESTRICTED') throw new LocationAccessError('restricted');
      if (error?.error?.reason === 'inaccurate') throw new LocationAccessError('inaccurate');
      if (error?.status === 403 && error?.error?.code === 'TAGUM_LOCATION_REQUIRED') throw new LocationAccessError('verification');
      throw new LocationAccessError('verification');
    }
  }

  hasFreshAuthorization(): boolean {
    return this.expiresAt > Date.now() + 15_000;
  }

  stopMonitoring(): void {
    if (this.watchId !== null) this.document.defaultView?.navigator.geolocation?.clearWatch(this.watchId);
    if (this.renewalTimer !== null) this.document.defaultView?.clearTimeout(this.renewalTimer);
    this.document.removeEventListener('visibilitychange', this.onVisibilityChange);
    this.watchId = null;
    this.renewalTimer = null;
    this.expiresAt = 0;
    this.latest = null;
  }

  private readPosition(): Promise<GeolocationPosition> {
    if (!this.document.defaultView?.navigator.geolocation) return Promise.reject(new LocationAccessError('unavailable'));
    return new Promise((resolve, reject) => {
      this.document.defaultView!.navigator.geolocation.getCurrentPosition(
        resolve,
        (error) => reject(new LocationAccessError(error.code === 1 ? 'permission-denied' : error.code === 3 ? 'timeout' : 'unavailable')),
        { enableHighAccuracy: true, timeout: 15_000, maximumAge: 0 },
      );
    });
  }

  private toCoordinates(position: GeolocationPosition): Coordinates {
    return { latitude: position.coords.latitude, longitude: position.coords.longitude, accuracy: position.coords.accuracy };
  }

  private startMonitoring(): void {
    const geolocation = this.document.defaultView?.navigator.geolocation;
    if (!geolocation) return;
    if (this.watchId === null) {
      this.watchId = geolocation.watchPosition(
        (position) => {
          const next = this.toCoordinates(position);
          if (this.latest && this.distanceMeters(this.latest, next) >= 25) {
            this.latest = next;
            void this.recheckAndRedirect();
          }
        },
        (error) => {
          this.stopMonitoring();
          const reason = error.code === 1 ? 'permission-denied' : error.code === 3 ? 'timeout' : 'unavailable';
          void this.router.navigateByUrl(`/location-required?reason=${reason}`);
        },
        { enableHighAccuracy: true, maximumAge: 0, timeout: 20_000 },
      );
      this.document.addEventListener('visibilitychange', this.onVisibilityChange);
    }
    this.scheduleRenewal();
  }

  private readonly onVisibilityChange = (): void => {
    if (!this.document.hidden) void this.recheckAndRedirect();
  };

  private scheduleRenewal(): void {
    const view = this.document.defaultView;
    if (!view) return;
    if (this.renewalTimer !== null) view.clearTimeout(this.renewalTimer);
    const delay = Math.max(1_000, this.expiresAt - Date.now() - 60_000);
    this.renewalTimer = view.setTimeout(() => void this.recheckAndRedirect(), delay);
  }

  private async recheckAndRedirect(): Promise<void> {
    if (this.verifying || this.document.hidden) return;
    this.verifying = true;
    try {
      await this.verify();
    } catch (error) {
      const reason = error instanceof LocationAccessError ? error.reason : 'verification';
      if (reason === 'unauthorized') {
        await this.router.navigateByUrl('/login');
        return;
      }
      await this.router.navigateByUrl(reason === 'restricted' ? '/location-restricted' : `/location-required?reason=${reason}`);
    } finally {
      this.verifying = false;
    }
  }

  private distanceMeters(a: Coordinates, b: Coordinates): number {
    const radians = (degrees: number) => degrees * Math.PI / 180;
    const dLat = radians(b.latitude - a.latitude);
    const dLon = radians(b.longitude - a.longitude);
    const value = Math.sin(dLat / 2) ** 2 + Math.cos(radians(a.latitude)) * Math.cos(radians(b.latitude)) * Math.sin(dLon / 2) ** 2;
    return 6_371_000 * 2 * Math.atan2(Math.sqrt(value), Math.sqrt(1 - value));
  }
}
