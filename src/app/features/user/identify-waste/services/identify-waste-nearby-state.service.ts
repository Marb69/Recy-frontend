import { HttpErrorResponse } from '@angular/common/http';
import { Injectable, inject, signal } from '@angular/core';
import { Subscription } from 'rxjs';
import { FindJunkshopService } from '../../find-junkshop/services/find-junkshop.service';
import { JunkshopSearchLocation } from '../../find-junkshop/models/junkshop.model';
import { IdentificationResult } from '../models/identification-result.model';
import { IdentifyJunkshop } from '../models/nearby-junkshop.model';

@Injectable({ providedIn: 'root' })
export class IdentifyWasteNearbyStateService {
  private readonly api = inject(FindJunkshopService);
  private request?: Subscription;
  private activeMaterialId: number | null = null;
  private identifyReturnScrollPosition: number | null = null;
  private hasPendingIdentifyReturn = false;

  readonly result = signal<IdentificationResult | null>(null);
  readonly shops = signal<IdentifyJunkshop[]>([]);
  readonly location = signal<JunkshopSearchLocation | null>(null);
  readonly nearbyLoading = signal(false);
  readonly nearbyError = signal<string | null>(null);
  readonly nearbySearched = signal(false);
  readonly locationError = signal(false);
  readonly locationMessage = signal<string | null>(null);
  readonly manualLocation = signal('');

  setResult(result: IdentificationResult | null): void {
    this.result.set(result);
  }

  saveIdentifyReturnScrollPosition(position: number | null): void {
    this.hasPendingIdentifyReturn = true;
    this.identifyReturnScrollPosition = position !== null && Number.isFinite(position) && position >= 0
      ? position
      : null;
  }

  consumeIdentifyReturnScrollPosition(): number | null | undefined {
    if (!this.hasPendingIdentifyReturn) return undefined;
    this.hasPendingIdentifyReturn = false;
    const position = this.identifyReturnScrollPosition;
    this.identifyReturnScrollPosition = null;
    return position;
  }

  searchForMaterial(materialId: number): void {
    if (!Number.isInteger(materialId) || materialId <= 0) return;
    if (this.activeMaterialId === materialId && (this.nearbyLoading() || this.nearbySearched())) return;

    this.activeMaterialId = materialId;
    const currentLocation = this.location();
    if (currentLocation) {
      this.loadNearbyShops(currentLocation, materialId);
      return;
    }

    if (this.locationError()) return;
    this.locateUser();
  }

  retry(materialId: number): void {
    this.activeMaterialId = null;
    this.nearbyError.set(null);
    this.locationError.set(false);
    this.locationMessage.set(null);
    const currentLocation = this.location();
    if (currentLocation) {
      this.loadNearbyShops(currentLocation, materialId);
    } else {
      this.searchForMaterial(materialId);
    }
  }

  applyManualLocation(input: string): void {
    this.manualLocation.set(input);
    const location = this.parseLocationInput(input);
    if (!location) {
      this.locationError.set(true);
      this.locationMessage.set('Enter a valid location — paste a Google Maps link or a “latitude, longitude” pair.');
      return;
    }
    if (!this.isWithinTagumServiceArea(location)) {
      this.location.set(null);
      this.shops.set([]);
      this.nearbySearched.set(false);
      this.locationError.set(true);
      this.locationMessage.set('Nearby junkshops are currently supported only in the Tagum City area.');
      return;
    }

    this.location.set(location);
    this.locationError.set(false);
    this.locationMessage.set('Using the location you entered.');
    const materialId = this.result()?.matched_material?.id;
    if (materialId) {
      this.activeMaterialId = materialId;
      this.loadNearbyShops(location, materialId);
    }
  }

  clearNearby(): void {
    this.request?.unsubscribe();
    this.request = undefined;
    this.activeMaterialId = null;
    this.identifyReturnScrollPosition = null;
    this.hasPendingIdentifyReturn = false;
    this.shops.set([]);
    this.location.set(null);
    this.nearbyLoading.set(false);
    this.nearbyError.set(null);
    this.nearbySearched.set(false);
    this.locationError.set(false);
    this.locationMessage.set(null);
    this.manualLocation.set('');
  }

  reset(): void {
    this.clearNearby();
    this.result.set(null);
  }

  private locateUser(): void {
    if (typeof navigator === 'undefined' || !navigator.geolocation) {
      this.locationError.set(true);
      this.locationMessage.set('Location is unavailable in this browser. Paste a location below to continue.');
      return;
    }

    this.nearbyLoading.set(true);
    this.locationError.set(false);
    this.locationMessage.set('Finding your location…');
    navigator.geolocation.getCurrentPosition(
      ({ coords }) => {
        const location = { latitude: coords.latitude, longitude: coords.longitude };
        if (!this.isWithinTagumServiceArea(location)) {
          this.nearbyLoading.set(false);
          this.locationError.set(true);
          this.locationMessage.set('Nearby junkshops are currently supported only in the Tagum City area. Paste a Tagum City location below.');
          return;
        }
        this.location.set(location);
        this.locationError.set(false);
        this.locationMessage.set(null);
        const materialId = this.result()?.matched_material?.id;
        if (materialId) {
          this.activeMaterialId = materialId;
          this.loadNearbyShops(location, materialId);
        } else {
          this.nearbyLoading.set(false);
        }
      },
      (error) => {
        this.nearbyLoading.set(false);
        this.locationError.set(true);
        this.locationMessage.set(error.code === error.PERMISSION_DENIED
          ? 'Location permission was denied. Paste a location below to find nearby shops.'
          : error.code === error.POSITION_UNAVAILABLE
            ? 'Your location could not be determined. Paste a location below to continue.'
            : error.code === error.TIMEOUT
              ? 'Location request timed out. Paste a location below to continue.'
              : 'Could not get your location. Paste a location below to continue.');
      },
      { enableHighAccuracy: true, timeout: 12000, maximumAge: 60000 },
    );
  }

  private loadNearbyShops(location: JunkshopSearchLocation, materialId: number): void {
    this.request?.unsubscribe();
    this.activeMaterialId = materialId;
    this.nearbyLoading.set(true);
    this.nearbyError.set(null);
    this.nearbySearched.set(true);
    this.request = this.api.getNearbyJunkshops(location, materialId).subscribe({
      next: (response) => {
        const shops = (Array.isArray(response.data) ? response.data : []).filter((shop) =>
          shop.city?.trim().toLocaleLowerCase() === 'tagum city'
          && shop.accepted_materials?.some((material) => material.id === materialId),
        );
        shops.sort((left, right) => this.distanceFor(left, location) - this.distanceFor(right, location));
        this.shops.set(shops);
        this.nearbyLoading.set(false);
      },
      error: (error: unknown) => {
        this.shops.set([]);
        this.nearbyError.set(error instanceof HttpErrorResponse && error.status === 0
          ? 'Could not reach the RecycLens API. Check your connection and try again.'
          : error instanceof HttpErrorResponse && typeof error.error?.message === 'string'
            ? error.error.message
            : 'Nearby junkshops could not be loaded. Please try again.');
        this.nearbyLoading.set(false);
      },
    });
  }

  private parseLocationInput(input: string): JunkshopSearchLocation | null {
    const value = input.trim();
    const match = value.match(/@(-?\d+(?:\.\d+)?),(-?\d+(?:\.\d+)?)/)
      ?? value.match(/^(-?\d+(?:\.\d+)?)\s*,\s*(-?\d+(?:\.\d+)?)$/);
    if (!match) return null;
    const location = { latitude: Number(match[1]), longitude: Number(match[2]) };
    return Number.isFinite(location.latitude) && Number.isFinite(location.longitude)
      && location.latitude >= -90 && location.latitude <= 90
      && location.longitude >= -180 && location.longitude <= 180
      ? location
      : null;
  }

  private distanceFor(shop: IdentifyJunkshop, location: JunkshopSearchLocation): number {
    const reportedDistance = shop.distance_km === null || shop.distance_km === undefined ? Number.NaN : Number(shop.distance_km);
    if (Number.isFinite(reportedDistance)) return reportedDistance;
    const latitude = Number(shop.latitude);
    const longitude = Number(shop.longitude);
    if (!Number.isFinite(latitude) || !Number.isFinite(longitude)) return Number.POSITIVE_INFINITY;
    const radians = Math.PI / 180;
    const deltaLatitude = (latitude - location.latitude) * radians;
    const deltaLongitude = (longitude - location.longitude) * radians;
    const a = Math.sin(deltaLatitude / 2) ** 2
      + Math.cos(location.latitude * radians) * Math.cos(latitude * radians) * Math.sin(deltaLongitude / 2) ** 2;
    return 6371 * 2 * Math.atan2(Math.sqrt(a), Math.sqrt(1 - a));
  }

  private isWithinTagumServiceArea(location: JunkshopSearchLocation): boolean {
    const center = { latitude: 7.448, longitude: 125.804 };
    const radians = Math.PI / 180;
    const deltaLatitude = (location.latitude - center.latitude) * radians;
    const deltaLongitude = (location.longitude - center.longitude) * radians;
    const a = Math.sin(deltaLatitude / 2) ** 2
      + Math.cos(center.latitude * radians) * Math.cos(location.latitude * radians) * Math.sin(deltaLongitude / 2) ** 2;
    return 6371 * 2 * Math.atan2(Math.sqrt(a), Math.sqrt(1 - a)) <= 20;
  }
}
