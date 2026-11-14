import { ComponentFixture, TestBed } from '@angular/core/testing';
import { provideHttpClient } from '@angular/common/http';
import { HttpTestingController, provideHttpClientTesting } from '@angular/common/http/testing';
import { provideRouter } from '@angular/router';
import { vi } from 'vitest';
import { environment } from '../../../../../../environments/environment';
import { IdentifyWasteNearbyStateService } from '../../services/identify-waste-nearby-state.service';

import { IdentifyMaterials } from './identify-materials';

describe('IdentifyMaterials', () => {
  let component: IdentifyMaterials;
  let fixture: ComponentFixture<IdentifyMaterials>;
  let http: HttpTestingController;

  beforeEach(async () => {
    vi.stubGlobal('matchMedia', vi.fn().mockReturnValue({ matches: false }));

    await TestBed.configureTestingModule({
      imports: [IdentifyMaterials],
      providers: [provideHttpClient(), provideHttpClientTesting(), provideRouter([])],
    }).compileComponents();

    fixture = TestBed.createComponent(IdentifyMaterials);
    component = fixture.componentInstance;
    http = TestBed.inject(HttpTestingController);
    fixture.detectChanges(false);
    await fixture.whenStable();
  });

  afterEach(() => {
    http.verify();
    vi.restoreAllMocks();
    vi.unstubAllGlobals();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });

  it('shows the incorrect result action only when an identification result exists', () => {
    expect(fixture.nativeElement.textContent).not.toContain('Report Incorrect Result');

    component.result = {
      id: 31,
      status: 'completed',
      identification: {
        name: 'Plastic',
        category: 'Plastic',
        description: 'A plastic item.',
        confidence: 0.9,
        is_uncertain: false,
      },
      matched_material: null,
      reuse_suggestions: [],
      disposal_guidance: [],
      safety_warnings: [],
      catalog_candidates: [],
      created_at: null,
    };
    expect(component.identificationResult()?.id).toBe(31);
    fixture.changeDetectorRef.markForCheck();
    fixture.detectChanges();

    expect(fixture.nativeElement.textContent).toContain('Report Incorrect Result');
  });

  it('validates unsupported files without sending them to the API', () => {
    component.validateAndSet(new File(['not-an-image'], 'document.txt', { type: 'text/plain' }));

    expect(component.uploadError).toBe('Only JPG, PNG, WEBP allowed.');
    http.expectNone(`${environment.apiUrl}/scans/identify`);
  });

  it('sends an uploaded image and renders the actual identification response', () => {
    vi.spyOn(URL, 'createObjectURL').mockReturnValue('blob:identify-test');
    const image = new File(['image-bytes'], 'bottle.png', { type: 'image/png' });
    component.validateAndSet(image);
    fixture.detectChanges(false);
    expect(component.uploadPreviewUrl).toBe('blob:identify-test');
    expect(fixture.nativeElement.textContent).not.toContain('Identification method');
    expect(fixture.nativeElement.textContent).not.toContain('Gemini');

    component.identify();
    expect(component.identifying).toBe(true);

    const request = http.expectOne(`${environment.apiUrl}/scans/identify`);
    expect(request.request.method).toBe('POST');
    expect(request.request.body instanceof FormData).toBe(true);
    expect((request.request.body.get('image') as File).name).toBe('bottle.png');
    expect(request.request.body.get('identification_source')).toBe('mobilenet_v4');
    request.flush({
      message: 'Image analyzed successfully.',
      data: {
        id: 21,
        status: 'completed',
        identification: {
          name: 'PET bottle',
          category: 'Plastic',
          description: 'A plastic beverage container.',
          confidence: 0.94,
          is_uncertain: false,
        },
        matched_material: {
          id: 4,
          name: 'PET Bottle',
          slug: 'pet-bottle',
          category: 'Plastic',
          description: 'A recyclable beverage container.',
          recyclability: 'Commonly recyclable where accepted.',
          image_url: null,
          reuse_suggestions: ['Reuse as a storage container.'],
          disposal_guidance: ['Rinse and dry the bottle.', 'Place it in an accepted recycling stream.'],
          safety_warnings: ['Do not crush sharp caps.'],
          is_active: true,
          created_at: null,
          updated_at: null,
        },
        reuse_suggestions: ['Reuse as a storage container.'],
        disposal_guidance: ['Rinse and dry the bottle.', 'Place it in an accepted recycling stream.'],
        safety_warnings: ['Do not crush sharp caps.'],
        catalog_candidates: [],
        created_at: '2026-10-26T00:00:00Z',
      },
    });

    fixture.detectChanges(false);
    expect(component.identifying).toBe(false);
    expect(component.result?.identification.name).toBe('PET bottle');
    expect(component.identificationMessage).toBe('Image analyzed successfully.');
    expect(fixture.nativeElement.textContent).toContain('PET bottle');
    expect(fixture.nativeElement.textContent).toContain('94% confidence');
    expect(fixture.nativeElement.textContent).toContain('Rinse and dry the bottle.');
    expect(fixture.nativeElement.textContent).toContain('Commonly recyclable where accepted.');
  });

  it('sends only one identify request when identify is invoked repeatedly while processing', () => {
    vi.spyOn(URL, 'createObjectURL').mockReturnValue('blob:identify-test');
    component.validateAndSet(new File(['image-bytes'], 'bottle.png', { type: 'image/png' }));

    component.identify();
    component.identify();

    const request = http.expectOne(`${environment.apiUrl}/scans/identify`);
    expect(request.request.method).toBe('POST');
    request.flush({ message: 'Identification is temporarily unavailable.' }, { status: 502, statusText: 'Bad Gateway' });
    expect(component.identifying).toBe(false);
    expect(component.uploadError).toContain('temporarily unavailable');
  });


  it('uses the matched catalog ID and keeps only shops accepting that material', () => {
    component.result = { id: 30, status: 'completed', identification: { name: 'PET bottle', category: 'Plastic', description: null, confidence: 0.9, is_uncertain: false }, matched_material: { id: 4, name: 'PET Bottle', slug: 'pet-bottle', category: 'Plastic', description: null, recyclability: null, image_url: null, reuse_suggestions: [], disposal_guidance: [], safety_warnings: [], is_active: true, created_at: null, updated_at: null }, reuse_suggestions: [], disposal_guidance: [], safety_warnings: [], catalog_candidates: [], created_at: null };
    TestBed.inject(IdentifyWasteNearbyStateService).setResult(component.result);
    component.manualLocation = '7.448, 125.804';
    component.applyManualLocation();
    const request = http.expectOne((candidate) => candidate.url === environment.apiUrl + '/junkshops/nearby');
    expect(request.request.params.get('material_id')).toBe('4');
    expect(request.request.params.get('latitude')).toBe('7.448');
    expect(request.request.params.get('longitude')).toBe('125.804');
    request.flush({ data: [
      { id: 1, name: 'Farther shop', address: 'Street 1', city: 'Tagum City', province: 'Davao del Norte', latitude: 7.45, longitude: 125.81, accepted_materials: [{ id: 4, name: 'PET Bottle', slug: 'pet-bottle', category: 'Plastic' }], distance_km: 4.2, prices: [] },
      { id: 2, name: 'Nearest shop', address: 'Street 2', city: 'Tagum City', province: 'Davao del Norte', latitude: 7.45, longitude: 125.81, accepted_materials: [{ id: 4, name: 'PET Bottle', slug: 'pet-bottle', category: 'Plastic' }], distance_km: 1.1, prices: [] },
      { id: 3, name: 'Wrong material', address: 'Street 3', city: 'Tagum City', province: 'Davao del Norte', latitude: 7.45, longitude: 125.81, accepted_materials: [{ id: 8, name: 'Glass', slug: 'glass', category: 'Glass' }], distance_km: 0.5, prices: [] },
      { id: 4, name: 'Closest shop', address: 'Street 4', city: 'Tagum City', province: 'Davao del Norte', latitude: 7.45, longitude: 125.81, accepted_materials: [{ id: 4, name: 'PET Bottle', slug: 'pet-bottle', category: 'Plastic' }], distance_km: 0.2, prices: [] },
    ], meta: { current_page: 1, last_page: 1 } });
    expect(component.nearbyShops.map((shop) => shop.name)).toEqual(['Closest shop', 'Nearest shop', 'Farther shop']);
  });

  it('does not query Tagum junkshops for a location outside the supported service area', () => {
    component.result = { id: 31, status: 'completed', identification: { name: 'PET bottle', category: 'Plastic', description: null, confidence: 0.9, is_uncertain: false }, matched_material: { id: 4, name: 'PET Bottle', slug: 'pet-bottle', category: 'Plastic', description: null, recyclability: null, image_url: null, reuse_suggestions: [], disposal_guidance: [], safety_warnings: [], is_active: true, created_at: null, updated_at: null }, reuse_suggestions: [], disposal_guidance: [], safety_warnings: [], catalog_candidates: [], created_at: null };
    component.manualLocation = '8.1, 125.8';
    component.applyManualLocation();
    expect(component.nearbyShops).toEqual([]);
    expect(component.nearbyLocationMessage).toContain('only in the Tagum City area');
    http.expectNone((candidate) => candidate.url === environment.apiUrl + '/junkshops/nearby');
  });

  it('shows a safe provider failure and resets the identify button after a 503', () => {
    vi.spyOn(URL, 'createObjectURL').mockReturnValue('blob:identify-test');
    component.validateAndSet(new File(['image-bytes'], 'bottle.png', { type: 'image/png' }));
    fixture.detectChanges(false);

    component.identify();
    const request = http.expectOne(`${environment.apiUrl}/scans/identify`);
    request.flush(
      {
        message: 'The image classification service is temporarily busy. Please try again shortly.',
        scan_id: 22,
      },
      { status: 503, statusText: 'Service Unavailable' },
    );

    fixture.detectChanges(false);
    expect(component.identifying).toBe(false);
    expect(component.uploadError).toContain('temporarily busy');
    expect(fixture.nativeElement.textContent).toContain('temporarily busy');
    expect(fixture.nativeElement.textContent).toContain('Identify material');
  });

  it('explains an unmatched scan instead of silently hiding the nearby section', () => {
    component.result = { id: 32, status: 'completed', identification: { name: 'Mystery item', category: 'Unknown', description: null, confidence: 0.4, is_uncertain: true }, matched_material: null, reuse_suggestions: [], disposal_guidance: [], safety_warnings: [], catalog_candidates: [], created_at: null };
    // OnPush: direct assignment must mark the view dirty before change detection runs.
    fixture.componentRef.changeDetectorRef.markForCheck();
    fixture.detectChanges(false);

    const text = fixture.nativeElement.textContent as string;
    expect(text).toContain('No catalog material matched this scan');
    expect(text).toContain('browse the material directory');
    expect(component.result?.matched_material).toBeNull();
  });

  it('shows catalog descriptions for uncertain predictions and reveals nearby shops after confirmation', () => {
    const candidate = {
      id: 13,
      name: 'Plastic Bottle',
      slug: 'plastic-bottle',
      category: 'Plastic',
      description: 'Used plastic bottles commonly made from PET.',
      recyclability: 'Depends on local acceptance.',
      image_url: null,
      reuse_suggestions: [],
      disposal_guidance: [],
      safety_warnings: [],
      is_active: true,
      created_at: null,
      updated_at: null,
    };
    component.result = {
      id: 35,
      status: 'completed',
      identification: { name: 'Plastic', category: 'Plastic', description: 'Low confidence prediction.', confidence: 0.3549, is_uncertain: true },
      matched_material: null,
      reuse_suggestions: [],
      disposal_guidance: [],
      safety_warnings: [],
      catalog_candidates: [candidate],
      created_at: null,
    };
    fixture.componentRef.changeDetectorRef.markForCheck();
    fixture.detectChanges(false);

    expect(fixture.nativeElement.textContent).toContain('Used plastic bottles commonly made from PET.');
    component.selectCandidate(candidate);
    fixture.detectChanges(false);
    expect(component.result?.matched_material?.id).toBe(candidate.id);
    expect(fixture.nativeElement.textContent).toContain('Nearby junkshops');
  });

  it('does not fire the geolocation prompt or a nearby request right after identify succeeds', () => {
    vi.spyOn(URL, 'createObjectURL').mockReturnValue('blob:identify-test');
    const geolocation = navigator.geolocation;
    const getCurrentPosition = vi.fn();
    Object.defineProperty(navigator, 'geolocation', { value: { getCurrentPosition }, configurable: true });

    component.validateAndSet(new File(['image-bytes'], 'bottle.png', { type: 'image/png' }));
    fixture.detectChanges(false);
    component.identify();
    const request = http.expectOne(`${environment.apiUrl}/scans/identify`);
    request.flush({
      message: 'Image analyzed successfully.',
      data: {
        id: 33,
        status: 'completed',
        identification: { name: 'PET bottle', category: 'Plastic', description: null, confidence: 0.9, is_uncertain: false },
        matched_material: { id: 4, name: 'PET Bottle', slug: 'pet-bottle', category: 'Plastic', description: null, recyclability: null, image_url: null, reuse_suggestions: [], disposal_guidance: [], safety_warnings: [], is_active: true, created_at: null, updated_at: null },
        reuse_suggestions: [],
        disposal_guidance: [],
        safety_warnings: [],
        catalog_candidates: [],
        created_at: null,
      },
    });

    expect(getCurrentPosition).not.toHaveBeenCalled();
    http.expectNone((candidate) => candidate.url === environment.apiUrl + '/junkshops/nearby');
    Object.defineProperty(navigator, 'geolocation', { value: geolocation, configurable: true });
  });

  it('parses a pasted Google Maps share link as the search location', () => {
    component.result = { id: 34, status: 'completed', identification: { name: 'PET bottle', category: 'Plastic', description: null, confidence: 0.9, is_uncertain: false }, matched_material: { id: 4, name: 'PET Bottle', slug: 'pet-bottle', category: 'Plastic', description: null, recyclability: null, image_url: null, reuse_suggestions: [], disposal_guidance: [], safety_warnings: [], is_active: true, created_at: null, updated_at: null }, reuse_suggestions: [], disposal_guidance: [], safety_warnings: [], catalog_candidates: [], created_at: null };
    TestBed.inject(IdentifyWasteNearbyStateService).setResult(component.result);
    component.manualLocation = 'https://www.google.com/maps/place/Tagum/@7.4480,125.8040,15z/data=!3m1!4b1';
    component.applyManualLocation();

    const request = http.expectOne((candidate) => candidate.url === environment.apiUrl + '/junkshops/nearby');
    expect(request.request.params.get('latitude')).toBe('7.448');
    expect(request.request.params.get('longitude')).toBe('125.804');
    request.flush({ data: [] });
    expect(component.nearbyLocationMessage).toBe('Using the location you entered.');
  });

  it('rejects an unparseable pasted location with a helpful message', () => {
    component.manualLocation = 'Tagum City hall';
    component.applyManualLocation();

    expect(component.nearbyLocationMessage).toContain('paste a Google Maps link');
    http.expectNone((candidate) => candidate.url === environment.apiUrl + '/junkshops/nearby');
  });

  it('hides the "What you’ll see here" explainer once a result exists', () => {
    expect(fixture.nativeElement.textContent).toContain('What you’ll see here');

    component.result = { id: 35, status: 'completed', identification: { name: 'PET bottle', category: 'Plastic', description: null, confidence: 0.9, is_uncertain: false }, matched_material: null, reuse_suggestions: [], disposal_guidance: [], safety_warnings: [], catalog_candidates: [], created_at: null };
    // OnPush: direct assignment must mark the view dirty before change detection runs.
    fixture.componentRef.changeDetectorRef.markForCheck();
    fixture.detectChanges(false);

    expect(fixture.nativeElement.textContent).not.toContain('What you’ll see here');
    expect(fixture.nativeElement.textContent).toContain('PET bottle');
  });

  it('links expired verified prices with a confirmation warning', () => {
    const past = { id: 1, material_id: 4, min_price: 10, max_price: null, unit: 'kg', currency: 'PHP', is_verified: true, observed_at: '2026-01-01', valid_until: '2026-02-01' };
    const current = { id: 2, material_id: 4, min_price: 12, max_price: null, unit: 'kg', currency: 'PHP', is_verified: true, observed_at: null, valid_until: null };

    expect(component.priceExpired(past as never)).toBe(true);
    expect(component.priceExpired(current as never)).toBe(false);
  });

  it('falls back to a friendly message when there is no identification result', () => {
    component.result = null;
    fixture.componentRef.changeDetectorRef.markForCheck();
    fixture.detectChanges(false);

    const card = fixture.nativeElement.querySelector('.identify-result-card') as HTMLElement;
    const text = card.textContent as string;
    expect(text).toContain('Unable to identify this material. Please try another clear photo or browse the material directory.');
    expect(text).not.toContain('undefined');
    expect(text).not.toContain('null');
    expect(text).not.toContain('MobileNet');
  });

  it('falls back when the identification payload itself is missing', () => {
    component.result = {
      id: 36,
      status: 'completed',
      identification: null as never,
      matched_material: null,
      reuse_suggestions: [],
      disposal_guidance: [],
      safety_warnings: [],
      catalog_candidates: [],
      created_at: null,
    };
    fixture.componentRef.changeDetectorRef.markForCheck();
    fixture.detectChanges(false);

    expect(fixture.nativeElement.textContent).toContain('Unable to identify this material. Please try another clear photo or browse the material directory.');
  });

  it('shows the description fallback when no description is available', () => {
    component.result = { id: 37, status: 'completed', identification: { name: 'PET bottle', category: 'Plastic', description: null, confidence: 0.9, is_uncertain: false }, matched_material: { id: 4, name: 'PET Bottle', slug: 'pet-bottle', category: 'Plastic', description: null, recyclability: null, image_url: null, reuse_suggestions: [], disposal_guidance: [], safety_warnings: [], is_active: true, created_at: null, updated_at: null }, reuse_suggestions: ['Reuse it as a storage container.'], disposal_guidance: ['Rinse and dry it.'], safety_warnings: [], catalog_candidates: [], created_at: null };
    fixture.componentRef.changeDetectorRef.markForCheck();
    fixture.detectChanges(false);

    const text = fixture.nativeElement.textContent as string;
    expect(text).toContain('No description is available for this material yet.');
    expect(text).not.toContain('Description is not available yet');
  });

  it('hides the confidence badge instead of rendering an invalid value', () => {
    component.result = { id: 38, status: 'completed', identification: { name: 'Glass', category: 'Glass', description: 'A glass container.', confidence: null, is_uncertain: false }, matched_material: null, reuse_suggestions: [], disposal_guidance: [], safety_warnings: [], catalog_candidates: [], created_at: null };
    fixture.componentRef.changeDetectorRef.markForCheck();
    fixture.detectChanges(false);

    expect(fixture.nativeElement.textContent).not.toContain('% confidence');
    expect(component.confidencePercent({ confidence: null })).toBeNull();
    expect(component.confidencePercent({ confidence: Number.NaN })).toBeNull();
    expect(component.confidencePercent(undefined)).toBeNull();
    expect(component.confidencePercent({ confidence: 1.4 })).toBeNull();
    expect(component.confidencePercent({ confidence: 0.94 })).toBe(94);
  });

  it('never renders internal AI model names or model-scoring wording', () => {
    component.result = {
      id: 39,
      status: 'completed',
      identification: {
        name: 'Plastic',
        category: 'Plastic',
        description: 'MobileNetV4 suggested Plastic with a 42.00% model score. The result is uncertain; verify the material manually.',
        confidence: 0.42,
        is_uncertain: true,
      },
      matched_material: null,
      reuse_suggestions: [],
      disposal_guidance: [],
      safety_warnings: [],
      catalog_candidates: [],
      created_at: null,
    };
    fixture.componentRef.changeDetectorRef.markForCheck();
    fixture.detectChanges(false);

    const text = fixture.nativeElement.textContent as string;
    expect(text).not.toContain('MobileNetV4');
    expect(text).not.toContain('model score');
    expect(text).toContain('The result is uncertain. Check the item carefully before handling or disposal.');
    expect(text).toContain('42% confidence');
  });

  it('explains a prediction without catalog guidance and points to the directory', () => {
    component.result = { id: 40, status: 'completed', identification: { name: 'Paper', category: 'Paper', description: null, confidence: 0.88, is_uncertain: false }, matched_material: null, reuse_suggestions: [], disposal_guidance: [], safety_warnings: [], catalog_candidates: [], created_at: null };
    fixture.componentRef.changeDetectorRef.markForCheck();
    fixture.detectChanges(false);

    const text = fixture.nativeElement.textContent as string;
    expect(text).toContain('No catalog guidance is available for this prediction. You can browse the material directory for more information.');
    expect(text).toContain('Reuse suggestions are not available yet.');
    expect(text).toContain('Recycling guidance is not available yet. Please check with a local recycling facility for proper handling.');
  });
});
