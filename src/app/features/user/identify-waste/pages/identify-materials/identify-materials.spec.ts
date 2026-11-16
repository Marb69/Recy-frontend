import { ComponentFixture, TestBed } from '@angular/core/testing';
import { provideHttpClient } from '@angular/common/http';
import { HttpTestingController, provideHttpClientTesting } from '@angular/common/http/testing';
import { Router, provideRouter } from '@angular/router';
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

  it('limits the change-material picker and search to the current result category', () => {
    component.result = {
      id: 50,
      status: 'completed',
      identification: { name: 'Cardboard Box', category: 'Paper', description: 'A cardboard box.', confidence: 0.9, is_uncertain: false },
      matched_material: { id: 11, name: 'Cardboard Box', slug: 'cardboard-box', category: 'Paper', description: 'A cardboard box.', recyclability: null, image_url: null, reuse_suggestions: [], disposal_guidance: [], safety_warnings: [], is_active: true, created_at: null, updated_at: null },
      reuse_suggestions: [], disposal_guidance: [], safety_warnings: [], catalog_candidates: [], created_at: null,
    };
    component.openMaterialPicker();
    http.expectOne((request) => request.url === `${environment.apiUrl}/materials` && request.params.get('page') === '1').flush({
      data: [
        { id: 11, name: 'Cardboard Box', slug: 'cardboard-box', category: 'Paper', is_active: true },
        { id: 12, name: 'Newspaper', slug: 'newspaper', category: 'Paper', is_active: true },
        { id: 21, name: 'Copper Wire', slug: 'copper-wire', category: 'Metal', is_active: true },
      ],
      meta: { current_page: 1, last_page: 1 },
    });
    fixture.detectChanges(false);

    expect(component.availableChangeMaterials().map((material) => material.id)).toEqual([11, 12]);
    component.materialPickerSearch = 'news';
    expect(component.availableChangeMaterials().map((material) => material.id)).toEqual([12]);
    expect(component.selectedChangeMaterialId).toBe(11);
    expect((fixture.nativeElement.querySelector('button[aria-pressed="true"]') as HTMLButtonElement).textContent).toContain('Selected');
  });

  it('updates the result guidance and searches nearby shops with the confirmed material ID without rescanning', () => {
    const nearbyState = TestBed.inject(IdentifyWasteNearbyStateService);
    nearbyState.location.set({ latitude: 7.448, longitude: 125.804 });
    component.result = {
      id: 51,
      status: 'completed',
      identification: { name: 'Cardboard Box', category: 'Paper', description: 'Old description', confidence: 0.9, is_uncertain: false },
      matched_material: { id: 11, name: 'Cardboard Box', slug: 'cardboard-box', category: 'Paper', description: 'Old description', recyclability: null, image_url: null, reuse_suggestions: [], disposal_guidance: [], safety_warnings: [], is_active: true, created_at: null, updated_at: null },
      reuse_suggestions: [], disposal_guidance: [], safety_warnings: [], catalog_candidates: [], created_at: null,
    };
    component.changeMaterials = [
      { id: 11, name: 'Cardboard Box', slug: 'cardboard-box', category: 'Paper', description: 'Old description', recyclability: null, image_url: null, reuse_suggestions: [], disposal_guidance: [], safety_warnings: [], is_active: true, created_at: null, updated_at: null },
      { id: 12, name: 'Newspaper', slug: 'newspaper', category: 'Paper', description: 'Newspaper description', recyclability: null, image_url: null, reuse_suggestions: ['Reuse as packing material.'], disposal_guidance: ['Keep dry.'], safety_warnings: ['Handle clean material only.'], is_active: true, created_at: null, updated_at: null },
    ];
    component.selectedChangeMaterialId = 12;

    component.confirmMaterialChange();

    expect(component.result?.matched_material?.id).toBe(12);
    expect(component.result?.identification).toMatchObject({ name: 'Newspaper', category: 'Paper', description: 'Newspaper description' });
    expect(component.result?.reuse_suggestions).toEqual(['Reuse as packing material.']);
    expect(component.result?.disposal_guidance).toEqual(['Keep dry.']);
    expect(component.result?.safety_warnings).toEqual(['Handle clean material only.']);
    const nearbyRequest = http.expectOne((request) => request.url === `${environment.apiUrl}/junkshops/nearby`);
    expect(nearbyRequest.request.params.get('material_id')).toBe('12');
    nearbyRequest.flush({ data: [] });
    http.expectNone(`${environment.apiUrl}/scans/identify`);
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
    component.openNearbyJunkshops();
    expect(component.nearbyModalOpen).toBe(true);
    fixture.detectChanges(false);
    expect(component.nearbyModalOpen).toBe(true);
    expect(fixture.nativeElement.querySelector('[role="dialog"]')).not.toBeNull();
    expect(fixture.nativeElement.textContent).toContain('Nearby Junkshops');
  });

  it('lets the user change Tin Can to Aluminum Can in the same category and uses the confirmed ID for nearby shops', () => {
    const tinCan = {
      id: 12,
      name: 'Tin Can',
      slug: 'tin-can',
      category: 'Metal',
      description: 'A recyclable tin container.',
      recyclability: 'Highly recyclable.',
      image_url: null,
      reuse_suggestions: ['Use it as a small planter.'],
      disposal_guidance: ['Rinse the can before recycling.'],
      safety_warnings: ['Watch for sharp edges.'],
      is_active: true,
      created_at: null,
      updated_at: null,
    };
    component.result = {
      id: 71,
      status: 'completed',
      identification: { name: 'Tin Can', category: 'Metal', description: tinCan.description, confidence: 0.91, is_uncertain: false },
      matched_material: tinCan,
      reuse_suggestions: tinCan.reuse_suggestions,
      disposal_guidance: tinCan.disposal_guidance,
      safety_warnings: tinCan.safety_warnings,
      catalog_candidates: [],
      created_at: null,
    };
    fixture.componentRef.changeDetectorRef.markForCheck();
    fixture.detectChanges(false);

    const navigation = vi.spyOn(TestBed.inject(Router), 'navigateByUrl').mockResolvedValue(true);
    const changeButton = fixture.nativeElement.querySelector('button[aria-haspopup="dialog"]') as HTMLButtonElement;
    changeButton.click();
    fixture.detectChanges(false);

    expect(fixture.nativeElement.querySelector('[role="dialog"]')).not.toBeNull();
    expect(navigation).not.toHaveBeenCalled();
    http.expectNone(`${environment.apiUrl}/scans/identify`);
    expect(component.result?.matched_material?.id).toBe(tinCan.id);
    expect(component.result?.identification.name).toBe('Tin Can');
    expect(fixture.nativeElement.querySelector('details[open]')).toBeNull();

    const catalogRequest = http.expectOne((request) => request.url === `${environment.apiUrl}/materials`);
    expect(catalogRequest.request.params.get('per_page')).toBe('50');
    catalogRequest.flush({
      data: [{
        id: 33,
        name: 'Aluminum Can',
        slug: 'aluminum-can',
        category: 'Metal',
        description: 'A recyclable aluminum container.',
        recyclability: 'Recyclable when clean.',
        image_url: 'https://example.test/aluminum-can.jpg',
        reuse_suggestions: ['Reuse it as a small container.'],
        disposal_guidance: ['Rinse before recycling.'],
        safety_warnings: ['Check for sharp edges.'],
        is_active: true,
        created_at: null,
        updated_at: null,
      }],
      meta: { current_page: 1, last_page: 1 },
    });
    fixture.detectChanges(false);

    const renderedPage = fixture.nativeElement as HTMLElement;
    const cancelButton = Array.from(renderedPage.querySelectorAll<HTMLButtonElement>('[role="dialog"] button'))
      .find((button) => button.textContent?.trim() === 'Cancel')!;
    cancelButton.click();
    fixture.detectChanges(false);
    expect(component.result?.matched_material?.id).toBe(tinCan.id);
    expect(component.result?.identification.name).toBe('Tin Can');

    changeButton.click();
    fixture.detectChanges(false);

    const aluminumCanOption = Array.from(renderedPage.querySelectorAll<HTMLButtonElement>('[role="dialog"] li button'))
      .find((button) => button.textContent?.includes('Aluminum Can'))!;
    aluminumCanOption.click();
    fixture.detectChanges(false);
    expect(component.result?.matched_material?.id).toBe(tinCan.id);

    const confirmButton = Array.from(renderedPage.querySelectorAll<HTMLButtonElement>('[role="dialog"] button'))
      .find((button) => button.textContent?.includes('Confirm Material'))!;
    confirmButton.click();
    fixture.detectChanges(false);

    expect(component.materialPickerOpen).toBe(false);
    expect(component.result?.matched_material?.id).toBe(33);
    expect(component.result?.identification).toEqual({ name: 'Aluminum Can', category: 'Metal', description: 'A recyclable aluminum container.', confidence: null, is_uncertain: false });
    expect(component.result?.reuse_suggestions).toEqual(['Reuse it as a small container.']);
    expect(component.result?.disposal_guidance).toEqual(['Rinse before recycling.']);
    expect(component.result?.safety_warnings).toEqual(['Check for sharp edges.']);
    expect(component.materialManuallySelected).toBe(true);
    expect(fixture.nativeElement.textContent).toContain('Aluminum Can');
    expect(fixture.nativeElement.textContent).not.toContain('Tin Can');
    http.expectNone(`${environment.apiUrl}/scans/identify`);

    const nearbyState = TestBed.inject(IdentifyWasteNearbyStateService);
    nearbyState.location.set({ latitude: 7.448, longitude: 125.804 });
    component.openNearbyJunkshops();
    fixture.detectChanges(false);
    expect(fixture.nativeElement.querySelector('[role="dialog"]')).not.toBeNull();
    const nearbyRequest = http.expectOne((request) => request.url === `${environment.apiUrl}/junkshops/nearby`);
      expect(nearbyRequest.request.params.get('material_id')).toBe('33');
    nearbyRequest.flush({
      success: true,
      nearest_junkshop: null,
      total: 2,
      data: [
        { id: 101, name: 'Aluminum Can Shop', city: 'Tagum City', distance_km: 1.2, accepted_materials: [{ id: 33, name: 'Aluminum Can', slug: 'aluminum-can', category: 'Metal' }] },
        { id: 102, name: 'Tin Can Shop', city: 'Tagum City', distance_km: 1.4, accepted_materials: [{ id: 12, name: 'Tin Can', slug: 'tin-can', category: 'Metal' }] },
      ],
    });
    expect(nearbyState.shops().map((shop) => shop.id)).toEqual([101]);
  });

  it('keeps the Identify Waste result and scroll position intact while the nearby modal opens and closes', () => {
    const cardboard = {
      id: 33,
      name: 'Cardboard',
      slug: 'cardboard',
      category: 'Paper',
      description: 'Paper-based packaging material.',
      recyclability: 'Recyclable when clean and dry.',
      image_url: null,
      reuse_suggestions: ['Reuse the box for storage.'],
      disposal_guidance: ['Flatten and place in paper recycling.'],
      safety_warnings: [],
      is_active: true,
      created_at: null,
      updated_at: null,
    };
    component.result = {
      id: 72,
      status: 'completed',
      identification: { name: 'Cardboard', category: 'Paper', description: cardboard.description, confidence: 0.9, is_uncertain: false },
      matched_material: cardboard,
      reuse_suggestions: cardboard.reuse_suggestions,
      disposal_guidance: cardboard.disposal_guidance,
      safety_warnings: [],
      catalog_candidates: [],
      created_at: null,
    };
    fixture.componentRef.changeDetectorRef.markForCheck();
    fixture.detectChanges(false);

    const main = document.createElement('main');
    main.id = 'main-content';
    main.style.overflowY = 'auto';
    Object.defineProperty(main, 'clientHeight', { value: 600 });
    Object.defineProperty(main, 'scrollHeight', { value: 1400 });
    document.body.appendChild(main);
    main.appendChild(fixture.nativeElement as HTMLElement);
    main.scrollTop = 520;
    const nearbyState = TestBed.inject(IdentifyWasteNearbyStateService);
    nearbyState.locationError.set(true);
    component.openNearbyJunkshops();
    expect(component.nearbyModalOpen).toBe(true);
    fixture.detectChanges(false);
    expect(nearbyState.result()?.matched_material?.id).toBe(33);
    expect(fixture.nativeElement.querySelector('[role="dialog"]')).not.toBeNull();
    expect(main.style.overflowY).toBe('hidden');
    expect(main.scrollTop).toBe(520);

    const closeButton = fixture.nativeElement.querySelector('.nearby-modal-close') as HTMLButtonElement;
    closeButton.click();
    fixture.detectChanges(false);

    expect(fixture.nativeElement.querySelector('[role="dialog"]')).toBeNull();
    expect(main.style.overflowY).toBe('auto');
    expect(main.scrollTop).toBe(520);
    expect(component.result?.matched_material?.name).toBe('Cardboard');
    expect(component.result?.identification.name).toBe('Cardboard');
    http.expectNone(`${environment.apiUrl}/scans/identify`);
    http.expectNone((request) => request.url === `${environment.apiUrl}/junkshops/nearby`);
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

  it('submits a corrected material from the dialog and closes only after success', () => {
    component.result = {
      id: 31,
      status: 'completed',
      identification: { name: 'Plastic', category: 'Plastic', description: null, confidence: 0.9, is_uncertain: false },
      matched_material: null,
      reuse_suggestions: [],
      disposal_guidance: [],
      safety_warnings: [],
      catalog_candidates: [],
      created_at: null,
    };
    fixture.componentRef.changeDetectorRef.markForCheck();
    fixture.detectChanges(false);

    const dialog = fixture.nativeElement.querySelector('dialog') as HTMLDialogElement;
    const showModal = vi.fn(() => dialog.setAttribute('open', ''));
    const close = vi.fn(() => dialog.removeAttribute('open'));
    Object.defineProperty(dialog, 'showModal', { configurable: true, value: showModal });
    Object.defineProperty(dialog, 'close', { configurable: true, value: close });

    component.openReportDialog(component.result!);
    expect(showModal).toHaveBeenCalledOnce();
    expect(document.body.style.overflow).toBe('hidden');
    const catalog = http.expectOne((request) => request.url === `${environment.apiUrl}/materials` && request.params.get('page') === '1');
    catalog.flush({ data: [{ id: 8, name: 'Glass Jar' }], meta: { current_page: 1, last_page: 1 } });
    fixture.detectChanges(false);

    const select = dialog.querySelector('select')!;
    select.value = '8';
    select.dispatchEvent(new Event('change', { bubbles: true }));
    expect(component.selectedCorrectMaterialId).toBe(8);
    const comments = dialog.querySelector('textarea')!;
    comments.value = 'This is a jar.';
    comments.dispatchEvent(new Event('input', { bubbles: true }));
    const submit = [...dialog.querySelectorAll('button')].find((button) => button.type === 'submit')!;
    expect(component.reportMaterials).toHaveLength(1);
    expect(component.reportLoadingMaterials).toBe(false);
    expect(submit.disabled).toBe(false);
    const form = dialog.querySelector('form')!;
    expect(form.checkValidity()).toBe(true);
    form.requestSubmit(submit);
    expect(component.submittingReport).toBe(true);

    const request = http.expectOne(`${environment.apiUrl}/identification-reports`);
    expect(request.request.method).toBe('POST');
    expect(request.request.body).toEqual({ scan_id: 31, correct_material_id: 8, comments: 'This is a jar.' });
    expect(component.submittingReport).toBe(true);
    fixture.detectChanges(false);
    expect(submit.disabled).toBe(true);
    submit.click();
    http.expectNone(`${environment.apiUrl}/identification-reports`);

    request.flush({ message: 'Report submitted.', data: { id: 4 } });
    expect(component.reportedScanId).toBe(31);
    expect(close).toHaveBeenCalledOnce();
    expect(document.body.style.overflow).toBe('');
  });

  it('keeps the dialog open and shows Laravel validation errors when the report is rejected', () => {
    component.result = {
      id: 32,
      status: 'completed',
      identification: { name: 'Plastic', category: 'Plastic', description: null, confidence: 0.9, is_uncertain: false },
      matched_material: null,
      reuse_suggestions: [],
      disposal_guidance: [],
      safety_warnings: [],
      catalog_candidates: [],
      created_at: null,
    };
    const dialog = fixture.nativeElement.querySelector('dialog') as HTMLDialogElement;
    const close = vi.fn();
    Object.defineProperty(dialog, 'showModal', { configurable: true, value: vi.fn() });
    Object.defineProperty(dialog, 'close', { configurable: true, value: close });
    component.openReportDialog(component.result);
    http.expectOne((request) => request.url === `${environment.apiUrl}/materials`).flush({
      data: [{ id: 8, name: 'Glass Jar' }],
      meta: { current_page: 1, last_page: 1 },
    });
    fixture.detectChanges(false);
    const select = dialog.querySelector('select')!;
    select.value = '8';
    select.dispatchEvent(new Event('change', { bubbles: true }));
    dialog.querySelector('form')!.dispatchEvent(new Event('submit', { bubbles: true, cancelable: true }));

    const request = http.expectOne(`${environment.apiUrl}/identification-reports`);
    request.flush(
      { message: 'The given data was invalid.', errors: { correct_material_id: ['This material is inactive.'] } },
      { status: 422, statusText: 'Unprocessable Content' },
    );

    expect(component.reportError).toBe('This material is inactive.');
    expect(component.submittingReport).toBe(false);
    expect(close).not.toHaveBeenCalled();
    expect(document.body.style.overflow).toBe('hidden');
    component.closeReportDialog();
    expect(document.body.style.overflow).toBe('');
  });

  it('explains a rate-limited report submission and keeps the dialog open', () => {
    component.result = {
      id: 34,
      status: 'completed',
      identification: { name: 'Plastic', category: 'Plastic', description: null, confidence: 0.9, is_uncertain: false },
      matched_material: null,
      reuse_suggestions: [],
      disposal_guidance: [],
      safety_warnings: [],
      catalog_candidates: [],
      created_at: null,
    };
    const dialog = fixture.nativeElement.querySelector('dialog') as HTMLDialogElement;
    const close = vi.fn();
    Object.defineProperty(dialog, 'showModal', { configurable: true, value: vi.fn() });
    Object.defineProperty(dialog, 'close', { configurable: true, value: close });
    component.openReportDialog(component.result);
    http.expectOne((request) => request.url === `${environment.apiUrl}/materials`).flush({
      data: [{ id: 8, name: 'Glass Jar' }],
      meta: { current_page: 1, last_page: 1 },
    });
    fixture.detectChanges(false);
    const select = dialog.querySelector('select')!;
    select.value = '8';
    select.dispatchEvent(new Event('change', { bubbles: true }));
    dialog.querySelector('form')!.dispatchEvent(new Event('submit', { bubbles: true, cancelable: true }));

    const request = http.expectOne(`${environment.apiUrl}/identification-reports`);
    request.flush(
      { message: 'Too Many Attempts.' },
      { status: 429, statusText: 'Too Many Requests' },
    );

    expect(component.reportError).toContain('wait a minute');
    expect(component.submittingReport).toBe(false);
    expect(close).not.toHaveBeenCalled();
  });

  it('routes an empty required-material submission through Angular validation feedback', () => {
    component.result = {
      id: 33,
      status: 'completed',
      identification: { name: 'Plastic', category: 'Plastic', description: null, confidence: 0.9, is_uncertain: false },
      matched_material: null,
      reuse_suggestions: [],
      disposal_guidance: [],
      safety_warnings: [],
      catalog_candidates: [],
      created_at: null,
    };
    const dialog = fixture.nativeElement.querySelector('dialog') as HTMLDialogElement;
    Object.defineProperty(dialog, 'showModal', { configurable: true, value: vi.fn(() => dialog.setAttribute('open', '')) });
    Object.defineProperty(dialog, 'close', { configurable: true, value: vi.fn(() => dialog.removeAttribute('open')) });
    component.openReportDialog(component.result);
    http.expectOne((request) => request.url === `${environment.apiUrl}/materials`).flush({
      data: [{ id: 8, name: 'Glass Jar' }],
      meta: { current_page: 1, last_page: 1 },
    });
    fixture.detectChanges(false);

    const dialogForm = dialog.querySelector('form')!;
    const submit = dialog.querySelector('button[type="submit"]') as HTMLButtonElement;
    expect(submit.disabled).toBe(false);
    dialogForm.requestSubmit(submit);
    expect(component.reportError).toBe('Choose the correct material before submitting.');
    expect(component.submittingReport).toBe(false);
    http.expectNone(`${environment.apiUrl}/identification-reports`);
    component.closeReportDialog();
  });

  it('does not cancel the default action of clicks inside the dialog (submit button must trigger form submission)', () => {
    component.result = {
      id: 35,
      status: 'completed',
      identification: { name: 'Plastic', category: 'Plastic', description: null, confidence: 0.9, is_uncertain: false },
      matched_material: null,
      reuse_suggestions: [],
      disposal_guidance: [],
      safety_warnings: [],
      catalog_candidates: [],
      created_at: null,
    };
    const dialog = fixture.nativeElement.querySelector('dialog') as HTMLDialogElement;
    Object.defineProperty(dialog, 'showModal', { configurable: true, value: vi.fn(() => dialog.setAttribute('open', '')) });
    Object.defineProperty(dialog, 'close', { configurable: true, value: vi.fn(() => dialog.removeAttribute('open')) });
    component.openReportDialog(component.result);
    http.expectOne((request) => request.url === `${environment.apiUrl}/materials`).flush({
      data: [{ id: 8, name: 'Glass Jar' }],
      meta: { current_page: 1, last_page: 1 },
    });
    fixture.detectChanges(false);

    // A real bubbling click on the Submit button reaches the dialog's (click)
    // backdrop-close binding. That binding must NOT return literal false:
    // Angular calls event.preventDefault() for handlers that return false,
    // which cancels the native form submission and no POST is ever sent.
    const submit = dialog.querySelector('button[type="submit"]') as HTMLButtonElement;
    const submitClick = new MouseEvent('click', { bubbles: true, cancelable: true });
    submit.dispatchEvent(submitClick);
    expect(submitClick.defaultPrevented).toBe(false);

    // The backdrop-close behavior itself must keep working.
    const backdropClick = new MouseEvent('click', { bubbles: true, cancelable: true });
    dialog.dispatchEvent(backdropClick);
    expect(backdropClick.defaultPrevented).toBe(false);
    expect(dialog.hasAttribute('open')).toBe(false);

    http.expectNone(`${environment.apiUrl}/identification-reports`);
    component.closeReportDialog();
  });
});
