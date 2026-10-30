import { ComponentFixture, TestBed } from '@angular/core/testing';
import { provideHttpClient } from '@angular/common/http';
import { HttpTestingController, TestRequest, provideHttpClientTesting } from '@angular/common/http/testing';
import { provideRouter } from '@angular/router';
import { vi } from 'vitest';

import { environment } from '../../../../../../environments/environment';
import { EstimatorJunkshop, ValueEstimateSuccess } from '../../models/value-estimator.model';
import { ValueEstimator } from './value-estimator';

const USER_POSITION = {
  coords: { latitude: 7.45, longitude: 125.81 },
  timestamp: 1,
} as GeolocationPosition;

type GeolocationSuccess = (position: GeolocationPosition) => void;
type GeolocationFailure = (error: GeolocationPositionError) => void;
type GeolocationStub = (success: GeolocationSuccess, failure?: GeolocationFailure) => void;

function stubGeolocation(getCurrentPosition: GeolocationStub): void {
  vi.stubGlobal('navigator', { geolocation: { getCurrentPosition } });
}

function makeShop(overrides: Partial<EstimatorJunkshop> = {}): EstimatorJunkshop {
  return {
    id: 7,
    name: 'Eco Junkshop',
    address: 'National Highway, Poblacion',
    barangay: 'Poblacion',
    city: 'Tagum City',
    distance_km: 1.2,
    prices: [
      {
        id: 3,
        junkshop_id: 7,
        material_id: 1,
        min_price: 18,
        max_price: 22,
        unit: 'kg',
        currency: 'PHP',
        is_verified: true,
        observed_at: '2026-10-01T00:00:00.000000Z',
        valid_until: null,
      },
    ],
    is_verified: true,
    ...overrides,
  };
}

function makeEstimate(overrides: Partial<ValueEstimateSuccess> = {}): ValueEstimateSuccess {
  return {
    estimate_available: true,
    junkshop: { id: 7, name: 'Eco Junkshop', address: 'National Highway, Poblacion' },
    material: { id: 1, name: 'Cardboard', category: 'Paper' },
    weight_kg: 2.5,
    price_per_kg: { min: 18, max: 22, currency: 'PHP' },
    estimated_total_value: { min: 45, max: 55, indicative: 50, currency: 'PHP' },
    price_observed_at: '2026-10-01',
    price_valid_until: null,
    notice: 'This is an indicative estimate, not a guaranteed buying offer.',
    ...overrides,
  };
}

describe('ValueEstimator', () => {
  let component: ValueEstimator;
  let fixture: ComponentFixture<ValueEstimator>;
  let http: HttpTestingController;

  beforeEach(async () => {
    stubGeolocation((success) => success(USER_POSITION));

    await TestBed.configureTestingModule({
      imports: [ValueEstimator],
      providers: [provideHttpClient(), provideHttpClientTesting(), provideRouter([])],
    }).compileComponents();

    http = TestBed.inject(HttpTestingController);
  });

  afterEach(() => {
    // Flush any request a test intentionally left open so `verify` never fails on them.
    http.match(() => true).forEach((request) => request.flush({ data: [] }));
    http.verify();
    vi.unstubAllGlobals();
  });

  async function createComponent(): Promise<void> {
    fixture = TestBed.createComponent(ValueEstimator);
    component = fixture.componentInstance;
    await fixture.whenStable();
  }

  function flushMaterials(body: object = { data: [{ id: 1, name: 'Cardboard', slug: 'cardboard', category: 'Paper' }] }, status = 200): void {
    http.expectOne((request) => request.url === `${environment.apiUrl}/materials`)
      .flush(body, { status, statusText: status === 200 ? 'OK' : 'Server Error' });
  }

  function flushNearby(body: object, status = 200): TestRequest {
    const request = http.expectOne((candidate) => candidate.url === `${environment.apiUrl}/junkshops/nearby`);
    request.flush(body, { status, statusText: status === 200 ? 'OK' : 'Server Error' });
    return request;
  }

  function flushEstimate(body: object, status = 200): TestRequest {
    const request = http.expectOne((candidate) => candidate.url === `${environment.apiUrl}/value-estimates`);
    request.flush(body, { status, statusText: status === 200 ? 'OK' : 'Server Error' });
    return request;
  }

  async function selectMaterialAndShop(shop: EstimatorJunkshop = makeShop()): Promise<void> {
    await createComponent();
    flushMaterials();

    component.onMaterialChange({ target: { value: '1' } } as unknown as Event);
    flushNearby({ data: [shop], meta: { current_page: 1, last_page: 1 } });

    component.onShopChange({ target: { value: String(shop.id) } } as unknown as Event);
    await fixture.whenStable();
  }

  function submitValidForm(weight = '2.5'): void {
    component.onWeightInput({ target: { value: weight } } as unknown as Event);
    component.submitEstimate();
  }

  it('should create', async () => {
    await createComponent();
    expect(component).toBeTruthy();
  });

  it('loads active materials from the API into the selector instead of sample options', async () => {
    await createComponent();
    flushMaterials();
    await fixture.whenStable();
    fixture.detectChanges();

    expect(component.materials()).toHaveLength(1);
    const element = fixture.nativeElement as HTMLElement;
    const options = Array.from(element.querySelectorAll('#estimator-material option')).map((option) => option.textContent);
    expect(options).toContain('Cardboard (Paper)');
    expect(element.textContent).not.toContain('(example)');
  });

  it('shows a retryable error when materials fail to load', async () => {
    await createComponent();
    flushMaterials({ message: 'Materials unavailable' }, 500);
    await fixture.whenStable();
    fixture.detectChanges();

    expect(component.materialsError()).toBe('Materials unavailable');

    const retryButton = Array.from((fixture.nativeElement as HTMLElement).querySelectorAll('button'))
      .find((button) => button.textContent?.includes('Retry'));
    expect(retryButton).toBeTruthy();

    retryButton?.click();
    await fixture.whenStable();
    flushMaterials();
    await fixture.whenStable();

    expect(component.materialsError()).toBe('');
    expect(component.materials()).toHaveLength(1);
  });

  it('loads verified junkshops that accept the selected material', async () => {
    await createComponent();
    flushMaterials();

    component.onMaterialChange({ target: { value: '1' } } as unknown as Event);
    flushNearby({ data: [makeShop()], meta: { current_page: 1, last_page: 1 } });
    await fixture.whenStable();
    fixture.detectChanges();

    expect(component.shops()).toHaveLength(1);
    const element = fixture.nativeElement as HTMLElement;
    const options = Array.from(element.querySelectorAll('#estimator-junkshop option')).map((option) => option.textContent);
    expect(options).toContain('Eco Junkshop · 1.2 km away');
  });

  it('shows an empty state when no verified shops accept the material', async () => {
    await createComponent();
    flushMaterials();

    component.onMaterialChange({ target: { value: '1' } } as unknown as Event);
    flushNearby({ data: [], meta: { current_page: 1, last_page: 1 } });
    await fixture.whenStable();
    fixture.detectChanges();

    expect(component.shops()).toHaveLength(0);
    expect((fixture.nativeElement as HTMLElement).textContent).toContain('No verified junkshops near you accept this material yet');
  });

  it('validates the form and sends no request until the inputs are complete', async () => {
    await selectMaterialAndShop();

    component.submitEstimate();
    await fixture.whenStable();
    fixture.detectChanges();

    expect(component.weightTouched()).toBe(true);
    expect(component.weightError()).toBe('Enter the weight of your material in kilograms.');
    expect(component.estimating()).toBe(false);
    http.expectNone((request) => request.url === `${environment.apiUrl}/value-estimates`);
    expect((fixture.nativeElement as HTMLElement).textContent).toContain('Enter the weight of your material in kilograms.');

    component.onWeightInput({ target: { value: '0' } } as unknown as Event);
    expect(component.weightError()).toBe('Weight must be greater than zero.');

    component.onWeightInput({ target: { value: '200000' } } as unknown as Event);
    expect(component.weightError()).toBe('Weight must not exceed 100,000 kg.');
  });

  it('posts the exact backend payload and renders the returned estimate', async () => {
    await selectMaterialAndShop();
    submitValidForm();

    const request = http.expectOne((candidate) => candidate.url === `${environment.apiUrl}/value-estimates`);
    expect(request.request.body).toEqual({ junkshop_id: 7, material_id: 1, weight_kg: 2.5 });
    request.flush({ data: makeEstimate() });
    await fixture.whenStable();
    fixture.detectChanges();

    expect(component.estimate()?.estimated_total_value.indicative).toBe(50);
    expect(component.estimating()).toBe(false);

    const element = fixture.nativeElement as HTMLElement;
    expect(element.textContent).toContain('₱45');
    expect(element.textContent).toContain('₱55');
    expect(element.textContent).toContain('₱50');
    expect(element.textContent).toContain('Cardboard (Paper)');
    expect(element.textContent).toContain('Eco Junkshop');
    expect(element.textContent).toContain('2.50 kg');
    expect(element.textContent).toContain('₱18–₱22 / kg');
    expect(element.textContent).toContain('2026-10-01');
    expect(element.textContent).toContain('No expiry recorded');
    expect(element.textContent).toContain('indicative estimate');
    expect(element.textContent).not.toContain('No estimate calculated yet');
  });

  it('shows the price preview from the selected shop record before calculating', async () => {
    await selectMaterialAndShop();
    await fixture.whenStable();
    fixture.detectChanges();

    const element = fixture.nativeElement as HTMLElement;
    expect(element.textContent).toContain('₱18–₱22');
    expect(element.textContent).toContain('Verified record for Cardboard at Eco Junkshop');
  });

  it('renders the backend unavailable response instead of inventing a value', async () => {
    await selectMaterialAndShop();
    submitValidForm();

    flushEstimate({
      data: {
        estimate_available: false,
        reason: 'outdated_price',
        message: 'The available price is expired or too old. Please verify the price with the junkshop.',
      },
    });
    await fixture.whenStable();
    fixture.detectChanges();

    expect(component.estimate()).toBeNull();
    expect(component.unavailable()?.reason).toBe('outdated_price');

    const element = fixture.nativeElement as HTMLElement;
    expect(element.textContent).toContain('Estimate unavailable');
    expect(element.textContent).toContain('Price expired or outdated');
    expect(element.textContent).toContain('The available price is expired or too old.');
    expect(element.textContent).not.toContain('₱45');
  });

  it('shows a calculation error with a Retry button that re-submits', async () => {
    await selectMaterialAndShop();
    submitValidForm();
    flushEstimate({ message: 'Verified junkshop not found in the supported area.' }, 404);
    await fixture.whenStable();
    fixture.detectChanges();

    expect(component.estimateError()).toBe('Verified junkshop not found in the supported area.');

    const retryButton = Array.from((fixture.nativeElement as HTMLElement).querySelectorAll('button'))
      .find((button) => button.textContent?.includes('Retry'));
    expect(retryButton).toBeTruthy();

    retryButton?.click();
    await fixture.whenStable();

    const retryRequest = http.expectOne((candidate) => candidate.url === `${environment.apiUrl}/value-estimates`);
    expect(retryRequest.request.body).toEqual({ junkshop_id: 7, material_id: 1, weight_kg: 2.5 });
    retryRequest.flush({ data: makeEstimate() });
    await fixture.whenStable();
    fixture.detectChanges();

    expect(component.estimateError()).toBe('');
    expect((fixture.nativeElement as HTMLElement).textContent).toContain('₱50');
  });

  it('clears a stale result when inputs change and recalculates through the API', async () => {
    await selectMaterialAndShop();
    submitValidForm();
    flushEstimate({ data: makeEstimate() });
    await fixture.whenStable();
    fixture.detectChanges();

    expect(component.hasResult()).toBe(true);

    component.onWeightInput({ target: { value: '4' } } as unknown as Event);
    await fixture.whenStable();
    fixture.detectChanges();

    expect(component.hasResult()).toBe(false);
    expect(component.calculateButtonLabel()).toBe('Recalculate estimate');
    expect((fixture.nativeElement as HTMLElement).textContent).toContain('No estimate calculated yet');

    submitValidForm('4');
    const request = http.expectOne((candidate) => candidate.url === `${environment.apiUrl}/value-estimates`);
    expect(request.request.body).toEqual({ junkshop_id: 7, material_id: 1, weight_kg: 4 });
    request.flush({ data: makeEstimate({ weight_kg: 4 }) });
    await fixture.whenStable();
    fixture.detectChanges();

    expect(component.estimate()?.weight_kg).toBe(4);
    expect(component.calculateButtonLabel()).toBe('Recalculate estimate');
  });

  it('shows a loading state while the estimate request is running', async () => {
    await selectMaterialAndShop();
    submitValidForm();
    await fixture.whenStable();
    fixture.detectChanges();

    expect(component.estimating()).toBe(true);
    expect((fixture.nativeElement as HTMLElement).textContent).toContain('Requesting the latest verified price');
  });
});
