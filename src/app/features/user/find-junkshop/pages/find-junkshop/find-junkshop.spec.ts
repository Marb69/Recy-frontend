import { ComponentFixture, TestBed } from '@angular/core/testing';
import { provideHttpClient } from '@angular/common/http';
import { HttpTestingController, TestRequest, provideHttpClientTesting } from '@angular/common/http/testing';
import { By } from '@angular/platform-browser';
import { provideRouter } from '@angular/router';
import { vi } from 'vitest';

import { environment } from '../../../../../../environments/environment';
import { JunkshopMap } from '../../components/junkshop-map/junkshop-map';
import { Junkshop } from '../../models/junkshop.model';
import { FindJunkshop } from './find-junkshop';

const USER_POSITION = {
  coords: { latitude: 7.45, longitude: 125.81 },
  timestamp: 1,
} as GeolocationPosition;

type GeolocationSuccess = (position: GeolocationPosition) => void;
type GeolocationFailure = (error: GeolocationPositionError) => void;
type GeolocationStub = (success: GeolocationSuccess, failure?: GeolocationFailure) => void;

function stubGeolocation(watchPosition: GeolocationStub): void {
  vi.stubGlobal('navigator', { geolocation: { watchPosition, clearWatch: vi.fn() } });
}

function makeShop(overrides: Partial<Junkshop> = {}): Junkshop {
  return {
    id: 7,
    name: 'Eco Junkshop',
    address: 'National Highway, Poblacion',
    barangay: 'Poblacion',
    city: 'Tagum City',
    province: 'Davao del Norte',
    latitude: 7.4495,
    longitude: 125.8102,
    phone: '09171234567',
    operating_hours: 'Mon-Sat 8:00 AM - 5:00 PM',
    distance_km: 1.2,
    accepted_materials: [{ id: 1, name: 'Cardboard', slug: 'cardboard', category: 'Paper' }],
    prices: [{ id: 3, material_id: 1, min_price: 18, max_price: 22, unit: 'kg', currency: 'PHP', is_verified: true, observed_at: null, valid_until: null }],
    ...overrides,
  };
}

describe('FindJunkshop', () => {
  let component: FindJunkshop;
  let fixture: ComponentFixture<FindJunkshop>;
  let http: HttpTestingController;

  beforeEach(async () => {
    // jsdom does not implement ResizeObserver, which the junkshop map uses.
    vi.stubGlobal('ResizeObserver', class {
      observe() {}
      unobserve() {}
      disconnect() {}
    });

    // jsdom does not implement window.matchMedia, which viewOnMap uses for the mobile branch.
    vi.stubGlobal('matchMedia', vi.fn().mockReturnValue({ matches: false }));

    await TestBed.configureTestingModule({
      imports: [FindJunkshop],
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
    fixture = TestBed.createComponent(FindJunkshop);
    component = fixture.componentInstance;
    await fixture.whenStable();
  }

  function flushMaterials(): void {
    http.expectOne((request) => request.url === `${environment.apiUrl}/materials`).flush({
      data: [{ id: 1, name: 'Cardboard', slug: 'cardboard', category: 'Paper' }],
    });
  }

  function flushNearby(body: object, status = 200): TestRequest {
    const request = http.expectOne((candidate) => candidate.url === `${environment.apiUrl}/junkshops/nearby`);
    request.flush(body, { status, statusText: status === 200 ? 'OK' : 'Server Error' });
    return request;
  }

  async function selectMaterialAndLoad(shops: Junkshop[]): Promise<void> {
    stubGeolocation((success) => success(USER_POSITION));
    await createComponent();
    flushMaterials();

    component.onMaterialChange({ target: { value: '1' } } as unknown as Event);
    flushNearby({ data: shops, meta: { current_page: 1, last_page: 1 } });
    await fixture.whenStable();
    fixture.detectChanges();
  }

  it('should create', async () => {
    await createComponent();
    expect(component).toBeTruthy();
  });

  it('requests the user location automatically when the page opens, without a button', async () => {
    const watchPosition = vi.fn<GeolocationStub>();
    stubGeolocation(watchPosition);

    await createComponent();

    expect(watchPosition).toHaveBeenCalledTimes(1);
    expect(component.locatingUser()).toBe(true);
  });

  it('stores the located position and centers the map on it', async () => {
    stubGeolocation((success) => success(USER_POSITION));

    await createComponent();

    expect(component.locatingUser()).toBe(false);
    expect(component.locationError()).toBe(false);
    expect(component.userLocation()).toEqual({ latitude: 7.45, longitude: 125.81 });
    expect(component.locationMessage()).toBe('');
  });

  it('keeps the fallback location and shows an error message when permission is denied', async () => {
    const deniedError = {
      code: 1,
      PERMISSION_DENIED: 1,
      POSITION_UNAVAILABLE: 2,
      TIMEOUT: 3,
      message: 'denied',
    } as GeolocationPositionError;
    stubGeolocation((_success, failure) => failure?.(deniedError));

    await createComponent();

    expect(component.userLocation()).toBeNull();
    expect(component.locationError()).toBe(true);
    expect(component.locatingUser()).toBe(false);
    expect(component.locationMessage()).toContain('permission was denied');
  });

  it('renders real nearby junkshops from the API instead of sample cards', async () => {
    await selectMaterialAndLoad([makeShop()]);

    expect(component.shops()).toHaveLength(1);

    const element = fixture.nativeElement as HTMLElement;
    expect(element.textContent).toContain('Eco Junkshop');
    expect(element.textContent).toContain('National Highway, Poblacion');
    expect(element.textContent).toContain('1.2 km');
    expect(element.textContent).toContain('Mon-Sat 8:00 AM - 5:00 PM');
    expect(element.textContent).toContain('09171234567');
    expect(element.textContent).toContain('₱18–₱22 / kg');
    expect(element.textContent).not.toContain('Verified');
    expect(element.textContent).toContain('Cardboard');
    expect(element.textContent).not.toContain('Sample Junkshop');
    expect(element.textContent).not.toContain('placeholder');
  });

  it('handles missing optional fields gracefully', async () => {
    await selectMaterialAndLoad([
      makeShop({ id: 9, name: 'Sparse Shop', distance_km: null, phone: null, operating_hours: null, accepted_materials: undefined, prices: undefined }),
    ]);

    const card = (fixture.nativeElement as HTMLElement).querySelector('#junkshop-card-9');
    expect(card?.textContent).toContain('Sparse Shop');
    expect(card?.textContent).toContain('Not provided');
    expect(card?.textContent).not.toContain('Verified');
  });

  it('shows a loading state while the nearby search is running', async () => {
    stubGeolocation((success) => success(USER_POSITION));
    await createComponent();
    flushMaterials();

    component.onMaterialChange({ target: { value: '1' } } as unknown as Event);
    await fixture.whenStable();
    fixture.detectChanges();

    expect(component.nearbyLoading()).toBe(true);
    const element = fixture.nativeElement as HTMLElement;
    expect(element.textContent).toContain('Finding nearby junkshops');
  });

  it('shows an empty state when no shops are returned', async () => {
    await selectMaterialAndLoad([]);

    const element = fixture.nativeElement as HTMLElement;
    expect(component.shops()).toHaveLength(0);
    expect(element.textContent).toContain('No junkshops found nearby');
  });

  it('shows an error state with a working Retry button', async () => {
    stubGeolocation((success) => success(USER_POSITION));
    await createComponent();
    flushMaterials();

    component.onMaterialChange({ target: { value: '1' } } as unknown as Event);
    flushNearby({ message: 'Nearby search failed' }, 500);
    await fixture.whenStable();
    fixture.detectChanges();

    expect(component.nearbyError()).toBe('Nearby search failed');

    const retryButton = (fixture.nativeElement as HTMLElement).querySelector<HTMLButtonElement>('button');
    expect(retryButton?.textContent).toContain('Retry');

    retryButton?.click();
    await fixture.whenStable();

    // Retry re-issues the same nearby request.
    flushNearby({ data: [makeShop()], meta: { current_page: 1, last_page: 1 } });
    await fixture.whenStable();
    fixture.detectChanges();

    expect(component.nearbyError()).toBe('');
    expect(component.shops()).toHaveLength(1);
    expect((fixture.nativeElement as HTMLElement).textContent).toContain('Eco Junkshop');
  });

  it('filters loaded shops by the search box', async () => {
    await selectMaterialAndLoad([
      makeShop(),
      makeShop({ id: 8, name: 'Plastic Hub', barangay: 'Manka', distance_km: 2.5 }),
    ]);

    component.onSearchInput({ target: { value: 'Plastic' } } as unknown as Event);
    fixture.detectChanges();

    expect(component.visibleShops()).toHaveLength(1);
    expect(component.visibleShops()[0].name).toBe('Plastic Hub');

    // Scope to the card list: the map intentionally keeps markers for every loaded shop.
    const cards = Array.from((fixture.nativeElement as HTMLElement).querySelectorAll('[id^="junkshop-card-"]'));
    expect(cards).toHaveLength(1);
    expect(cards[0].textContent).toContain('Plastic Hub');
    expect(cards[0].textContent).not.toContain('Eco Junkshop');
  });

  it('sorts shops by name when the sort control changes', async () => {
    await selectMaterialAndLoad([
      makeShop({ id: 8, name: 'Plastic Hub', distance_km: 2.5 }),
      makeShop(),
    ]);

    component.onSortChange({ target: { value: 'name' } } as unknown as Event);

    expect(component.visibleShops().map((shop) => shop.name)).toEqual(['Eco Junkshop', 'Plastic Hub']);
  });

  it('centers the map on a shop and opens its popup when View on map is clicked', async () => {
    await selectMaterialAndLoad([makeShop()]);

    const map = fixture.debugElement.query(By.directive(JunkshopMap)).componentInstance as JunkshopMap;
    const focusSpy = vi.spyOn(map, 'focusShop');
    const shop = component.shops()[0];

    component.viewOnMap(shop);

    expect(component.selectedShopId()).toBe(7);
    expect(focusSpy).toHaveBeenCalledWith(shop);
  });

  it('highlights the matching card when a map marker is clicked', async () => {
    await selectMaterialAndLoad([
      makeShop(),
      makeShop({ id: 8, name: 'Plastic Hub' }),
    ]);

    component.onShopSelectedFromMap(component.shops()[1]);
    fixture.detectChanges();

    expect(component.selectedShopId()).toBe(8);

    const card = (fixture.nativeElement as HTMLElement).querySelector('#junkshop-card-8');
    expect(card?.className).toContain('border-[#006C49]');
    expect(component.cardClassList(component.shops()[1])).toContain('ring-2');
  });

  it('passes the same API data to the map that it renders as cards', async () => {
    await selectMaterialAndLoad([makeShop(), makeShop({ id: 8, name: 'Plastic Hub' })]);

    const map = fixture.debugElement.query(By.directive(JunkshopMap)).componentInstance as JunkshopMap;
    expect(map.shops.map((shop) => shop.id)).toEqual([7, 8]);
  });
});
