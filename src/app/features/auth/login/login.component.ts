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
import { switchMap, finalize, catchError, EMPTY, from, map } from 'rxjs';

import { AuthService } from '../../../core/auth/auth.service';
import { LocationAccessError, LocationService } from '../../../core/location/location.service';
import { observeRevealElements } from '../../../shared/animations/reveal-on-view';

@Component({
  selector: 'app-login',
  standalone: true,
  imports: [FormsModule, RouterLink],
  templateUrl: './login.component.html',
})
export class LoginComponent implements OnDestroy {
  private readonly authService = inject(AuthService);
  private readonly locationService = inject(LocationService);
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

  email = '';
  password = '';
  rememberMe = false;
  showPassword = false;

  message = '';
  isLoading = false;
  isError = false;

  backendErrors: Record<string, string[]> = {};
  authError = '';
  submitted = false;

  clearAuthError(field: 'email' | 'password'): void {
    this.authError = '';
    delete this.backendErrors[field];
  }

  onSubmit(): void {
    if (this.isLoading) {
      return;
    }

    this.message = '';
    this.isError = false;
    this.backendErrors = {};
    this.authError = '';
    this.submitted = true;

    if (!this.email.trim() || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(this.email.trim()) || !this.password) {
      return;
    }

    this.isLoading = true;

    this.authService
      .login(
        {
          email: this.email.trim(),
          password: this.password,
        },
        this.rememberMe,
      )
      .pipe(
        switchMap(() => this.authService.getCurrentUser()),
        switchMap((user) => {
          const role = user.role?.trim().toLowerCase();
          const isAdmin = user.is_admin === true || role === 'admin';
          return isAdmin ? from(Promise.resolve(user)) : from(this.locationService.verify()).pipe(map(() => user));
        }),
        catchError((error) => {
          if (error instanceof LocationAccessError) {
            const destination = error.reason === 'restricted'
              ? '/location-restricted'
              : `/location-required?reason=${error.reason}`;
            void this.router.navigateByUrl(destination);
            return EMPTY;
          }
          throw error;
        }),
        finalize(() => {
          this.isLoading = false;
          this.changeDetector.markForCheck();
        }),
      )
      .subscribe({
        next: (user) => {
          const role = user.role?.trim().toLowerCase();
          const isAdmin = user.is_admin === true || role === 'admin';

          if (isAdmin) {
            this.router.navigateByUrl('/admin/overview');
          } else {
            this.router.navigateByUrl('/user/home');
          }
        },

        error: (error) => {
          // Reset before reading the response so even an unexpected error shape
          // cannot leave the submit button in its pending state.
          this.isLoading = false;
          console.error('Login process failed:', error);

          if (error.status === 422 && error.error?.errors && Object.keys(error.error.errors).length > 0) {
            const errors = error.error.errors as Record<string, string[]>;
            this.backendErrors = { ...errors };
          } else if (error.status === 401) {
            this.backendErrors = {
              password: ['Incorrect password. Please try again.'],
            };
          } else if (error.status === 422) {
            this.showError(error.error?.message ?? 'Please check the entered information.');
          } else if (error.status === 0) {
            this.showError('Unable to connect to the server.');
          } else {
            this.showError(error.error?.message ?? 'Login failed. Please try again.');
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
