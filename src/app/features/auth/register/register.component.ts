
import {
  afterNextRender,
  ChangeDetectorRef,
  Component,
  DOCUMENT,
  ElementRef,
  inject,
  OnDestroy,
} from '@angular/core';
import { FormsModule } from '@angular/forms';
import { Router, RouterLink } from '@angular/router';
import { finalize } from 'rxjs/operators';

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
  private readonly changeDetector = inject(ChangeDetectorRef);
  private readonly router = inject(Router);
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
  backendErrors: Record<string, string[]> = {};
  submitted = false;

  onSubmit(): void {
    if (this.isLoading) return;
    this.submitted = true;
    this.message = '';
    this.isError = false;
    this.backendErrors = {};

    if (
      !this.name.trim() ||
      !this.email.trim() ||
      !this.password ||
      !this.passwordConfirmation
    ) {
      this.showError('Please complete all fields.');
      return;
    }

    if (this.name.trim().length > 100 || this.email.trim().length > 255 || this.password.length > 1024) {
      this.showError('Name, email, or password exceeds the allowed length.');
      return;
    }

    if (this.password.length < 8) {
      this.showError('Your password must be at least 8 characters.');
      return;
    }

    if (!/(?=.*[a-z])(?=.*[A-Z])(?=.*\d)(?=.*[^A-Za-z0-9])/.test(this.password)) {
      this.showError('Use uppercase and lowercase letters, a number, and a symbol in your password.');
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
    }).pipe(
      finalize(() => {
        this.isLoading = false;
        this.changeDetector.markForCheck();
      })
    ).subscribe({
      next: (response) => {
        this.isError = false;
        const successMessage = response.message ?? 'Account created successfully! You can now sign in.';
        this.message = successMessage;

        this.name = '';
        this.email = '';
        this.password = '';
        this.passwordConfirmation = '';
        this.message = '';

        setTimeout(() => {
          this.router.navigate(['/login']);
        }, 500);
      },

      error: (error) => {
        console.error('Registration failed:', error);
        this.isLoading = false;
        this.backendErrors = (error.error?.errors ?? {}) as Record<string, string[]>;
        if (!Object.keys(this.backendErrors).length) {
          this.showError(error.status === 0
            ? 'Unable to connect to the server.'
            : error.error?.message ?? 'Unable to create your account. Please try again.');
        }
        this.changeDetector.markForCheck();
      },
    });
  }

  private showError(message: string): void {
    this.message = message;
    this.isError = true;
  }
}
