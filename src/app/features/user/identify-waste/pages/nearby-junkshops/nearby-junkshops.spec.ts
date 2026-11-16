import { provideHttpClient } from '@angular/common/http';
import { provideHttpClientTesting } from '@angular/common/http/testing';
import { ComponentFixture, TestBed } from '@angular/core/testing';
import { provideRouter } from '@angular/router';
import { vi } from 'vitest';
import { IdentifyWasteNearbyStateService } from '../../services/identify-waste-nearby-state.service';
import { IdentifyNearbyJunkshops } from './nearby-junkshops';

describe('IdentifyNearbyJunkshops modal mode', () => {
  let fixture: ComponentFixture<IdentifyNearbyJunkshops>;
  let component: IdentifyNearbyJunkshops;
  let state: IdentifyWasteNearbyStateService;
  let shellScroller: HTMLElement;
  let originalBodyOverflow: string;

  const cardboard = {
    id: 33,
    name: 'Cardboard',
    slug: 'cardboard',
    category: 'Paper',
    description: 'Paper packaging material.',
    recyclability: 'Recyclable when clean and dry.',
    image_url: null,
    reuse_suggestions: [],
    disposal_guidance: [],
    safety_warnings: [],
    is_active: true,
    created_at: null,
    updated_at: null,
  };

  const makeShop = (id: number, name: string, materialId: number, phone: string) => ({
    id,
    name,
    address: `${id} Recycle Street`,
    barangay: 'Magugpo East',
    city: 'Tagum City',
    province: 'Davao del Norte',
    latitude: 7.448,
    longitude: 125.804,
    phone,
    operating_hours: '8:00 AM–5:00 PM',
    distance_km: id === 1 ? 1.2 : 2.4,
    accepted_materials: [{ id: materialId, name: 'Cardboard', slug: 'cardboard', category: 'Paper' }],
    prices: [],
  });

  beforeEach(async () => {
    originalBodyOverflow = document.body.style.overflowY;
    await TestBed.configureTestingModule({
      imports: [IdentifyNearbyJunkshops],
      providers: [provideHttpClient(), provideHttpClientTesting(), provideRouter([])],
    }).compileComponents();

    fixture = TestBed.createComponent(IdentifyNearbyJunkshops);
    component = fixture.componentInstance;
    component.modalMode = true;
    state = TestBed.inject(IdentifyWasteNearbyStateService);
    state.setResult({
      id: 5,
      status: 'completed',
      identification: { name: 'Cardboard', category: 'Paper', description: cardboard.description, confidence: 0.9, is_uncertain: false },
      matched_material: cardboard,
      reuse_suggestions: [],
      disposal_guidance: [],
      safety_warnings: [],
      catalog_candidates: [],
      created_at: null,
    });
    state.locationError.set(true);
    state.nearbySearched.set(true);
    state.shops.set([
      makeShop(1, 'Closest Cardboard Shop', cardboard.id, '+63 (917) 123-4567'),
      makeShop(2, 'Second Cardboard Shop', cardboard.id, '+63 918 222 3333'),
    ]);

    shellScroller = document.createElement('main');
    shellScroller.id = 'main-content';
    shellScroller.style.overflowY = 'auto';
    document.body.appendChild(shellScroller);
    shellScroller.appendChild(fixture.nativeElement as HTMLElement);
    fixture.detectChanges();
    state.location.set({ latitude: 7.448, longitude: 125.804 });
    fixture.detectChanges();
  });

  afterEach(() => {
    fixture.destroy();
    expect(document.body.style.overflowY).toBe(originalBodyOverflow);
    shellScroller.remove();
  });

  it('renders all matching shops and keeps route and phone actions available', () => {
    const text = (fixture.nativeElement as HTMLElement).textContent ?? '';
    expect(text).toContain('Nearby Junkshops');
    expect(text).toContain('Closest Cardboard Shop');
    expect(text).toContain('Second Cardboard Shop');
    expect(text).toContain('1.2 km');
    expect(text).toContain('2.4 km');
    expect(text).toContain('Magugpo East');
    expect(text).toContain('8:00 AM–5:00 PM');
    expect((fixture.nativeElement as HTMLElement).querySelector('a[href="tel:+639171234567"]')).not.toBeNull();

    const routeAction = vi.spyOn(component, 'openRoute');
    (fixture.nativeElement as HTMLElement).querySelector<HTMLButtonElement>('.nearby-shop-actions button')?.click();
    expect(routeAction).toHaveBeenCalledWith(state.shops()[0]);
  });

  it('shows one horizontal slide at a time and updates pagination with the arrow controls', () => {
    const root = fixture.nativeElement as HTMLElement;
    expect(root.querySelectorAll('.nearby-carousel-slide')).toHaveLength(2);
    expect(root.querySelector('.nearby-carousel-viewport')?.getAttribute('aria-label')).toContain('Swipe');
    (fixture.nativeElement as HTMLElement).querySelector<HTMLButtonElement>('[aria-label="Next junkshop"]')?.click();
    expect(component.carouselIndex).toBe(1);
    fixture.detectChanges();
    expect(root.querySelector('.nearby-carousel-controls p')?.textContent?.trim()).toBe('2 of 2');
    expect(root.querySelector('.nearby-carousel-track')?.getAttribute('style')).toContain('translate3d(-100%');
  });

  it('navigates by horizontal touch swipes and clamps at the first and last result', () => {
    component.onTouchStart({ changedTouches: [{ clientX: 200, clientY: 100 }] } as unknown as TouchEvent);
    component.onTouchEnd({ changedTouches: [{ clientX: 100, clientY: 108 }] } as unknown as TouchEvent);
    expect(component.carouselIndex).toBe(1);
    component.onTouchStart({ changedTouches: [{ clientX: 100, clientY: 108 }] } as unknown as TouchEvent);
    component.onTouchEnd({ changedTouches: [{ clientX: 200, clientY: 100 }] } as unknown as TouchEvent);
    expect(component.carouselIndex).toBe(0);
  });

  it('keeps a single result on the first slide with both navigation bounds applied', () => {
    state.shops.set([makeShop(1, 'Only Cardboard Shop', cardboard.id, '+63 917 123 4567')]);
    fixture.detectChanges();
    const root = fixture.nativeElement as HTMLElement;
    expect(root.querySelectorAll('.nearby-carousel-slide')).toHaveLength(1);
    expect(root.querySelector('.nearby-carousel-controls p')?.textContent?.trim()).toBe('1 of 1');
    expect(root.querySelector<HTMLButtonElement>('[aria-label="Previous junkshop"]')?.disabled).toBe(true);
    expect(root.querySelector<HTMLButtonElement>('[aria-label="Next junkshop"]')?.disabled).toBe(true);
  });

  it('closes from the close button and backdrop while restoring page scrolling', () => {
    const close = vi.fn();
    component.close.subscribe(close);
    expect(shellScroller.style.overflowY).toBe('hidden');

    (fixture.nativeElement as HTMLElement).querySelector<HTMLButtonElement>('.nearby-modal-close')?.click();
    expect(close).toHaveBeenCalledTimes(1);
    (fixture.nativeElement as HTMLElement).querySelector<HTMLElement>('.nearby-modal-backdrop')?.click();
    expect(close).toHaveBeenCalledTimes(2);
  });
});
