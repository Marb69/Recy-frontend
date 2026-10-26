import { CommonModule } from '@angular/common';
import { Component, OnInit, inject, signal } from '@angular/core';
import { AuthService, AuthUser } from '../../../../../core/auth/auth.service';

@Component({
  selector: 'app-admin-profile',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './admin-profile.html',
})
export class AdminProfile implements OnInit {
  private readonly authService = inject(AuthService);

  readonly currentUser = signal<AuthUser | null>(null);
  readonly loading = signal(true);
  readonly errorMessage = signal('');

  ngOnInit(): void {
    this.authService.getCurrentUser().subscribe({
      next: (user) => {
        this.currentUser.set(user);
        this.loading.set(false);
      },
      error: () => {
        this.errorMessage.set('Unable to load your account details. Please try again.');
        this.loading.set(false);
      },
    });
  }
}
