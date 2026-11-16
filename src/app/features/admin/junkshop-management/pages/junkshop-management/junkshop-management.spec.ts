import { ComponentFixture, TestBed } from '@angular/core/testing';
import { provideHttpClient } from '@angular/common/http';
import { HttpTestingController, provideHttpClientTesting } from '@angular/common/http/testing';
import { of } from 'rxjs';
import { vi } from 'vitest';

import { JunkshopManagement } from './junkshop-management';
import { Junkshop } from '../../models/junkshop.model';
import { ConfirmationService } from '../../../../../shared/services/confirmation.service';
import { environment } from '../../../../../../environments/environment';

describe('JunkshopManagement', () => {
  let component: JunkshopManagement;
  let fixture: ComponentFixture<JunkshopManagement>;
  let httpTesting: HttpTestingController;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [JunkshopManagement],
      providers: [provideHttpClient(), provideHttpClientTesting()],
    }).compileComponents();

    fixture = TestBed.createComponent(JunkshopManagement);
    component = fixture.componentInstance;
    httpTesting = TestBed.inject(HttpTestingController);
    await fixture.whenStable();
  });

  afterEach(() => httpTesting.verify());

  function flushActiveMaterials(): void {
    const request = httpTesting.expectOne((req) => req.url === `${environment.apiUrl}/admin/materials`);
    request.flush({ data: [], meta: { current_page: 1, last_page: 1 } });
  }

  it('should create', () => {
    expect(component).toBeTruthy();
  });

  it('loads only active materials whenever Register Junkshop opens', () => {
    component.openAddModal();
    const request = httpTesting.expectOne((req) => req.url === `${environment.apiUrl}/admin/materials`);

    expect(request.request.params.get('is_active')).toBe('1');
    request.flush({ data: [
      { id: 1, name: 'Active Plastic', slug: 'active-plastic', category: 'Plastic', is_active: true },
      { id: 2, name: 'Inactive Plastic', slug: 'inactive-plastic', category: 'Plastic', is_active: false },
    ], meta: { current_page: 1, last_page: 1 } });

    expect(component.availableMaterials().map((material) => material.id)).toEqual([1]);
  });

  it('refreshes active materials on reopen and preserves an existing inactive edit relationship', () => {
    component.openAddModal();
    const addRequest = httpTesting.expectOne((req) => req.url === `${environment.apiUrl}/admin/materials`);
    addRequest.flush({ data: [], meta: { current_page: 1, last_page: 1 } });

    const shop: Junkshop = {
      id: 7,
      name: 'Existing Junkshop',
      address: 'Purok 1, Tagum City',
      barangay: null,
      city: 'Tagum City',
      province: 'Davao del Norte',
      latitude: null,
      longitude: null,
      phone: null,
      operating_hours: null,
      notes: null,
      is_active: true,
      accepted_materials: [{
        id: 8,
        name: 'Old Plastic',
        slug: 'old-plastic',
        category: 'Plastic',
        is_active: false,
        is_accepted: true,
      }],
      created_at: '',
      updated_at: '',
    };

    component.openEditModal(shop);
    const editRequest = httpTesting.expectOne((req) => req.url === `${environment.apiUrl}/admin/materials`);
    expect(editRequest.request.params.get('is_active')).toBe('1');
    editRequest.flush({ data: [], meta: { current_page: 1, last_page: 1 } });

    expect(component.availableMaterials()).toEqual([]);
    expect(component.formData().accepted_material_ids).toEqual([8]);
    expect(component.preservedInactiveMaterials().map((material) => material.id)).toEqual([8]);
    component.toggleMaterialSelection(8);
    expect(component.formData().accepted_material_ids).toEqual([8]);
  });

  describe('phone validation', () => {
    const invalidPhoneMessage = 'Please enter a valid Philippine mobile number.';

    it('strips letters and unsupported characters while typing', () => {
      component.onPhoneChange('0917abc-123!');

      expect(component.formData().phone).toBe('0917123');
    });

    it('keeps only digits with an optional leading plus sign', () => {
      component.onPhoneChange('+63 917 123 4567');
      expect(component.formData().phone).toBe('+639171234567');

      component.onPhoneChange('0917+1234567');
      expect(component.formData().phone).toBe('09171234567');
    });

    it('shows the validation message for an invalid Philippine mobile number', () => {
      component.onPhoneChange('08123456789');

      expect(component.formErrors()['phone']).toBe(invalidPhoneMessage);
    });

    it('clears the validation message for both accepted formats', () => {
      component.onPhoneChange('08123456789');
      component.onPhoneChange('09171234567');
      expect(component.formErrors()['phone']).toBeUndefined();

      component.onPhoneChange('08123456789');
      component.onPhoneChange('+639171234567');
      expect(component.formErrors()['phone']).toBeUndefined();
    });

    it('treats an empty phone number as valid because the field is optional', () => {
      component.onPhoneChange('08123456789');
      component.onPhoneChange('');

      expect(component.formErrors()['phone']).toBeUndefined();
    });

    it('blocks submission while the phone number is invalid', () => {
      const confirmSpy = vi.spyOn(TestBed.inject(ConfirmationService), 'confirm');

      component.openAddModal();
      flushActiveMaterials();
      component.onPhoneChange('12345');
      component.submitForm();

      expect(component.formErrors()['phone']).toBe(invalidPhoneMessage);
      expect(confirmSpy).not.toHaveBeenCalled();
      expect(component.submitting()).toBe(false);
    });

    it('trims the phone number before validating and submitting', () => {
      const confirmSpy = vi
        .spyOn(TestBed.inject(ConfirmationService), 'confirm')
        .mockReturnValue(of(false));

      component.openAddModal();
      flushActiveMaterials();
      component.formData.update((form) => ({
        ...form,
        name: 'GreenCycle Junkshop',
        address: 'National Highway, Apokon',
        latitude: 7.448,
        longitude: 125.804,
        phone: ' 09171234567 ',
      }));

      component.submitForm();

      expect(component.formData().phone).toBe('09171234567');
      expect(component.formErrors()['phone']).toBeUndefined();
      expect(confirmSpy).toHaveBeenCalled();
    });

    it('preserves the existing contact number when editing a junkshop', () => {
      const shop: Junkshop = {
        id: 1,
        name: 'Existing Junkshop',
        address: 'National Highway, Apokon',
        barangay: 'Apokon',
        city: 'Tagum City',
        province: 'Davao del Norte',
        latitude: 7.448,
        longitude: 125.804,
        phone: '+639171234567',
        operating_hours: null,
        notes: null,
        is_active: true,
        created_at: '',
        updated_at: '',
      };

      component.openEditModal(shop);
      flushActiveMaterials();

      expect(component.formData().phone).toBe('+639171234567');
    });
  });

  it('allows adding a junkshop without map coordinates', () => {
    const confirmSpy = vi
      .spyOn(TestBed.inject(ConfirmationService), 'confirm')
      .mockReturnValue(of(false));

    component.openAddModal();
    flushActiveMaterials();
    component.formData.update((form) => ({
      ...form,
      name: 'Location Optional Junkshop',
      address: 'National Highway, Tagum City',
    }));
    component.submitForm();

    expect(component.formData().latitude).toBeNull();
    expect(component.formData().longitude).toBeNull();
    expect(component.formErrors()['latitude']).toBeUndefined();
    expect(component.formErrors()['longitude']).toBeUndefined();
    expect(confirmSpy).toHaveBeenCalled();
  });

  it('keeps existing coordinates available to the map when editing', () => {
    const shop: Junkshop = {
      id: 2,
      name: 'Mapped Junkshop',
      address: 'National Highway, Apokon',
      barangay: 'Apokon',
      city: 'Tagum City',
      province: 'Davao del Norte',
      latitude: 7.448,
      longitude: 125.804,
      phone: null,
      operating_hours: null,
      notes: null,
      is_active: true,
      created_at: '',
      updated_at: '',
    };

    component.openEditModal(shop);
    flushActiveMaterials();

    expect(component.formData().latitude).toBe(7.448);
    expect(component.formData().longitude).toBe(125.804);
  });
});
