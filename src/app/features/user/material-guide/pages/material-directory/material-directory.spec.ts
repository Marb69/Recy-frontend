import { ComponentFixture, TestBed } from '@angular/core/testing';
import { provideRouter } from '@angular/router';
import { of } from 'rxjs';

import { MaterialDirectory } from './material-directory';
import { MaterialGuideService } from '../../services/material-guide.service';

const material = {
  id: 1,
  name: 'PET Bottle',
  slug: 'pet-bottle',
  category: 'Plastic',
  description: 'Rinse and sort with plastic recycling.',
  recyclability: 'Recyclable',
  is_active: true,
  created_at: null,
  updated_at: null,
};

describe('MaterialDirectory', () => {
  let component: MaterialDirectory;
  let fixture: ComponentFixture<MaterialDirectory>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [MaterialDirectory],
      providers: [
        provideRouter([]),
        {
          provide: MaterialGuideService,
          useValue: {
            getCategories: () => of([]),
            getMaterials: () => of({ data: [material], meta: { current_page: 1, last_page: 1, per_page: 10, total: 1 } }),
            getMaterial: () => of(material),
          },
        },
      ],
    }).compileComponents();

    fixture = TestBed.createComponent(MaterialDirectory);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
    expect(component.materials()).toEqual([material]);
    expect(component.loading()).toBe(false);
  });

  it('renders material details from the API response', () => {
    fixture.detectChanges();
    expect((fixture.nativeElement as HTMLElement).textContent).toContain('PET Bottle');
    expect((fixture.nativeElement as HTMLElement).textContent).toContain('Rinse and sort with plastic recycling.');
  });
});
