import { Component, ElementRef, OnInit, ViewChild, computed, inject, signal, WritableSignal } from '@angular/core';
import { FormsModule } from '@angular/forms';

import { AuthService, AuthUser } from '../../../../../core/auth/auth.service';
import { ConfirmationService } from '../../../../../shared/services/confirmation.service';
import { NotificationService } from '../../../../../shared/services/notification.service';
import { ProfileService } from '../../services/profile.service';

type FieldErrors = Record<string, string>;

interface ProfileDraft {
  name: string;
  email: string;
}

interface PasswordDraft {
  current_password: string;
  password: string;
  password_confirmation: string;
}

const EMAIL_PATTERN = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

@Component({
  selector: 'app-admin-profile',
  standalone: true,
  imports: [FormsModule],
  templateUrl: './admin-profile.html',
  styleUrl: './admin-profile.css',
})
export class AdminProfile implements OnInit {
  private readonly authService = inject(AuthService);
  private readonly profileService = inject(ProfileService);
  private readonly notificationService = inject(NotificationService);
  private readonly confirmationService = inject(ConfirmationService);

  @ViewChild('profileNameInput') private profileNameInput?: ElementRef<HTMLInputElement>;

  readonly currentUser = signal<AuthUser | null>(null);
  readonly loading = signal(true);
  readonly loadErrorMessage = signal('');

  readonly editingProfile = signal(false);
  readonly savingProfile = signal(false);
  readonly profileErrors = signal<FieldErrors>({});
  readonly profileDraft = signal<ProfileDraft>({ name: '', email: '' });

  readonly savingPassword = signal(false);
  readonly passwordErrors = signal<FieldErrors>({});
  readonly passwordTouched = signal<Set<keyof PasswordDraft>>(new Set());
  readonly passwordSubmitted = signal(false);
  readonly passwordDraft = signal<PasswordDraft>({
    current_password: '',
    password: '',
    password_confirmation: '',
  });
  readonly showCurrentPassword = signal(false);
  readonly showNewPassword = signal(false);
  readonly showConfirmPassword = signal(false);

  readonly initials = computed(() => {
    const parts = (this.currentUser()?.name ?? '')
      .trim()
      .split(/\s+/)
      .filter(Boolean);

    if (parts.length === 0) {
      return '?';
    }

    const first = parts[0].charAt(0);
    const last = parts.length > 1 ? parts[parts.length - 1].charAt(0) : '';

    return (first + last).toUpperCase();
  });

  readonly roleLabel = computed(() => (this.currentUser()?.role === 'admin' ? 'Admin' : 'User'));

  readonly memberSince = computed(() => {
    const raw = this.currentUser()?.created_at;
    if (!raw) {
      return null;
    }

    const date = new Date(raw);

    return Number.isNaN(date.getTime())
      ? null
      : date.toLocaleDateString(undefined, { year: 'numeric', month: 'long', day: 'numeric' });
  });

  readonly profileDirty = computed(() => {
    const user = this.currentUser();
    const draft = this.profileDraft();

    return !!user && (draft.name.trim() !== user.name || draft.email.trim() !== user.email);
  });

  readonly passwordDirty = computed(() => {
    const draft = this.passwordDraft();

    return !!draft.current_password || !!draft.password || !!draft.password_confirmation;
  });

  ngOnInit(): void {
    this.loadProfile();
  }

  loadProfile(): void {
    this.loading.set(true);
    this.loadErrorMessage.set('');

    this.authService.getCurrentUser().subscribe({
      next: (user) => {
        this.currentUser.set(user);
        this.loading.set(false);
      },
      error: () => {
        this.loadErrorMessage.set('We could not load your account details. Check your connection and try again.');
        this.loading.set(false);
      },
    });
  }

  startEditingProfile(): void {
    const user = this.currentUser();
    if (!user || this.editingProfile()) {
      return;
    }

    this.profileDraft.set({ name: user.name, email: user.email });
    this.profileErrors.set({});
    this.editingProfile.set(true);

    setTimeout(() => this.profileNameInput?.nativeElement.focus());
  }

  cancelProfileEdit(): void {
    if (this.savingProfile()) {
      return;
    }

    if (this.profileDirty()) {
      this.confirmationService
        .confirm({
          title: 'Discard changes?',
          message: 'Your unsaved changes to your name or email will be lost.',
          confirmText: 'Discard',
          cancelText: 'Keep editing',
          type: 'warning',
        })
        .subscribe((confirmed) => {
          if (confirmed) {
            this.resetProfileForm();
          }
        });
      return;
    }

    this.resetProfileForm();
  }

  saveProfile(): void {
    if (this.savingProfile()) {
      return;
    }

    const draft = this.profileDraft();
    const name = draft.name.trim();
    const email = draft.email.trim();
    const errors: FieldErrors = {};

    if (!name) {
      errors['name'] = 'Enter your full name.';
    }
    if (!EMAIL_PATTERN.test(email)) {
      errors['email'] = 'Enter a valid email address.';
    }

    if (Object.keys(errors).length > 0) {
      this.profileErrors.set(errors);
      return;
    }

    this.savingProfile.set(true);
    this.profileErrors.set({});

    this.profileService.updateProfile({ name, email }).subscribe({
      next: (response) => {
        this.savingProfile.set(false);
        if (response.user) {
          this.currentUser.set(response.user);
        }
        this.editingProfile.set(false);
        this.notificationService.success(response.message || 'Profile updated successfully.');
      },
      error: (err) => {
        this.savingProfile.set(false);
        this.reportApiErrors(err, this.profileErrors, 'Failed to update your profile. Please try again.');
      },
    });
  }

  savePassword(): void {
    if (this.savingPassword()) {
      return;
    }

    const errors = this.validatePasswordDraft();
    this.passwordSubmitted.set(true);
    if (Object.keys(errors).length > 0) {
      this.passwordErrors.set(errors);
      return;
    }

    const draft = this.passwordDraft();
    this.savingPassword.set(true);
    this.passwordErrors.set({});

    this.profileService
      .changePassword({
        current_password: draft.current_password,
        password: draft.password,
        password_confirmation: draft.password_confirmation,
      })
      .subscribe({
        next: (response) => {
          this.savingPassword.set(false);
          this.resetPasswordForm();
          this.showCurrentPassword.set(false);
          this.showNewPassword.set(false);
          this.showConfirmPassword.set(false);
          this.notificationService.success(response.message || 'Password changed successfully.');
        },
        error: (err) => {
          this.savingPassword.set(false);
          this.reportApiErrors(err, this.passwordErrors, 'Failed to change your password. Please try again.');
        },
      });
  }

  onProfileDraftChange(field: keyof ProfileDraft, event: Event): void {
    const value = (event.target as HTMLInputElement).value;
    this.profileDraft.set({ ...this.profileDraft(), [field]: value });
  }

  onPasswordDraftChange(field: keyof PasswordDraft, event: Event): void {
    const value = (event.target as HTMLInputElement).value;
    this.passwordDraft.set({ ...this.passwordDraft(), [field]: value });

    const fieldsToRefresh = new Set<keyof PasswordDraft>([field]);
    if (field === 'current_password') {
      fieldsToRefresh.add('password');
    } else if (field === 'password') {
      fieldsToRefresh.add('password_confirmation');
    }

    if (this.passwordSubmitted()) {
      fieldsToRefresh.add('current_password');
      fieldsToRefresh.add('password');
      fieldsToRefresh.add('password_confirmation');
    }

    const touchedFields = this.passwordTouched();
    const errors = { ...this.passwordErrors() };
    for (const fieldToRefresh of fieldsToRefresh) {
      if (!this.passwordSubmitted() && !touchedFields.has(fieldToRefresh)) {
        delete errors[fieldToRefresh];
        continue;
      }

      const message = this.passwordFieldError(fieldToRefresh);
      if (message) {
        errors[fieldToRefresh] = message;
      } else {
        delete errors[fieldToRefresh];
      }
    }
    this.passwordErrors.set(errors);
  }

  onPasswordBlur(field: keyof PasswordDraft): void {
    this.passwordTouched.update((fields) => new Set(fields).add(field));
    if (field === 'current_password' && this.passwordDraft().current_password.trim()) {
      return;
    }

    const message = this.passwordFieldError(field);
    const errors = { ...this.passwordErrors() };
    if (message) {
      errors[field] = message;
    } else {
      delete errors[field];
    }
    this.passwordErrors.set(errors);
  }

  toggleFieldVisibility(field: 'current' | 'new' | 'confirm'): void {
    if (field === 'current') {
      this.showCurrentPassword.update((visible) => !visible);
    } else if (field === 'new') {
      this.showNewPassword.update((visible) => !visible);
    } else {
      this.showConfirmPassword.update((visible) => !visible);
    }
  }

  clearPasswordForm(): void {
    if (this.savingPassword()) {
      return;
    }

    this.resetPasswordForm();
  }

  private validatePasswordDraft(): FieldErrors {
    const errors: FieldErrors = {};

    for (const field of ['current_password', 'password', 'password_confirmation'] as const) {
      const message = this.passwordFieldError(field);
      if (message) {
        errors[field] = message;
      }
    }

    return errors;
  }

  private passwordFieldError(field: keyof PasswordDraft): string | null {
    const { current_password, password, password_confirmation } = this.passwordDraft();

    if (field === 'current_password') {
      return current_password.trim() ? null : 'Enter your current password.';
    }

    if (field === 'password') {
      if (!password.trim()) {
        return 'Enter a new password.';
      }
      if (!this.isStrongPassword(password)) {
        return 'Use at least 8 characters with uppercase, lowercase, a number, and a symbol.';
      }
      if (password === current_password) {
        return 'The new password must be different from your current password.';
      }
      return null;
    }

    if (!password_confirmation.trim()) {
      return 'Confirm your new password.';
    }
    return password === password_confirmation ? null : 'Passwords do not match.';
  }

  private isStrongPassword(value: string): boolean {
    return (
      value.length >= 8 &&
      /[a-z]/.test(value) &&
      /[A-Z]/.test(value) &&
      /[0-9]/.test(value) &&
      /[^A-Za-z0-9]/.test(value)
    );
  }

  private resetProfileForm(): void {
    const user = this.currentUser();
    this.editingProfile.set(false);
    this.profileErrors.set({});
    this.profileDraft.set({ name: user?.name ?? '', email: user?.email ?? '' });
  }

  private resetPasswordForm(): void {
    this.passwordDraft.set({ current_password: '', password: '', password_confirmation: '' });
    this.passwordErrors.set({});
    this.passwordTouched.set(new Set());
    this.passwordSubmitted.set(false);
  }

  private reportApiErrors(err: unknown, target: WritableSignal<FieldErrors>, fallback: string): void {
    const payload = (err as { error?: { errors?: Record<string, string | string[]>; message?: string } })?.error;
    const apiErrors = payload?.errors;

    if (apiErrors && typeof apiErrors === 'object') {
      const mapped: FieldErrors = {};

      for (const [field, messages] of Object.entries(apiErrors)) {
        mapped[field] = Array.isArray(messages) ? (messages[0] ?? fallback) : messages;
      }

      target.set(mapped);
      this.notificationService.error(Object.values(mapped)[0] ?? fallback);
      return;
    }

    const message = payload?.message ?? fallback;
    target.set({ _general: message });
    this.notificationService.error(message);
  }
}
