import { HttpErrorResponse } from '@angular/common/http';
import { afterNextRender, Component, DestroyRef, ElementRef, Injector, OnInit, ViewChild, computed, inject, runInInjectionContext, signal } from '@angular/core';
import { Subscription } from 'rxjs';
import { takeUntilDestroyed } from '@angular/core/rxjs-interop';
import { ValueEstimatorService } from '../../services/value-estimator.service';
import { RealtimeBroadcastService } from '../../../../../core/realtime/realtime-broadcast.service';
import {
  EstimatorJunkshop,
  EstimatorLocation,
  EstimatorMaterial,
  EstimatorShopPrice,
  ValueEstimateRequest,
  ValueEstimateSuccess,
  ValueEstimateUnavailable,
} from '../../models/value-estimator.model';

/** Used when the browser cannot provide the user's position. */
const TAGUM_CITY_CENTER: EstimatorLocation = { latitude: 7.448, longitude: 125.804 };

/** Mirrors the backend ValueEstimateRequest weight rule: required, gt:0, max:100000. */
const MAX_WEIGHT_KG = 100000;

/** Human labels for the `reason` codes returned by the value-estimate endpoint. */
const UNAVAILABLE_REASON_LABELS: Record<string, string> = {
  missing_price: 'No price recorded',
  unverified_price: 'Price not verified',
  outdated_price: 'Price expired or outdated',
  unsupported_unit: 'Unsupported price unit',
  incomplete_price: 'Incomplete price record',
  invalid_price_data: 'Invalid price data',
};

@Component({
  selector: 'app-value-estimator',
  templateUrl: './value-estimator.html',
  styleUrl: './value-estimator.css',
})
export class ValueEstimator implements OnInit {
  private readonly api = inject(ValueEstimatorService);
  private readonly destroyRef = inject(DestroyRef);
  private readonly realtime = inject(RealtimeBroadcastService);
  private readonly injector = inject(Injector);

  @ViewChild('estimateResultCard') private estimateResultCard?: ElementRef<HTMLElement>;
  private searchLocation: EstimatorLocation = TAGUM_CITY_CENTER;
  private shopsRequest?: Subscription;
  private estimateRequest?: Subscription;
  private refreshSelectedMaterialAfterCatalogUpdate = false;

  // Materials
  readonly materials = signal<EstimatorMaterial[]>([]);
  readonly materialsLoading = signal(false);
  readonly materialsError = signal('');

  // Junkshops that accept the selected material
  readonly shops = signal<EstimatorJunkshop[]>([]);
  readonly shopsLoading = signal(false);
  readonly shopsError = signal('');
  readonly shopsSearched = signal(false);

  // Geolocation status
  readonly locatingUser = signal(false);
  readonly locationError = signal(false);
  readonly locationMessage = signal('');

  // Form state
  readonly selectedMaterialId = signal<number | null>(null);
  readonly selectedShopId = signal<number | null>(null);
  readonly weightInput = signal('');
  readonly weightTouched = signal(false);

  // Estimate state
  readonly estimating = signal(false);
  readonly estimateError = signal('');
  readonly estimate = signal<ValueEstimateSuccess | null>(null);
  readonly unavailable = signal<ValueEstimateUnavailable | null>(null);
  /** Stays true once any estimate attempt completes, so the button offers recalculation. */
  readonly hasCalculated = signal(false);

  readonly selectedMaterial = computed(() => {
    const id = this.selectedMaterialId();
    return this.materials().find((material) => material.id === id) ?? null;
  });

  readonly selectedShop = computed(() => {
    const id = this.selectedShopId();
    return this.shops().find((shop) => shop.id === id) ?? null;
  });

  readonly weightError = computed(() => {
    const raw = this.weightInput().trim();
    if (!raw) return 'Enter the weight of your material in kilograms.';
    const weight = Number(raw);
    if (!Number.isFinite(weight)) return 'Enter a valid weight in kilograms.';
    if (weight <= 0) return 'Weight must be greater than zero.';
    if (weight > MAX_WEIGHT_KG) return `Weight must not exceed ${MAX_WEIGHT_KG.toLocaleString()} kg.`;
    return null;
  });

  readonly parsedWeight = computed(() => {
    if (this.weightError() !== null) return null;
    return Number(this.weightInput().trim());
  });

  readonly canSubmit = computed(
    () =>
      this.selectedMaterialId() !== null &&
      this.selectedShopId() !== null &&
      this.weightError() === null &&
      !this.estimating(),
  );

  readonly hasResult = computed(() => this.estimate() !== null || this.unavailable() !== null);
  /** The selected shop's verified price record for the selected material. */
  readonly selectedShopPrice = computed(() => {
    const shop = this.selectedShop();
    const materialId = this.selectedMaterialId();
    const prices = shop?.prices ?? [];
    if (!materialId) return null;
    return prices.find((price) => price.material_id === materialId) ?? prices[0] ?? null;
  });

  ngOnInit(): void {
    this.loadMaterials();
    this.realtime.publicCatalogChanges.pipe(takeUntilDestroyed(this.destroyRef)).subscribe((change) => {
      if (change.resource === 'materials') {
        this.refreshSelectedMaterialAfterCatalogUpdate = true;
        this.loadMaterials();
      } else if ((change.resource === 'prices' || change.resource === 'junkshops') && this.selectedMaterialId() !== null) {
        this.clearResult();
        this.loadShopsAcceptingMaterial(this.selectedMaterialId()!);
      }
    });
    this.locateUserAutomatically();
  }

  onMaterialChange(event: Event): void {
    const value = (event.target as HTMLSelectElement | null)?.value ?? '';
    const materialId = Number(value);

    this.clearResult();

    if (!value || !Number.isInteger(materialId) || materialId <= 0) {
      this.selectedMaterialId.set(null);
      this.selectedShopId.set(null);
      this.shopsRequest?.unsubscribe();
      this.shops.set([]);
      this.shopsLoading.set(false);
      this.shopsError.set('');
      this.shopsSearched.set(false);
      return;
    }

    this.selectedMaterialId.set(materialId);
    this.selectedShopId.set(null);
    this.loadShopsAcceptingMaterial(materialId);
  }

  onShopChange(event: Event): void {
    const value = (event.target as HTMLSelectElement | null)?.value ?? '';
    const shopId = Number(value);

    this.clearResult();
    this.selectedShopId.set(value && Number.isInteger(shopId) && shopId > 0 ? shopId : null);
  }

  onWeightInput(event: Event): void {
    this.weightInput.set((event.target as HTMLInputElement | null)?.value ?? '');
    this.clearResult();
  }

  submitEstimate(): void {
    this.weightTouched.set(true);

    const materialId = this.selectedMaterialId();
    const shopId = this.selectedShopId();
    const weight = this.parsedWeight();
    if (materialId === null || shopId === null || weight === null) return;

    this.estimateRequest?.unsubscribe();
    this.estimating.set(true);
    this.estimateError.set('');
    this.estimate.set(null);
    this.unavailable.set(null);

    const payload: ValueEstimateRequest = {
      junkshop_id: shopId,
      material_id: materialId,
      weight_kg: weight,
    };

    this.estimateRequest = this.api.createEstimate(payload)
      .pipe(takeUntilDestroyed(this.destroyRef))
      .subscribe({
        next: (response) => {
          this.estimating.set(false);
          this.hasCalculated.set(true);
          const data = response?.data;
          if (data && data.estimate_available === true) {
            this.estimate.set(data);
            runInInjectionContext(this.injector, () => {
              afterNextRender(() => this.scrollToEstimateResult());
            });
          } else if (data && data.estimate_available === false) {
            this.unavailable.set(data);
          } else {
            this.estimateError.set('The server returned an unexpected response. Please try again.');
          }
        },
        error: (error: unknown) => {
          this.estimating.set(false);
          this.hasCalculated.set(true);
          this.estimateError.set(this.apiErrorMessage(error, 'The estimate could not be calculated. Please try again.'));
        },
      });
  }

  private scrollToEstimateResult(): void {
    this.estimateResultCard?.nativeElement.scrollIntoView({ behavior: 'smooth', block: 'start' });
  }

  retryMaterials(): void {
    this.loadMaterials();
  }

  retryShops(): void {
    const materialId = this.selectedMaterialId();
    if (materialId !== null) this.loadShopsAcceptingMaterial(materialId);
  }

  retryEstimate(): void {
    if (this.canSubmit()) this.submitEstimate();
  }

  /** Button label reflecting whether the next submit recalculates an existing result. */
  weightInputClass(): string {
    const base = 'w-full rounded-xl border bg-white py-3 pl-11 pr-4 text-xs sm:text-sm font-medium text-[#171C1F] outline-none transition placeholder:text-[#65716B]/65 hover:border-[#B6C7C0] focus:border-[#006C49] focus:ring-4 focus:ring-[#006C49]/10';
    return this.weightTouched() && this.weightError()
      ? `${base} border-[#B54736]`
      : `${base} border-[#E4E9ED]`;
  }

  locationMessageClass(): string {
    return this.locationError() ? 'text-[#A7471B]' : 'text-[#65716B]';
  }

  calculateButtonLabel(): string {
    if (this.estimating()) return 'Calculating…';
    return this.hasCalculated() ? 'Recalculate estimate' : 'Calculate Estimated Value';
  }

  calculateButtonClass(): string {
    return this.canSubmit()
      ? 'bg-[#006C49] transition hover:bg-[#00563A] focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#006C49]'
      : 'bg-[#9DBDB0] cursor-not-allowed';
  }

  shopOptionLabel(shop: EstimatorJunkshop): string {
    return shop.distance_km === null || shop.distance_km === undefined
      ? shop.name
      : `${shop.name} · ${shop.distance_km} km away`;
  }

  /** e.g. "₱18–₱22" or "₱18" for the price-preview card. */
  priceRangeLabel(price: EstimatorShopPrice): string {
    const min = Number(price.min_price);
    const max = Number(price.max_price);

    if (Number.isFinite(min) && Number.isFinite(max) && min !== max) {
      return `₱${this.formatAmount(min)}–₱${this.formatAmount(max)}`;
    }
    if (Number.isFinite(min)) return `₱${this.formatAmount(min)}`;
    if (Number.isFinite(max)) return `₱${this.formatAmount(max)}`;
    return 'Not available';
  }

  priceUnitLabel(price: EstimatorShopPrice): string {
    return price.unit ? `/ ${price.unit}` : '/ kg';
  }

  formatAmount(value: number): string {
    if (!Number.isFinite(value)) return '—';
    return Number.isInteger(value) ? String(value) : value.toFixed(2);
  }

  /** Formats an ISO date or datetime returned by the API; null-safe. */
  formatDate(value: string | null | undefined): string {
    if (!value) return 'Not specified';
    const [datePart] = value.split('T');
    return datePart || 'Not specified';
  }

  validUntilLabel(value: string | null | undefined): string {
    return value ? this.formatDate(value) : 'No expiry recorded';
  }

  reasonLabel(reason: string): string {
    return UNAVAILABLE_REASON_LABELS[reason] ?? 'Unavailable';
  }

  private clearResult(): void {
    this.estimate.set(null);
    this.unavailable.set(null);
    this.estimateError.set('');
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
          if (this.refreshSelectedMaterialAfterCatalogUpdate) {
            this.refreshSelectedMaterialAfterCatalogUpdate = false;
            const selectedId = this.selectedMaterialId();
            if (selectedId !== null && materials.some((material) => material.id === selectedId)) {
              this.loadShopsAcceptingMaterial(selectedId);
            } else if (selectedId !== null) {
              this.selectedMaterialId.set(null);
              this.selectedShopId.set(null);
              this.shops.set([]);
              this.clearResult();
            }
          }
          this.materialsLoading.set(false);
        },
        error: (error: unknown) => {
          this.materials.set([]);
          this.materialsError.set(this.apiErrorMessage(error, 'Materials could not be loaded.'));
          this.materialsLoading.set(false);
        },
      });
  }

  private loadShopsAcceptingMaterial(materialId: number): void {
    this.shopsRequest?.unsubscribe();
    this.shopsLoading.set(true);
    this.shopsError.set('');
    this.shopsSearched.set(true);

    this.shopsRequest = this.api.getJunkshopsAcceptingMaterial(this.searchLocation, materialId)
      .pipe(takeUntilDestroyed(this.destroyRef))
      .subscribe({
        next: (response) => {
          const shops = Array.isArray(response.data)
            ? response.data.filter((shop) => Number.isInteger(shop.id) && Boolean(shop.name))
            : [];
          this.shops.set(shops);
          if (!shops.some((shop) => shop.id === this.selectedShopId())) {
            this.selectedShopId.set(null);
          }
          this.shopsLoading.set(false);
        },
        error: (error: unknown) => {
          this.shops.set([]);
          this.selectedShopId.set(null);
          this.shopsError.set(this.apiErrorMessage(error, 'Nearby junkshops could not be loaded.'));
          this.shopsLoading.set(false);
        },
      });
  }

  private locateUserAutomatically(): void {
    if (typeof navigator === 'undefined' || !navigator.geolocation) {
      this.locationError.set(true);
      this.locationMessage.set('Location is not supported by this browser. Shops are sorted from Tagum City center.');
      return;
    }

    this.locatingUser.set(true);
    this.locationMessage.set('Finding your location to sort junkshops by distance…');

    navigator.geolocation.getCurrentPosition(
      ({ coords }) => {
        this.searchLocation = { latitude: coords.latitude, longitude: coords.longitude };
        this.locatingUser.set(false);
        this.locationError.set(false);
        this.locationMessage.set('Junkshops are sorted by distance from your current location.');
        const materialId = this.selectedMaterialId();
        if (materialId !== null) this.loadShopsAcceptingMaterial(materialId);
      },
      (error) => {
        const message = error.code === error.PERMISSION_DENIED
          ? 'Location permission was denied. Shops are sorted from Tagum City center.'
          : error.code === error.POSITION_UNAVAILABLE
            ? 'Your current location could not be determined. Shops are sorted from Tagum City center.'
            : error.code === error.TIMEOUT
              ? 'The location request timed out. Shops are sorted from Tagum City center.'
              : 'Could not get your location. Shops are sorted from Tagum City center.';

        this.locationMessage.set(message);
        this.locationError.set(true);
        this.locatingUser.set(false);

        // A material chosen before locating finishes still gets its shop list.
        const materialId = this.selectedMaterialId();
        if (materialId !== null && !this.shopsSearched()) this.loadShopsAcceptingMaterial(materialId);
      },
      { enableHighAccuracy: true, timeout: 12000, maximumAge: 60000 },
    );
  }

  /** Extracts Laravel `message`/`errors` payloads from an HTTP error. */
  private apiErrorMessage(error: unknown, fallback: string): string {
    if (error instanceof HttpErrorResponse) {
      if (error.status === 0) return 'Could not reach the RecycLens API. Check your connection and try again.';
      const body = error.error;
      if (body && typeof body === 'object') {
        const errors = (body as { errors?: Record<string, string[]> }).errors;
        if (errors && typeof errors === 'object') {
          const firstMessage = Object.values(errors).find(
            (messages) => Array.isArray(messages) && typeof messages[0] === 'string',
          );
          if (firstMessage) return firstMessage[0];
        }
        if (typeof (body as { message?: unknown }).message === 'string') {
          return (body as { message: string }).message;
        }
      }
      return fallback;
    }
    return fallback;
  }
}
