import { provideHttpClient } from '@angular/common/http';
import { HttpTestingController, provideHttpClientTesting } from '@angular/common/http/testing';
import { TestBed } from '@angular/core/testing';
import { environment } from '../../../../../environments/environment';
import { IdentifyWasteService } from './identify-waste.service';

describe('IdentifyWasteService', () => {
  let service: IdentifyWasteService;
  let http: HttpTestingController;

  beforeEach(() => {
    TestBed.configureTestingModule({ providers: [provideHttpClient(), provideHttpClientTesting()] });
    service = TestBed.inject(IdentifyWasteService);
    http = TestBed.inject(HttpTestingController);
  });

  afterEach(() => http.verify());

  it('posts the selected photo as multipart image data to the existing identify endpoint', () => {
    const image = new File(['image-bytes'], 'bottle.png', { type: 'image/png' });
    let identifiedName: string | null = null;

    service.identify(image).subscribe((response) => {
      identifiedName = response.data.identification.name;
    });

    const request = http.expectOne(`${environment.apiUrl}/scans/identify`);
    expect(request.request.method).toBe('POST');
    expect(request.request.body.get('identification_source')).toBe('mobilenet_v4');
    expect(request.request.body instanceof FormData).toBe(true);
    const uploadedImage = request.request.body.get('image') as File;
    expect(uploadedImage.name).toBe('bottle.png');
    expect(uploadedImage.type).toBe('image/png');
    expect(request.request.headers.has('Content-Type')).toBe(false);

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
        matched_material: null,
        reuse_suggestions: [],
        disposal_guidance: [],
        safety_warnings: [],
        catalog_candidates: [],
        created_at: '2026-10-26T00:00:00Z',
      },
    });

    expect(identifiedName).toBe('PET bottle');
  });
});
