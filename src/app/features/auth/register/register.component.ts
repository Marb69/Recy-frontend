
import {
  afterNextRender,
  Component,
  DOCUMENT,
  ElementRef,
  inject,
  OnDestroy,
} from '@angular/core';
import { FormsModule } from '@angular/forms';
import { RouterLink } from '@angular/router';

import { AuthService } from '../../../core/auth/auth.service';
import { observeRevealElements } from '../../../shared/animations/reveal-on-view';

@Component({
  selector: 'app-register',
  standalone: true,
  imports: [FormsModule, RouterLink],
  templateUrl: './register.component.html',
})
export class RegisterComponent implements OnDestroy {
  private readonly authService = inject(AuthService);
  private readonly document = inject(DOCUMENT);
  private readonly host = inject(ElementRef<HTMLElement>);
  private revealObserver: IntersectionObserver | null = null;

  constructor() {
    afterNextRender(() => {
      this.revealObserver = observeRevealElements(this.document, this.host.nativeElement);
    });
  }

  ngOnDestroy(): void {
    this.revealObserver?.disconnect();
  }

  name = '';
  email = '';
  password = '';
  passwordConfirmation = '';

  showPassword = false;
  showConfirmPassword = false;

  isLoading = false;
  isError = false;
  message = '';

  onSubmit(): void {
    this.message = '';
    this.isError = false;

    if (
      !this.name.trim() ||
      !this.email.trim() ||
      !this.password ||
      !this.passwordConfirmation
    ) {
      this.showError('Please complete all fields.');
      return;
    }

    if (this.password.length < 8) {
      this.showError('Your password must be at least 8 characters.');
      return;
    }

    if (this.password !== this.passwordConfirmation) {
      this.showError('Passwords do not match.');
      return;
    }

    this.isLoading = true;

    this.authService.register({
      name: this.name.trim(),
      email: this.email.trim(),
      password: this.password,
      password_confirmation: this.passwordConfirmation,
    }).subscribe({
      next: (response) => {
        this.isLoading = false;
        this.isError = false;
        this.message =
          response.message ??
          'Account created successfully. You can now sign in.';

        this.name = '';
        this.email = '';
        this.password = '';
        this.passwordConfirmation = '';
      },

      error: (error) => {
        console.error('Registration failed:', error);
        this.isLoading = false;

        const errors = error.error?.errors as
          | Record<string, string[]>
          | undefined;

        const firstValidationError = errors
          ? Object.values(errors).flat()[0]
          : undefined;

        this.showError(
          firstValidationError ??
          error.error?.message ??
          'Unable to create your account. Please try again.',
        );
      },
    });
  }

  private showError(message: string): void {
    this.message = message;
    this.isError = true;
  }
}
