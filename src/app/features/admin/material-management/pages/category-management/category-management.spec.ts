import { ComponentFixture, TestBed } from '@angular/core/testing';
import { provideHttpClient } from '@angular/common/http';
import { HttpTestingController, provideHttpClientTesting } from '@angular/common/http/testing';
import { By } from '@angular/platform-browser';
import { of } from 'rxjs';
import { vi } from 'vitest';

import { environment } from '../../../../../../environments/environment';
import { ConfirmationService } from '../../../../../shared/services/confirmation.service';
import { NotificationService } from '../../../../../shared/services/notification.service';
import { MaterialCategory } from '../../model/material-category.model';
import { CategoryManagement } from './category-management';

const CATEGORIES_URL = `${environment.apiUrl}/admin/material-categories`;

const confirmMock = vi.fn(() => of(true));
const setLoadingMock = vi.fn();
const successMock = vi.fn();
const errorMock = vi.fn();

function makeCategory(overrides: Partial<MaterialCategory> = {}): MaterialCategory {
  return {
    id: 1,
    name: 'Plastic',
    slug: 'plastic',
    description: 'Bottles and containers',
    ml_class: 'plastic',
    is_active: true,
    ...overrides,
  };
}

describe('CategoryManagement', () => {
  let component: CategoryManagement;
  let fixture: ComponentFixture<CategoryManagement>;
  let httpTesting: HttpTestingController;

  beforeEach(async () => {
    vi.clearAllMocks();
    confirmMock.mockReturnValue(of(true));

    await TestBed.configureTestingModule({
      imports: [CategoryManagement],
      providers: [
        provideHttpClient(),
        provideHttpClientTesting(),
        { provide: ConfirmationService, useValue: { confirm: confirmMock, setLoading: setLoadingMock } },
        { provide: NotificationService, useValue: { success: successMock, error: errorMock, info: vi.fn(), warning: vi.fn() } },
      ],
    }).compileComponents();

    httpTesting = TestBed.inject(HttpTestingController);
    fixture = TestBed.createComponent(CategoryManagement);
    component = fixture.componentInstance;
  });

  afterEach(() => httpTesting.verify());

  async function show(categories: MaterialCategory[]): Promise<void> {
    fixture.detectChanges(); // triggers ngOnInit -> GET categories
    httpTesting.expectOne(CATEGORIES_URL).flush({ data: categories });
    fixture.detectChanges();
    await fixture.whenStable();
  }

  it('should create', async () => {
    await show([]);
    expect(component).toBeTruthy();
  });

  it('uses trash icon with disabled state for inactive items', async () => {
    const active = makeCategory();
    const inactive = makeCategory({ id: 2, name: 'Glass', slug: 'glass', is_active: false });
    await show([active, inactive]);

    // Desktop + mobile both render deactivate button for active item
    const deactivateButtons = fixture.debugElement.queryAll(By.css('button[aria-label="Deactivate category"]'));
    expect(deactivateButtons.length).toBe(2);
    expect(deactivateButtons[0].nativeElement.disabled).toBe(false);

    // Desktop + mobile both render disabled button for inactive item
    const disabledButtons = fixture.debugElement.queryAll(By.css('button[aria-label="Category is already inactive"]'));
    expect(disabledButtons.length).toBe(2);
    expect(disabledButtons[0].nativeElement.disabled).toBe(true);

    // Verify trash icon exists
    const trashIcon = deactivateButtons[0].query(By.css('polyline[points="3 6 5 6 21 6"]'));
    expect(trashIcon).toBeTruthy();
  });

  it('deactivates category through confirmation and DELETE', async () => {
    const active = makeCategory();
    await show([active]);

    const deactivateButton = fixture.debugElement.query(By.css('button[aria-label="Deactivate category"]'));
    deactivateButton.nativeElement.click();
    fixture.detectChanges();

    expect(confirmMock).toHaveBeenCalledWith(expect.objectContaining({
      title: 'Deactivate Category',
      confirmText: 'Deactivate',
      type: 'warning',
    }));

    const deleteRequest = httpTesting.expectOne(`${CATEGORIES_URL}/1`);
    expect(deleteRequest.request.method).toBe('DELETE');
    deleteRequest.flush({ message: 'Category deactivated.' });
    fixture.detectChanges();
    await fixture.whenStable();

    expect(successMock).toHaveBeenCalledWith('Category "Plastic" deactivated successfully');
    expect(component.categories()[0].is_active).toBe(false);
  });

  it('does not call the API when deactivation is cancelled', async () => {
    confirmMock.mockReturnValue(of(false));
    await show([makeCategory()]);

    fixture.debugElement.query(By.css('button[aria-label="Deactivate category"]')).nativeElement.click();
    fixture.detectChanges();

    expect(confirmMock).toHaveBeenCalled();
    expect(httpTesting.match((req) => req.url.includes('/admin/material-categories')).length).toBe(0);
    expect(successMock).not.toHaveBeenCalled();
  });

  it('disables deactivate button for inactive categories', async () => {
    const inactive = makeCategory({ id: 2, name: 'Glass', slug: 'glass', is_active: false });
    await show([inactive]);

    const disabledButton = fixture.debugElement.query(By.css('button[aria-label="Category is already inactive"]'));
    expect(disabledButton.nativeElement.disabled).toBe(true);
    expect(disabledButton.nativeElement.classList.contains('disabled:opacity-45')).toBe(true);
  });

  it('renders trash icon for deactivation with proper disabled state', async () => {
    const active = makeCategory();
    await show([active]);

    const trashIcons = fixture.debugElement.queryAll(By.css('polyline[points="3 6 5 6 21 6"]'));
    expect(trashIcons.length).toBe(1);

    const deactivateButton = fixture.debugElement.query(By.css('button[aria-label="Deactivate category"]'));
    expect(deactivateButton.nativeElement.disabled).toBe(false);
  });
});
