import { TestBed } from '@angular/core/testing';
import { of } from 'rxjs';
import { vi } from 'vitest';
import { AuthService } from '../../../../../core/auth/auth.service';
import { ConfirmationService } from '../../../../../shared/services/confirmation.service';
import { NotificationService } from '../../../../../shared/services/notification.service';
import { ProfileService } from '../../services/profile.service';
import { AdminProfile } from './admin-profile';

describe('AdminProfile password validation', () => {
  let component: AdminProfile;
  let profileService: { updateProfile: ReturnType<typeof vi.fn>; changePassword: ReturnType<typeof vi.fn> };

  beforeEach(() => {
    profileService = {
      updateProfile: vi.fn(() => of({ message: 'Profile updated.' })),
      changePassword: vi.fn(() => of({ message: 'Password changed.' })),
    };
    TestBed.configureTestingModule({
      providers: [
        {
          provide: AuthService,
          useValue: {
            getCurrentUser: () => of({
              id: 7,
              name: 'Admin User',
              email: 'admin@example.com',
              role: 'admin',
              created_at: '2026-01-01T00:00:00Z',
            }),
          },
        },
        { provide: ProfileService, useValue: profileService },
        { provide: NotificationService, useValue: { success: vi.fn(), error: vi.fn() } },
        { provide: ConfirmationService, useValue: { confirm: () => of(false) } },
      ],
    });
    component = TestBed.runInInjectionContext(() => new AdminProfile());
  });

  function enter(field: 'current_password' | 'password' | 'password_confirmation', value: string): void {
    component.onPasswordDraftChange(field, { target: { value } } as unknown as Event);
  }

  it('shows field-specific required errors only after submission', () => {
    expect(component.passwordErrors()).toEqual({});
    component.savePassword();

    expect(component.passwordErrors()).toEqual({
      current_password: 'Enter your current password.',
      password: 'Enter a new password.',
      password_confirmation: 'Confirm your new password.',
    });
    expect(profileService.changePassword).not.toHaveBeenCalled();
  });

  it('treats whitespace-only current passwords as empty and validates on blur', () => {
    enter('current_password', '   ');
    component.onPasswordBlur('current_password');

    expect(component.passwordErrors()['current_password']).toBe('Enter your current password.');
  });

  it.each([
    ['too short', 'Aa1!'],
    ['missing uppercase', 'newpassw0rd!'],
    ['missing lowercase', 'NEWPASSW0RD!'],
    ['missing number', 'NewPassword!'],
    ['missing symbol', 'NewPassw0rd'],
  ])('rejects a new password %s', (_caseName, newPassword) => {
    enter('current_password', 'ExistingPass1!');
    enter('password', newPassword);
    enter('password_confirmation', newPassword);
    component.savePassword();

    expect(component.passwordErrors()['password']).toContain('at least 8 characters');
    expect(profileService.changePassword).not.toHaveBeenCalled();
  });

  it('shows and clears a confirmation mismatch when the value is corrected', () => {
    enter('current_password', 'ExistingPass1!');
    enter('password', 'NewPassw0rd!');
    enter('password_confirmation', 'OtherPassw0rd!');
    component.onPasswordBlur('password_confirmation');
    expect(component.passwordErrors()['password_confirmation']).toBe('Passwords do not match.');

    enter('password_confirmation', 'NewPassw0rd!');
    expect(component.passwordErrors()['password_confirmation']).toBeUndefined();
  });

  it('rejects reusing the current password and clears fields after a successful update', () => {
    enter('current_password', 'SamePassw0rd!');
    enter('password', 'SamePassw0rd!');
    enter('password_confirmation', 'SamePassw0rd!');
    component.savePassword();
    expect(component.passwordErrors()['password']).toContain('different from your current password');
    expect(profileService.changePassword).not.toHaveBeenCalled();

    enter('password', 'NewPassw0rd!');
    enter('password_confirmation', 'NewPassw0rd!');
    component.savePassword();

    expect(profileService.changePassword).toHaveBeenCalledWith({
      current_password: 'SamePassw0rd!',
      password: 'NewPassw0rd!',
      password_confirmation: 'NewPassw0rd!',
    });
    expect(component.passwordDraft()).toEqual({ current_password: '', password: '', password_confirmation: '' });
  });

  it('submits through the Update Password button and restores the button after an API failure', () => {
    const fixture = TestBed.createComponent(AdminProfile);
    fixture.detectChanges();

    const button = fixture.nativeElement.querySelector('button[type="submit"]') as HTMLButtonElement;
    expect(button.textContent).toContain('Update password');
    expect(button.disabled).toBe(false);

    button.click();
    fixture.detectChanges();
    expect(fixture.nativeElement.textContent).toContain('Enter your current password.');
    expect(profileService.changePassword).not.toHaveBeenCalled();

    const values: Record<string, string> = {
      'current-password': 'ExistingPass1!',
      'new-password': 'NewPassw0rd!',
      'confirm-password': 'NewPassw0rd!',
    };
    for (const [id, value] of Object.entries(values)) {
      const input = fixture.nativeElement.querySelector(`#${id}`) as HTMLInputElement;
      input.value = value;
      input.dispatchEvent(new Event('input', { bubbles: true }));
    }
    profileService.changePassword.mockReturnValue(of({ message: 'Password changed.' }));
    fixture.detectChanges();

    (fixture.nativeElement.querySelector('button[type="submit"]') as HTMLButtonElement).click();
    fixture.detectChanges();

    expect(profileService.changePassword).toHaveBeenCalledWith({
      current_password: 'ExistingPass1!',
      password: 'NewPassw0rd!',
      password_confirmation: 'NewPassw0rd!',
    });
    expect((fixture.nativeElement.querySelector('#current-password') as HTMLInputElement).value).toBe('');

    profileService.changePassword.mockReturnValue({
      subscribe: (observer: { error: (error: unknown) => void }) => {
        observer.error({ error: { errors: { current_password: ['The current password you entered is incorrect.'] } } });
      },
    } as never);
    for (const [id, value] of Object.entries(values)) {
      const input = fixture.nativeElement.querySelector(`#${id}`) as HTMLInputElement;
      input.value = value;
      input.dispatchEvent(new Event('input', { bubbles: true }));
    }
    fixture.detectChanges();
    (fixture.nativeElement.querySelector('button[type="submit"]') as HTMLButtonElement).click();
    fixture.detectChanges();

    expect(fixture.nativeElement.textContent).toContain('The current password you entered is incorrect.');
    expect((fixture.nativeElement.querySelector('button[type="submit"]') as HTMLButtonElement).disabled).toBe(false);
  });
});
