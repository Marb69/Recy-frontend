import { ComponentFixture, TestBed } from '@angular/core/testing';
import { provideHttpClient } from '@angular/common/http';
import { provideHttpClientTesting } from '@angular/common/http/testing';
import { of } from 'rxjs';
import { vi } from 'vitest';

import { JunkshopManagement } from './junkshop-management';
import { Junkshop } from '../../models/junkshop.model';
import { ConfirmationService } from '../../../../../shared/services/confirmation.service';

describe('JunkshopManagement', () => {
  let component: JunkshopManagement;
  let fixture: ComponentFixture<JunkshopManagement>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [JunkshopManagement],
      providers: [provideHttpClient(), provideHttpClientTesting()],
    }).compileComponents();

    fixture = TestBed.createComponent(JunkshopManagement);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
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

      expect(component.formData().phone).toBe('+639171234567');
    });
  });
});
