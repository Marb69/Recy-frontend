import { ComponentFixture, TestBed } from '@angular/core/testing';
import { of } from 'rxjs';
import { PriceManagment } from './price-managment';
import { MaterialPrice } from '../../models/material-price.model';
import { MaterialPriceService } from '../../services/material-price.service';
import { MaterialService } from '../../../material-management/services/material.service';
import { ConfirmationService } from '../../../../../shared/services/confirmation.service';
import { NotificationService } from '../../../../../shared/services/notification.service';
import { HttpClient } from '@angular/common/http';
import { vi } from 'vitest';

describe('PriceManagment material selection', () => {
  let component: PriceManagment;
  let fixture: ComponentFixture<PriceManagment>;
  let materialService: { getMaterials: ReturnType<typeof vi.fn> };
  let confirmMock: ReturnType<typeof vi.fn>;
  let createMock: ReturnType<typeof vi.fn>;

  beforeEach(async () => {
    materialService = { getMaterials: vi.fn() };
    confirmMock = vi.fn(() => of(false));
    createMock = vi.fn(() => of({ message: 'Created', data: {} as MaterialPrice }));
    materialService.getMaterials.mockReturnValue(of({
      data: [
        { id: 1, name: 'PET', slug: 'pet', category: 'Plastic', is_active: true },
        { id: 2, name: 'Old material', slug: 'old-material', category: 'Paper', is_active: false },
      ],
      meta: { current_page: 1, last_page: 1 },
    }) as any);

    await TestBed.configureTestingModule({
      imports: [PriceManagment],
      providers: [
        { provide: MaterialService, useValue: materialService },
        { provide: MaterialPriceService, useValue: {
          getMaterialPrices: () => of({ data: [], meta: {} }),
          create: createMock,
        } },
        { provide: HttpClient, useValue: { get: () => of({ data: [] }) } },
        { provide: ConfirmationService, useValue: { confirm: confirmMock } },
        { provide: NotificationService, useValue: {} },
      ],
    }).compileComponents();

    fixture = TestBed.createComponent(PriceManagment);
    component = fixture.componentInstance;
    fixture.detectChanges();
    await fixture.whenStable();
  });

  it('requests active materials afresh when Add Price Record opens and excludes inactive materials', () => {
    component.openAddModal();

    expect(materialService.getMaterials).toHaveBeenCalledWith({ is_active: true, page: 1, per_page: 50 });
    expect(component.materials.map((material) => material.id)).toEqual([1]);
  });

  it('normalizes a native select string ID before validating an active material', () => {
    confirmMock.mockReturnValue(of(true));
    component.openAddModal();
    component.formData.update((form) => ({ ...form, material_id: '1' as unknown as number }));

    component.submitForm();

    expect(component.formData().material_id).toBe(1);
    expect(component.formErrors()['material_id']).toBeUndefined();
    expect(confirmMock).toHaveBeenCalled();
    expect(createMock).toHaveBeenCalledWith(expect.objectContaining({ material_id: 1 }));
  });

  it('refreshes the active material list on every Add modal opening', () => {
    component.openAddModal();
    component.closeModal();
    component.openAddModal();

    expect(materialService.getMaterials).toHaveBeenCalledTimes(2);
  });

  it('keeps the current inactive material on an existing price while offering only active reassignment choices', () => {
    const price = {
      id: 21,
      junkshop_id: 4,
      material_id: 2,
      material: { id: 2, name: 'Old material', slug: 'old-material', is_active: false },
      min_price: 10,
      max_price: 20,
      unit: 'kg',
      currency: 'PHP',
      source: 'Historical record',
      observed_at: '2026-01-01',
      valid_until: null,
      is_verified: true,
      created_at: '',
      updated_at: '',
    } as MaterialPrice;

    component.openEditModal(price);

    expect(materialService.getMaterials).toHaveBeenCalledWith({ is_active: true, page: 1, per_page: 50 });
    expect(component.materials.map((material) => material.id)).toEqual([1]);
    expect(component.preservedExistingMaterial()?.id).toBe(2);
    expect(component.formData().material_id).toBe(2);
  });
});
