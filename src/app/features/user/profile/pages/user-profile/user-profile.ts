import { HttpErrorResponse } from '@angular/common/http';
import { Component, ElementRef, OnInit, ViewChild, computed, inject, signal } from '@angular/core';
import { Router } from '@angular/router';
import { finalize } from 'rxjs';
import { AuthService, AuthUser } from '../../../../../core/auth/auth.service';
import { UserPasswordChange, UserProfileService, UserProfileUpdate } from '../../services/user-profile.service';
import { UserSidebarService } from '../../../sidebar/services/user-sidebar.service';

type PasswordField = keyof UserPasswordChange;

@Component({
  selector: 'app-user-profile',
  standalone: true,
  templateUrl: './user-profile.html',
  styleUrl: './user-profile.css',
})
export class UserProfile implements OnInit {
  private readonly auth = inject(AuthService);
  private readonly profileService = inject(UserProfileService);
  private readonly sidebarService = inject(UserSidebarService);
  private readonly router = inject(Router);

  @ViewChild('signOutDialog') private signOutDialog?: ElementRef<HTMLDialogElement>;

  readonly user = signal<AuthUser | null>(null);
  readonly loading = signal(true);
  readonly loadError = signal('');
  readonly editingProfile = signal(false);
  readonly savingProfile = signal(false);
  readonly profileDraft = signal<UserProfileUpdate>({ name: '', email: '' });
  readonly profileErrors = signal<Record<string, string>>({});
  readonly passwordForm = signal<UserPasswordChange>({
    current_password: '',
    password: '',
    password_confirmation: '',
  });
  readonly savingPassword = signal(false);
  readonly passwordError = signal('');
  readonly passwordSuccess = signal('');
  readonly passwordPanelOpen = signal(false);
  readonly securityPanelOpen = signal(false);
  readonly signingOut = signal(false);
  // Mirrors the currently configured version in frontend/package.json.
  readonly appVersion = 'v0.0.0';

  readonly initials = computed(() => {
    const words = (this.user()?.name ?? '').trim().split(/\s+/).filter(Boolean);
    if (!words.length) return '?';
    return `${words[0][0]}${words.length > 1 ? words[words.length - 1][0] : ''}`.toUpperCase();
  });
  readonly accountRole = computed(() => {
    const user = this.user();
    if (!user) return '';
    if (user.is_admin || user.role?.trim().toLowerCase() === 'admin') return 'Administrator';
    return user.role?.trim() || '';
  });
  readonly memberSince = computed(() => {
    const createdAt = this.user()?.created_at;
    if (!createdAt) return '';
    const date = new Date(createdAt);
    return Number.isNaN(date.getTime())
      ? ''
      : date.toLocaleDateString(undefined, { year: 'numeric', month: 'long' });
  });

  ngOnInit(): void {
    this.loadProfile();
  }

  loadProfile(): void {
    this.loading.set(true);
    this.loadError.set('');
    this.auth.getCurrentUser().pipe(finalize(() => this.loading.set(false))).subscribe({
      next: (user) => this.user.set(user),
      error: () => this.loadError.set('We could not load your account details. Check your connection and try again.'),
    });
  }

  onPasswordInput(field: PasswordField, event: Event): void {
    const value = (event.target as HTMLInputElement).value;
    this.passwordForm.update((form) => ({ ...form, [field]: value }));
    this.passwordError.set('');
    this.passwordSuccess.set('');
  }

  togglePasswordPanel(): void {
    this.passwordPanelOpen.update((open) => !open);
    this.passwordError.set('');
    this.passwordSuccess.set('');
  }

  toggleSecurityPanel(): void {
    this.securityPanelOpen.update((open) => !open);
  }

  startEditingProfile(): void {
    const account = this.user();
    if (!account || this.savingProfile()) return;
    this.profileDraft.set({ name: account.name, email: account.email });
    this.profileErrors.set({});
    this.editingProfile.set(true);
  }

  cancelProfileEdit(): void {
    if (this.savingProfile()) return;
    this.editingProfile.set(false);
    this.profileErrors.set({});
  }

  onProfileInput(field: keyof UserProfileUpdate, event: Event): void {
    const value = (event.target as HTMLInputElement).value;
    this.profileDraft.update((draft) => ({ ...draft, [field]: value }));
    this.profileErrors.update((errors) => ({ ...errors, [field]: '' }));
  }

  saveProfile(): void {
    const account = this.user();
    if (!account || this.savingProfile()) return;
    const payload = {
      name: this.profileDraft().name.trim(),
      email: this.profileDraft().email.trim(),
    };
    if (!payload.name || !payload.email) {
      this.profileErrors.set({ _general: 'Enter both your name and email address.' });
      return;
    }

    this.profileErrors.set({});
    this.savingProfile.set(true);
    this.profileService.updateProfile(payload)
      .pipe(finalize(() => this.savingProfile.set(false)))
      .subscribe({
        next: (response) => {
          const updatedUser = response.user ?? { ...account, ...payload };
          this.user.set(updatedUser);
          this.sidebarService.updateAccount(updatedUser);
          this.profileDraft.set({ name: updatedUser.name, email: updatedUser.email });
          this.editingProfile.set(false);
        },
        error: (error: HttpErrorResponse) => {
          const validationErrors = error.error?.errors as Record<string, string[]> | undefined;
          const fieldErrors = Object.fromEntries(
            Object.entries(validationErrors ?? {}).map(([field, messages]) => [field, messages[0]]),
          );
          this.profileErrors.set({
            ...fieldErrors,
            _general: error.error?.message || 'We could not update your profile. Please try again.',
          });
        },
      });
  }

  changePassword(): void {
    if (this.savingPassword()) return;
    const form = this.passwordForm();
    this.passwordError.set('');
    this.passwordSuccess.set('');
    if (form.password !== form.password_confirmation) {
      this.passwordError.set('The new password and confirmation do not match.');
      return;
    }

    this.savingPassword.set(true);
    this.profileService.changePassword(form)
      .pipe(finalize(() => this.savingPassword.set(false)))
      .subscribe({
        next: (response) => {
          this.passwordForm.set({ current_password: '', password: '', password_confirmation: '' });
          this.passwordSuccess.set(response.message || 'Your password has been changed.');
          this.passwordPanelOpen.set(false);
        },
        error: (error: HttpErrorResponse) => {
          const validationErrors = error.error?.errors as Record<string, string[]> | undefined;
          this.passwordError.set(
            Object.values(validationErrors ?? {}).flat()[0]
              || error.error?.message
              || 'We could not change your password. Please try again.',
          );
        },
      });
  }

  openSignOutConfirmation(): void {
    this.signOutDialog?.nativeElement.showModal();
  }

  closeSignOutConfirmation(): void {
    if (!this.signingOut()) this.signOutDialog?.nativeElement.close();
  }

  confirmSignOut(): void {
    if (this.signingOut()) return;
    this.signingOut.set(true);
    this.auth.logout()
      .pipe(finalize(() => {
        this.signingOut.set(false);
        this.signOutDialog?.nativeElement.close();
        void this.router.navigateByUrl('/login');
      }))
      .subscribe({ error: () => {} });
  }
}
