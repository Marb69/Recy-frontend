import { Injectable, inject, signal } from '@angular/core';
import { AuthService } from '../../../core/auth/auth.service';

@Injectable({ providedIn: 'root' })
export class LandingAuthState {
  private readonly authService = inject(AuthService);

  readonly authenticated = signal(this.authService.isAuthenticated());
  readonly dashboardUrl = signal('/user/home');

  private loadingUser = false;

  refresh(): void {
    if (!this.authService.isAuthenticated()) {
      this.reset();
      return;
    }

    this.authenticated.set(true);
    if (this.loadingUser) return;

    this.loadingUser = true;
    this.authService.getCurrentUser().subscribe({
      next: (user) => {
        const role = user.role?.trim().toLowerCase();
        const isAdmin = user.is_admin === true || role === 'admin';
        this.dashboardUrl.set(isAdmin ? '/admin/overview' : '/user/home');
      },
      error: () => {
        this.authService.clearSession();
        this.reset();
      },
      complete: () => {
        this.loadingUser = false;
      },
    });
  }

  markLoggedOut(): void {
    this.reset();
  }

  private reset(): void {
    this.authenticated.set(false);
    this.dashboardUrl.set('/user/home');
    this.loadingUser = false;
  }
}
