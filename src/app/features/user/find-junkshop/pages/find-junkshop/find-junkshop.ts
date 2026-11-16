import { HttpErrorResponse } from '@angular/common/http';
import { Component, DestroyRef, OnDestroy, OnInit, ViewChild, computed, inject, signal } from '@angular/core';
import { RouterLink } from '@angular/router';
import { Subscription } from 'rxjs';
import { takeUntilDestroyed } from '@angular/core/rxjs-interop';
import { JunkshopMap } from '../../components/junkshop-map/junkshop-map';
import { Junkshop, JunkshopMaterial, JunkshopSearchLocation, MaterialPrice } from '../../models/junkshop.model';
import { FindJunkshopService } from '../../services/find-junkshop.service';
import { RealtimeBroadcastService } from '../../../../../core/realtime/realtime-broadcast.service';

const TAGUM_CITY_CENTER: JunkshopSearchLocation = { latitude: 7.448, longitude: 125.804 };

@Component({
  selector: 'app-find-junkshop',
  imports: [RouterLink, JunkshopMap],
  templateUrl: './find-junkshop.html',
  styleUrl: './find-junkshop.css',
})
export class FindJunkshop implements OnInit, OnDestroy {
  private readonly api = inject(FindJunkshopService);
  private readonly destroyRef = inject(DestroyRef);
  private readonly realtime = inject(RealtimeBroadcastService);
  private nearbyRequest?: Subscription;
  private locationWatchId: number | null = null;
  private searchLocation = TAGUM_CITY_CENTER;

  @ViewChild(JunkshopMap) private map?: JunkshopMap;

  readonly materials = signal<JunkshopMaterial[]>([]);
  readonly shops = signal<Junkshop[]>([]);
  readonly selectedMaterialId = signal<number | null>(null);
  readonly selectedShopId = signal<number | null>(null);
  readonly expandedShopIds = signal<Set<number>>(new Set());
  readonly materialsLoading = signal(false);
  readonly materialsError = signal('');
  readonly nearbyLoading = signal(false);
  readonly nearbyError = signal('');
  readonly nearbySearched = signal(false);
  readonly locatingUser = signal(false);
  readonly locationError = signal(false);
  readonly locationMessage = signal('');
  readonly userLocation = signal<JunkshopSearchLocation | null>(null);
  readonly locationReady = signal(false);
  manualLocation = '';
  readonly searchQuery = signal('');
  readonly sortMode = signal<'distance' | 'name'>('distance');
  readonly visibleShops = computed(() => {
    const query = this.searchQuery().trim().toLowerCase();
    const matched = query
      ? this.shops().filter((shop) =>
          [shop.name, shop.barangay, shop.city, shop.address]
            .filter((part): part is string => Boolean(part))
            .some((part) => part.toLowerCase().includes(query)),
        )
      : this.shops();

    if (this.sortMode() === 'name') {
      return [...matched].sort((a, b) => a.name.localeCompare(b.name));
    }

    return [...matched].sort((a, b) => (a.distance_km ?? Number.POSITIVE_INFINITY) - (b.distance_km ?? Number.POSITIVE_INFINITY));
  });
  readonly nearestVisibleShop = computed(() => [...this.visibleShops()]
    .sort((a, b) => (a.distance_km ?? Number.POSITIVE_INFINITY) - (b.distance_km ?? Number.POSITIVE_INFINITY))[0] ?? null);
  readonly otherVisibleShops = computed(() => {
    const nearest = this.nearestVisibleShop();
    return this.visibleShops().filter((shop) => shop.id !== nearest?.id);
  });
  readonly otherShopsOpen = signal(false);
  readonly mapPrompt = computed(() => {
    if (this.locatingUser()) return 'Centering the map on your current location…';
    if (!this.userLocation()) {
      return this.locationError()
        ? 'Location is unavailable. Enter a location above to search nearby.'
        : 'Waiting for your current location…';
    }
    return this.selectedMaterialId()
      ? 'Shops are being searched around your current location.'
      : 'Your location is shown on the map. Select a material above to load shops near you.';
  });

  ngOnInit(): void {
    this.loadMaterials();
    this.realtime.publicCatalogChanges.pipe(takeUntilDestroyed(this.destroyRef)).subscribe((change) => {
      if (change.resource === 'materials') {
        this.loadMaterials();
      } else if ((change.resource === 'junkshops' || change.resource === 'prices') && this.selectedMaterialId()) {
        this.loadNearbyJunkshops();
      }
    });
    this.locateUserAutomatically();
  }

  ngOnDestroy(): void {
    if (this.locationWatchId !== null && typeof navigator !== 'undefined' && navigator.geolocation) {
      navigator.geolocation.clearWatch(this.locationWatchId);
    }
    this.nearbyRequest?.unsubscribe();
  }

  onMaterialChange(event: Event): void {
    const value = (event.target as HTMLSelectElement | null)?.value ?? '';
    const materialId = Number(value);

    if (!value || !Number.isInteger(materialId) || materialId <= 0) {
      this.selectedMaterialId.set(null);
      this.selectedShopId.set(null);
      this.nearbyRequest?.unsubscribe();
      this.nearbyLoading.set(false);
      this.nearbyError.set('');
      this.nearbySearched.set(false);
      this.shops.set([]);
      return;
    }

    this.selectedMaterialId.set(materialId);
    this.selectedShopId.set(null);
    this.loadNearbyJunkshops();
  }

  onSearchInput(event: Event): void {
    this.searchQuery.set((event.target as HTMLInputElement | null)?.value ?? '');
  }

  onSortChange(event: Event): void {
    const value = (event.target as HTMLSelectElement | null)?.value;
    this.sortMode.set(value === 'name' ? 'name' : 'distance');
  }

  clearSearch(): void {
    this.searchQuery.set('');
  }

  /** Card → map sync: center on the shop and open its marker popup. */
  viewOnMap(shop: Junkshop): void {
    this.selectedShopId.set(shop.id);
    if (typeof window === 'undefined' || !window.matchMedia('(max-width: 767px)').matches) {
      this.map?.focusShop(shop);
      return;
    }

    const mapSection = document.getElementById('find-junkshop-map-section');
    if (!mapSection || !this.map) return;
    mapSection.scrollIntoView({ behavior: 'smooth', block: 'start' });
    window.setTimeout(() => {
      if (!mapSection.isConnected || !this.map) return;
      this.map.invalidateSize();
      this.map.focusShop(shop);
    }, 450);
  }

  toggleShopDetails(shop: Junkshop): void {
    const expanded = new Set(this.expandedShopIds());
    if (expanded.has(shop.id)) expanded.delete(shop.id);
    else expanded.add(shop.id);
    this.expandedShopIds.set(expanded);
  }

  /** Map → card sync: marker click highlights (and scrolls to) the matching card. */
  onShopSelectedFromMap(shop: Junkshop): void {
    this.selectedShopId.set(shop.id);

    if (typeof document === 'undefined') return;
    const card = document.getElementById(`junkshop-card-${shop.id}`);
    card?.scrollIntoView?.({ behavior: 'smooth', block: 'nearest' });
  }

  retryNearbySearch(): void {
    if (this.selectedMaterialId()) this.loadNearbyJunkshops();
  }

  onManualLocationInput(event: Event): void {
    this.manualLocation = (event.target as HTMLInputElement | null)?.value ?? '';
  }

  applyManualLocation(): void {
    const value = this.manualLocation.trim();
    const match = value.match(/@(-?\d+(?:\.\d+)?),\s*(-?\d+(?:\.\d+)?)/)
      ?? value.match(/^(-?\d+(?:\.\d+)?)\s*,\s*(-?\d+(?:\.\d+)?)$/);

    if (!match) {
      this.locationError.set(true);
      this.locationMessage.set('Enter latitude and longitude, or paste a Google Maps link with coordinates.');
      return;
    }

    const location = { latitude: Number(match[1]), longitude: Number(match[2]) };
    if (!Number.isFinite(location.latitude) || !Number.isFinite(location.longitude)
      || location.latitude < -90 || location.latitude > 90
      || location.longitude < -180 || location.longitude > 180) {
      this.locationError.set(true);
      this.locationMessage.set('Enter valid coordinates: latitude from −90 to 90 and longitude from −180 to 180.');
      return;
    }

    this.searchLocation = location;
    this.userLocation.set(location);
    this.locationReady.set(true);
    this.locationError.set(false);
    this.locatingUser.set(false);
    this.locationMessage.set('Using the location you entered.');
    if (this.selectedMaterialId()) this.loadNearbyJunkshops();
  }

  isShopSelected(shop: Junkshop): boolean {
    return this.selectedShopId() === shop.id;
  }

  /** Card styling; selected card is highlighted to match its highlighted map marker. */
  cardClassList(shop: Junkshop): string {
    const base = 'rl-rise overflow-hidden rounded-3xl border bg-white shadow-[0_4px_20px_rgba(23,28,31,0.025)] transition';
    return this.isShopSelected(shop)
      ? `${base} border-[#006C49] ring-2 ring-[#006C49]/20`
      : `${base} border-[#E4E9ED] hover:border-[#C8DCD2]`;
  }

  distanceLabel(shop: Junkshop): string {
    if (shop.distance_km === null || shop.distance_km === undefined) return '';
    return `${shop.distance_km} km`;
  }

  locationLabel(shop: Junkshop): string {
    return [shop.address, shop.barangay, shop.city].filter((part): part is string => Boolean(part)).join(', ');
  }

  acceptedMaterialsLabel(shop: Junkshop): string {
    return shop.accepted_materials?.map((material) => material.name).join(', ') || 'Accepted materials not provided';
  }

  /** Best available buying-price line for the selected material, e.g. "₱18–₱22 / kg". */
  priceLabel(shop: Junkshop): string {
    const prices = shop.prices ?? [];
    const price = prices.find((entry) => this.isUsablePrice(entry)) ?? prices[0];
    if (!price) return '';

    const min = Number(price.min_price);
    const max = Number(price.max_price);
    const unit = price.unit ? ` / ${price.unit}` : '';

    if (Number.isFinite(min) && Number.isFinite(max) && min !== max) {
      return `₱${this.formatAmount(min)}–₱${this.formatAmount(max)}${unit}`;
    }
    if (Number.isFinite(min)) return `₱${this.formatAmount(min)}${unit}`;
    if (Number.isFinite(max)) return `₱${this.formatAmount(max)}${unit}`;
    return '';
  }

  private isUsablePrice(price: MaterialPrice): boolean {
    return Number.isFinite(Number(price.min_price)) || Number.isFinite(Number(price.max_price));
  }

  private formatAmount(value: number): string {
    return Number.isInteger(value) ? String(value) : value.toFixed(2);
  }

  private locateUserAutomatically(): void {
    if (typeof navigator === 'undefined' || !navigator.geolocation) {
      this.locationError.set(true);
      this.locationMessage.set('Location is not supported by this browser. The map stays centered on Tagum City.');
      return;
    }

    this.locatingUser.set(true);
    this.locationError.set(false);
    this.locationMessage.set('Finding your location…');

    this.locationWatchId = navigator.geolocation.watchPosition(
      ({ coords }) => {
        const location: JunkshopSearchLocation = { latitude: coords.latitude, longitude: coords.longitude };
        const previous = this.userLocation();
        this.searchLocation = location;
        this.userLocation.set(location);
        this.locationReady.set(true);
        this.locatingUser.set(false);
        this.locationError.set(false);
        this.locationMessage.set('');
        if (this.selectedMaterialId() && (!previous || this.distanceBetween(previous, location) > 0.03)) this.loadNearbyJunkshops();
      },
      (error) => {
        const message = error.code === error.PERMISSION_DENIED
          ? 'Location permission was denied. Allow location access in your browser settings, then reload this page.'
          : error.code === error.POSITION_UNAVAILABLE
            ? 'Your current location could not be determined. The map stays centered on Tagum City.'
            : error.code === error.TIMEOUT
              ? 'Location request timed out. The map stays centered on Tagum City.'
              : 'Could not get your location. The map stays centered on Tagum City.';

        this.locationMessage.set(message);
        this.locationError.set(true);
        this.locatingUser.set(false);
      },
      { enableHighAccuracy: true, timeout: 12000, maximumAge: 10000 },
    );
  }

  private distanceBetween(a: JunkshopSearchLocation, b: JunkshopSearchLocation): number {
    const radians = (degrees: number) => degrees * Math.PI / 180;
    const dLat = radians(b.latitude - a.latitude);
    const dLon = radians(b.longitude - a.longitude);
    const value = Math.sin(dLat / 2) ** 2 + Math.cos(radians(a.latitude)) * Math.cos(radians(b.latitude)) * Math.sin(dLon / 2) ** 2;
    return 6371 * 2 * Math.asin(Math.sqrt(value));
  }

  private loadMaterials(): void {
    this.materialsLoading.set(true);
    this.materialsError.set('');
    this.api.getMaterials()
      .pipe(takeUntilDestroyed(this.destroyRef))
      .subscribe({
        next: (response) => {
          const materials = Array.isArray(response.data)
            ? response.data.filter((material) => Number.isInteger(material.id) && material.id > 0 && Boolean(material.name))
            : [];
          this.materials.set(materials);
          const selectedId = this.selectedMaterialId();
          if (selectedId && !materials.some((material) => material.id === selectedId)) {
            this.selectedMaterialId.set(null);
            this.selectedShopId.set(null);
            this.shops.set([]);
            this.nearbySearched.set(false);
          } else if (selectedId && this.locationReady()) {
            this.loadNearbyJunkshops();
          }
          this.materialsLoading.set(false);
        },
        error: (error: unknown) => {
          this.materialsError.set(this.apiErrorMessage(error, 'Materials could not be loaded.'));
          this.materialsLoading.set(false);
        },
      });
  }

  private loadNearbyJunkshops(): void {
    const materialId = this.selectedMaterialId();
    if (!materialId || !this.locationReady()) return;

    this.nearbyRequest?.unsubscribe();
    this.nearbyLoading.set(true);
    this.nearbyError.set('');
    this.nearbySearched.set(true);

    this.nearbyRequest = this.api.getNearbyJunkshops(this.searchLocation, materialId)
      .pipe(takeUntilDestroyed(this.destroyRef))
      .subscribe({
        next: (response) => {
          const shops = Array.isArray(response.data)
            ? response.data.filter((shop) => Number.isInteger(shop.id) && Boolean(shop.name))
            : [];
          this.shops.set(shops);
          if (shops.length > 0 && !shops.some((shop) => shop.id === this.selectedShopId())) {
            this.selectedShopId.set(null);
          }
          this.nearbyLoading.set(false);
        },
        error: (error: unknown) => {
          this.shops.set([]);
          this.selectedShopId.set(null);
          this.nearbyError.set(this.apiErrorMessage(error, 'Nearby junkshops could not be loaded.'));
          this.nearbyLoading.set(false);
        },
      });
  }

  private apiErrorMessage(error: unknown, fallback: string): string {
    if (error instanceof HttpErrorResponse) {
      if (error.status === 0) return 'Could not reach the RecycLens API. Check your connection and try again.';
      const serverMessage = error.error && typeof error.error.message === 'string'
        ? error.error.message
        : '';
      return serverMessage || fallback;
    }
    return fallback;
  }
}
