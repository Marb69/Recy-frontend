import { ChangeDetectorRef, Component, ElementRef, OnDestroy, ViewChild, inject } from '@angular/core';
import { CurrencyPipe, DatePipe, DecimalPipe } from '@angular/common';
import { HttpErrorResponse } from '@angular/common/http';
import { Subscription, finalize } from 'rxjs';
import { RouterLink } from '@angular/router';
import { CameraComponent } from '../../../../../shared/components/camera/camera.component';
import { IdentificationErrorResponse, IdentificationResult } from '../../models/identification-result.model';
import { IdentifyWasteService } from '../../services/identify-waste.service';
import { FindJunkshopService } from '../../../find-junkshop/services/find-junkshop.service';
import { IdentifyJunkshop, JunkshopSearchLocation, NearbyJunkshopPrice } from '../../models/nearby-junkshop.model';
import { RouteMapModal } from '../../components/route-map-modal/route-map-modal';
import { MaterialCatalogMatcher } from '../../services/material-catalog-matcher';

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
  private catalogRequest?: Subscription;
  private nearbyRequest?: Subscription;
  private readonly materialMatcher = new MaterialCatalogMatcher();
  private suggestedCatalogSlug: string | null = null;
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
  catalogMatching = false;
  catalogMatchError: string | null = null;
  manualLocation = '';
  selectedShopId: number | null = null;
  routeModalOpen = false;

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
    this.uploadError = null;
    this.identificationMessage = null;
    this.identifyRequest?.unsubscribe();
    this.identifying = false;
    this.catalogRequest?.unsubscribe();
    this.catalogMatching = false;
    this.catalogMatchError = null;
    this.suggestedCatalogSlug = null;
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
    this.resetNearby();
    this.uploadedFile = file;
    this.uploadPreviewUrl = URL.createObjectURL(file);
  }

  identify() {
    if (!this.uploadedFile || this.identifying) return;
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
          this.resolveCatalogMatch(response.data);
          // Nearby shops are no longer auto-triggered: the browser permission
          // prompt now only fires from an explicit "Use my location" click.
        },
        error: (error: unknown) => {
          const payload = error instanceof HttpErrorResponse
            ? error.error as IdentificationErrorResponse | null
            : null;
          this.uploadError = payload?.errors?.['image']?.[0]
            || payload?.message
            || (error instanceof Error ? error.message : '')
            || 'Could not identify this image. Please try again.';
        },
      });
  }

  clearUpload() {
    this.identifyRequest?.unsubscribe();
    this.catalogRequest?.unsubscribe();
    this.identifying = false;
    this.catalogMatching = false;
    this.catalogMatchError = null;
    this.suggestedCatalogSlug = null;
    this.uploadedFile = null;
    if (this.uploadPreviewUrl) URL.revokeObjectURL(this.uploadPreviewUrl);
    this.uploadPreviewUrl = null;
    this.uploadError = null;
    this.identificationMessage = null;
    this.result = null;
    this.resetNearby();
    if (this.fileInput) this.fileInput.nativeElement.value = '';
  }

  retryCatalogMatch(): void {
    if (this.result) this.resolveCatalogMatch(this.result, this.suggestedCatalogSlug);
  }

  private resolveCatalogMatch(
    result: IdentificationResult,
    suggestedSlug: string | null = result.matched_material?.slug ?? null,
  ): void {
    this.catalogRequest?.unsubscribe();
    this.suggestedCatalogSlug = suggestedSlug;
    this.result = { ...result, matched_material: null };
    this.catalogMatching = true;
    this.catalogMatchError = null;
    this.nearbyRequest?.unsubscribe();
    this.nearbyShops = [];
    this.nearbyLoading = false;
    this.nearbySearched = false;
    this.nearbyError = null;
    this.nearbyLocationMessage = null;

    this.catalogRequest = this.nearbyApi.getAllMaterials().subscribe({
      next: (catalog) => {
        if (!this.result || this.result.id !== result.id) return;
        const match = this.materialMatcher.match(
          result.identification,
          catalog,
          suggestedSlug,
        );
        this.result = {
          ...result,
          matched_material: match
            ? {
                ...match,
                is_active: match.is_active ?? true,
                description: null,
                recyclability: null,
                created_at: null,
                updated_at: null,
              }
            : null,
        };
        this.catalogMatching = false;
        this.changeDetector.markForCheck();
      },
      error: () => {
        if (!this.result || this.result.id !== result.id) return;
        this.result = { ...result, matched_material: null };
        this.catalogMatching = false;
        this.catalogMatchError = 'The active material catalog could not be loaded. Your prediction is shown above, but junkshops cannot be searched until the catalog is available.';
        this.changeDetector.markForCheck();
      },
    });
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
          shop.is_verified === true
          && shop.city?.trim().toLocaleLowerCase() === 'tagum city'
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
    this.catalogRequest?.unsubscribe();
    this.nearbyRequest?.unsubscribe();
    if (this.uploadPreviewUrl) URL.revokeObjectURL(this.uploadPreviewUrl);
  }
}
