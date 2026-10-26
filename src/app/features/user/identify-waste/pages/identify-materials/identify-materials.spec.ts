import { ComponentFixture, TestBed } from '@angular/core/testing';
import { provideHttpClient } from '@angular/common/http';
import { HttpTestingController, provideHttpClientTesting } from '@angular/common/http/testing';
import { provideRouter } from '@angular/router';
import { vi } from 'vitest';
import { environment } from '../../../../../../environments/environment';

import { IdentifyMaterials } from './identify-materials';

describe('IdentifyMaterials', () => {
  let component: IdentifyMaterials;
  let fixture: ComponentFixture<IdentifyMaterials>;
  let http: HttpTestingController;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [IdentifyMaterials],
      providers: [provideHttpClient(), provideHttpClientTesting(), provideRouter([])],
    }).compileComponents();

    fixture = TestBed.createComponent(IdentifyMaterials);
    component = fixture.componentInstance;
    http = TestBed.inject(HttpTestingController);
    fixture.detectChanges();
    await fixture.whenStable();
  });

  afterEach(() => {
    http.verify();
    vi.restoreAllMocks();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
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
    expect(component.uploadPreviewUrl).toBe('blob:identify-test');

    component.identify();
    expect(component.identifying).toBe(true);

    const request = http.expectOne(`${environment.apiUrl}/scans/identify`);
    expect(request.request.method).toBe('POST');
    expect(request.request.body instanceof FormData).toBe(true);
    expect((request.request.body.get('image') as File).name).toBe('bottle.png');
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
          is_active: true,
          created_at: null,
          updated_at: null,
        },
        reuse_suggestions: ['Reuse as a storage container.'],
        disposal_guidance: {
          waste_category: 'Recyclable plastic',
          preparation_steps: ['Rinse and dry the bottle.'],
          disposal_instructions: ['Place it in an accepted recycling stream.'],
          warnings: [],
        },
        created_at: '2026-10-26T00:00:00Z',
      },
    });

    fixture.detectChanges();
    expect(component.identifying).toBe(false);
    expect(component.result?.identification.name).toBe('PET bottle');
    expect(component.identificationMessage).toBe('Image analyzed successfully.');
    expect(fixture.nativeElement.textContent).toContain('PET bottle');
    expect(fixture.nativeElement.textContent).toContain('94% confidence');
    expect(fixture.nativeElement.textContent).toContain('Rinse and dry the bottle.');
    expect(fixture.nativeElement.textContent).toContain('Commonly recyclable where accepted.');
  });
});
