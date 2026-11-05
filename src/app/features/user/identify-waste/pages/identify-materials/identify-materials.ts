import { ChangeDetectorRef, Component, ElementRef, OnDestroy, ViewChild, inject } from '@angular/core';
import { CurrencyPipe, DatePipe, DecimalPipe } from '@angular/common';
import { HttpErrorResponse } from '@angular/common/http';
import { Subscription, finalize } from 'rxjs';
import { RouterLink } from '@angular/router';
import { CameraComponent } from '../../../../../shared/components/camera/camera.component';
import { IdentificationErrorResponse, IdentificationResult, IdentifiedMaterial } from '../../models/identification-result.model';
import { IdentifyWasteService } from '../../services/identify-waste.service';
import { FindJunkshopService } from '../../../find-junkshop/services/find-junkshop.service';
import { IdentifyJunkshop, JunkshopSearchLocation, NearbyJunkshopPrice } from '../../models/nearby-junkshop.model';
import { RouteMapModal } from '../../components/route-map-modal/route-map-modal';

@Component({
  selector: 'app-identify-materials',
  imports: [RouterLink, CameraComponent, DecimalPipe, CurrencyPipe, DatePipe, RouteMapModal],
  templateUrl: './identify-materials.html',
  styleUrl: './identify-materials.css',
})
export class IdentifyMaterials implements OnDestroy {
  @ViewChild('fileInput') private fileInput?: ElementRef<HTMLInputElement>;

  private readonly identifyWaste = inject(IdentifyWasteService);
  private readonly changeDetector = inject(ChangeDetectorRef);
  private readonly nearbyApi = inject(FindJunkshopService);
  private identifyRequest?: Subscription;
  private nearbyRequest?: Subscription;
  private searchLocation: JunkshopSearchLocation | null = null;
  uploadedFile: File | null = null;
  uploadPreviewUrl: string | null = null;
  uploadError: string | null = null;
  identificationMessage: string | null = null;
  result: IdentificationResult | null = null;
  identifying = false;
  isDraggingFile = false;
  nearbyShops: IdentifyJunkshop[] = [];
  nearbyLoading = false;
  nearbyError: string | null = null;
  nearbySearched = false;
  nearbyLocationMessage: string | null = null;
  manualLocation = '';
  selectedShopId: number | null = null;
  routeModalOpen = false;
  /** Set when the matched material image fails to load. */
  matchedImageBroken = false;

  onImageCaptured(file: File) {
    this.validateAndSet(file);
  }

  onFileSelected(event: Event) {
    const input = event.target as HTMLInputElement;
    if (input.files && input.files[0]) {
      this.validateAndSet(input.files[0]);
    }
    input.value = '';
  }

  onFileDrop(event: DragEvent) {
    event.preventDefault();
    this.isDraggingFile = false;
    const file = event.dataTransfer?.files?.[0];
    if (file) this.validateAndSet(file);
  }

  onDragOver(event: DragEvent) {
    event.preventDefault();
    this.isDraggingFile = true;
  }

  onDragLeave(event: DragEvent) {
    if (!(event.currentTarget as HTMLElement).contains(event.relatedTarget as Node | null)) {
      this.isDraggingFile = false;
    }
  }

  validateAndSet(file: File) {
    // Do not cancel an in-flight request: the server may still finish it, and
    // allowing another scan here could create overlapping identify requests.
    if (this.identifying) {
      this.uploadError = 'Please wait for the current identification to finish before changing the image.';
      return;
    }

    this.uploadError = null;
    this.identificationMessage = null;
    const allowed = ['image/jpeg', 'image/png', 'image/webp'];
    if (!allowed.includes(file.type)) {
      this.uploadError = 'Only JPG, PNG, WEBP allowed.';
      return;
    }
    if (file.size > 5 * 1024 * 1024) {
      this.uploadError = 'Max 5 MB.';
      return;
    }
    if (this.uploadPreviewUrl) URL.revokeObjectURL(this.uploadPreviewUrl);
    this.result = null;
    this.matchedImageBroken = false;
    this.resetNearby();
    this.uploadedFile = file;
    this.uploadPreviewUrl = URL.createObjectURL(file);
  }

  identify() {
    if (!this.uploadedFile || this.identifying || this.identifyRequest?.closed === false) return;
    this.identifying = true;
    this.uploadError = null;
    this.identificationMessage = null;
    this.identifyRequest = this.identifyWaste.identify(this.uploadedFile)
      .pipe(finalize(() => {
        this.identifying = false;
        this.changeDetector.markForCheck();
      }))
      .subscribe({
        next: (response) => {
          this.identificationMessage = response.message ?? null;
          // The backend already resolved the catalog match (or returned
          // candidates for confirmation), so the result is used as-is.
          this.result = response.data;
          this.matchedImageBroken = false;
          // Nearby shops are no longer auto-triggered: the browser permission
          // prompt now only fires from an explicit "Use my location" click.
        },
        error: (error: unknown) => {
          const httpError = error instanceof HttpErrorResponse ? error : null;
          const payload = httpError?.error && typeof httpError.error === 'object'
            ? httpError.error as IdentificationErrorResponse
            : null;
          this.uploadError = payload?.errors?.['image']?.[0]
            || (httpError?.status === 0
              ? 'Could not reach the identification service. Check your connection and try again.'
              : httpError?.status === 502 || httpError?.status === 504
                ? 'The image identification service is temporarily unavailable. Please try again.'
                : '')
            || payload?.message
            || (error instanceof Error ? error.message : '')
            || 'Could not identify this image. Please try again.';
        },
      });
  }

  clearUpload() {
    if (this.identifying) {
      this.uploadError = 'Please wait for the current identification to finish before removing the image.';
      return;
    }
    this.identifyRequest?.unsubscribe();
    this.identifying = false;
    this.uploadedFile = null;
    if (this.uploadPreviewUrl) URL.revokeObjectURL(this.uploadPreviewUrl);
    this.uploadPreviewUrl = null;
    this.uploadError = null;
    this.identificationMessage = null;
    this.result = null;
    this.matchedImageBroken = false;
    this.resetNearby();
    if (this.fileInput) this.fileInput.nativeElement.value = '';
  }

  /**
   * Applies the guidance of a confirmed candidate when several active catalog
   * materials matched the scan, so no ambiguous match is picked arbitrarily.
   */
  selectCandidate(candidate: IdentifiedMaterial): void {
    if (!this.result) return;
    this.result = {
      ...this.result,
      matched_material: candidate,
      reuse_suggestions: candidate.reuse_suggestions ?? [],
      disposal_guidance: candidate.disposal_guidance ?? [],
      safety_warnings: candidate.safety_warnings ?? [],
      catalog_candidates: [],
    };
    this.matchedImageBroken = false;
    this.resetNearby();
    this.changeDetector.markForCheck();
  }

  /** Returns to the candidate picker, dropping the confirmed match. */
  clearMaterialMatch(): void {
    if (!this.result) return;
    this.result = { ...this.result, matched_material: null };
    this.matchedImageBroken = false;
    this.resetNearby();
    this.changeDetector.markForCheck();
  }

  /** True when any guidance list holds at least one entry. */
  hasGuidance(): boolean {
    const result = this.result;
    if (!result) return false;
    return result.reuse_suggestions.length > 0
      || result.disposal_guidance.length > 0
      || result.safety_warnings.length > 0;
  }

  /** Falls back to the placeholder when the matched material image fails. */
  onMatchedImageError(): void {
    this.matchedImageBroken = true;
  }


  useCurrentLocation(): void {
    this.nearbyLocationMessage = null;
    if (typeof navigator === 'undefined' || !navigator.geolocation) {
      this.nearbyLocationMessage = 'Location is unavailable in this browser. Paste a location below to continue.';
      return;
    }
    this.nearbyLoading = true;
    navigator.geolocation.getCurrentPosition(
      ({ coords }) => {
        this.applyNearbyLocation({ latitude: coords.latitude, longitude: coords.longitude });
      },
      (error) => {
        this.nearbyLoading = false;
        this.nearbyLocationMessage = error.code === error.PERMISSION_DENIED
          ? 'Location permission was denied. Paste a location below to find nearby shops.'
          : error.code === error.POSITION_UNAVAILABLE
            ? 'Your location could not be determined. Paste a location below to continue.'
            : error.code === error.TIMEOUT
              ? 'Location request timed out. Try again or paste a location below.'
              : 'Could not get your location. Paste a location below to continue.';
      },
      { enableHighAccuracy: true, timeout: 12000, maximumAge: 60000 },
    );
  }

  applyManualLocation(): void {
    const parsed = this.parseLocationInput(this.manualLocation);
    if (!parsed) {
      this.nearbyLocationMessage = 'Enter a valid location — paste a Google Maps link or a “latitude, longitude” pair.';
      return;
    }
    this.applyNearbyLocation(parsed);
  }

  /**
   * Accepts a Google Maps share link (coordinates appear as `@lat,lng`) or a plain
   * `latitude, longitude` pair, so residents never have to look up raw coordinates.
   */
  private parseLocationInput(input: string): JunkshopSearchLocation | null {
    const value = (input ?? '').trim();
    if (!value) return null;
    const match = value.match(/@(-?\d+(?:\.\d+)?),(-?\d+(?:\.\d+)?)/) ?? value.match(/^(-?\d+(?:\.\d+)?)\s*,\s*(-?\d+(?:\.\d+)?)$/);
    if (!match) return null;
    const latitude = Number(match[1]);
    const longitude = Number(match[2]);
    if (!Number.isFinite(latitude) || !Number.isFinite(longitude)
      || latitude < -90 || latitude > 90 || longitude < -180 || longitude > 180) {
      return null;
    }
    return { latitude, longitude };
  }

  retryNearby(): void {
    if (this.searchLocation && this.result?.matched_material?.id) {
      this.loadNearbyShops(this.searchLocation, this.result.matched_material.id);
    } else {
      this.useCurrentLocation();
    }
  }

  openRoute(shop: IdentifyJunkshop): void {
    if (!this.searchLocation) return;
    this.selectedShopId = shop.id;
    this.routeModalOpen = true;
  }

  trackShop(_index: number, shop: IdentifyJunkshop): number { return shop.id; }

  get routeStartLocation(): JunkshopSearchLocation | null { return this.searchLocation; }

  verifiedPrices(shop: IdentifyJunkshop) {
    const materialId = this.result?.matched_material?.id;
    return (shop.prices ?? []).filter((price) => price.material_id === materialId && price.is_verified);
  }

  /** True when a verified price's validity window has already passed. */
  priceExpired(price: NearbyJunkshopPrice): boolean {
    if (!price.valid_until) return false;
    const expiry = Date.parse(price.valid_until);
    return Number.isFinite(expiry) && expiry < Date.now();
  }

  /** Deep-link to Google Maps turn-by-turn directions for this shop, or null when coordinates are missing. */
  mapsUrl(shop: IdentifyJunkshop): string | null {
    if (shop.latitude === null || shop.longitude === null) return null;
    const latitude = Number(shop.latitude);
    const longitude = Number(shop.longitude);
    if (!Number.isFinite(latitude) || !Number.isFinite(longitude)) return null;
    return `https://www.google.com/maps/dir/?api=1&destination=${latitude},${longitude}`;
  }

  /** `tel:` href with formatting stripped so phone apps recognize the number; null when absent. */
  telHref(phone: string | null): string | null {
    if (!phone || !phone.trim()) return null;
    return 'tel:' + phone.replace(/[^\d+]/g, '');
  }

  /** Clicking the drop zone body opens the file picker; clicks on its controls are left alone. */
  onZoneClick(event: MouseEvent): void {
    const target = event.target as HTMLElement | null;
    if (target?.closest('button, label, input, a, app-camera')) return;
    this.fileInput?.nativeElement.click();
  }

  private applyNearbyLocation(location: JunkshopSearchLocation): void {
    this.nearbyLoading = false;
    if (!this.isWithinTagumServiceArea(location)) {
      this.nearbyRequest?.unsubscribe();
      this.searchLocation = null;
      this.nearbyShops = [];
      this.nearbySearched = false;
      this.nearbyError = null;
      this.nearbyLocationMessage = 'Nearby junkshops are currently supported only in the Tagum City area. No Tagum listings are shown for this location.';
      return;
    }
    this.searchLocation = location;
    this.nearbyLocationMessage = null;
    const materialId = this.result?.matched_material?.id;
    if (materialId) this.loadNearbyShops(location, materialId);
  }

  private loadNearbyShops(location: JunkshopSearchLocation, materialId: number): void {
    this.nearbyRequest?.unsubscribe();
    this.nearbyLoading = true;
    this.nearbyError = null;
    this.nearbySearched = true;
    this.nearbyRequest = this.nearbyApi.getNearbyJunkshops(location, materialId).subscribe({
      next: (response) => {
        const shops = (Array.isArray(response.data) ? response.data : []).filter((shop) =>
          shop.city?.trim().toLocaleLowerCase() === 'tagum city'
          && shop.accepted_materials?.some((material) => material.id === materialId),
        );
        shops.sort((left, right) => this.distanceFor(left, location) - this.distanceFor(right, location));
        this.nearbyShops = shops;
        this.nearbyLoading = false;
        this.changeDetector.markForCheck();
      },
      error: (error: unknown) => {
        this.nearbyShops = [];
        this.nearbyError = error instanceof HttpErrorResponse && error.status === 0
          ? 'Could not reach the RecycLens API. Check your connection and try again.'
          : error instanceof HttpErrorResponse && typeof error.error?.message === 'string'
            ? error.error.message
            : 'Nearby junkshops could not be loaded. Please try again.';
        this.nearbyLoading = false;
        this.changeDetector.markForCheck();
      },
    });
  }

  private distanceFor(shop: IdentifyJunkshop, location: JunkshopSearchLocation): number {
    const distance = shop.distance_km === null || shop.distance_km === undefined ? Number.NaN : Number(shop.distance_km);
    if (Number.isFinite(distance)) return distance;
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

  private resetNearby(): void {
    this.nearbyRequest?.unsubscribe();
    this.searchLocation = null;
    this.nearbyShops = [];
    this.nearbyLoading = false;
    this.nearbyError = null;
    this.nearbySearched = false;
    this.nearbyLocationMessage = null;
    this.manualLocation = '';
    this.selectedShopId = null;
    this.routeModalOpen = false;
  }

  ngOnDestroy(): void {
    this.identifyRequest?.unsubscribe();
    this.nearbyRequest?.unsubscribe();
    if (this.uploadPreviewUrl) URL.revokeObjectURL(this.uploadPreviewUrl);
  }
}
