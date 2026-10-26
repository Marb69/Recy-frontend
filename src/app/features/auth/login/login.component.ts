import {
  afterNextRender,
  Component,
  DOCUMENT,
  ElementRef,
  inject,
  OnDestroy,
} from '@angular/core';
import { FormsModule } from '@angular/forms';
import { Router, RouterLink } from '@angular/router';

import { AuthService, AuthUser } from '../../../core/auth/auth.service';
import { observeRevealElements } from '../../../shared/animations/reveal-on-view';

@Component({
  selector: 'app-login',
  standalone: true,
  imports: [FormsModule, RouterLink],
  templateUrl: './login.component.html',
})
export class LoginComponent implements OnDestroy {
  private readonly authService = inject(AuthService);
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

  onSubmit(): void {
    this.message = '';
    this.isError = false;

    if (!this.email.trim() || !this.password) {
      this.showError('Please enter your email and password.');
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
      .subscribe({
        next: () => {
          this.authService.getCurrentUser().subscribe({
            next: (user) => {
              const role = user.role?.trim().toLowerCase();
              const isAdmin = user.is_admin === true || role === 'admin';

              this.isLoading = false;

              if (isAdmin) {
                this.router.navigateByUrl('/admin/overview');
              } else {
                this.router.navigateByUrl('/user/home');
              }
            },

            error: (error) => {
              console.error('Failed to retrieve current user:', error);

              this.authService.clearSession();
              this.isLoading = false;

              this.showError('Unable to load your account details. Please sign in again.');
            },
          });
        },

        error: (error) => {
          console.error('Login failed:', error);

          this.isLoading = false;

          if (error.status === 401 || error.status === 422) {
            this.showError('Invalid email or password.');
          } else if (error.status === 0) {
            this.showError('Unable to connect to the server.');
          } else {
            this.showError(error.error?.message ?? 'Login failed. Please try again.');
          }
        },
      });
  }

  private showError(message: string): void {
    this.message = message;
    this.isError = true;
  }
}
