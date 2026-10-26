import { Component, HostListener, inject, OnInit, signal } from '@angular/core';
import { RouterLink } from '@angular/router';
import { Router } from '@angular/router';
import { finalize } from 'rxjs';
import { SidebarStateService } from '../../../services/sidebar-state.service';
import { AuthService, AuthUser } from '../../../../core/auth/auth.service';

@Component({
  selector: 'app-admin-topbar',
  imports: [RouterLink],
  templateUrl: './admin-topbar.html',
  styleUrl: './admin-topbar.css',
})
export class AdminTopbar implements OnInit {
  userMenuOpen = false;
  currentUser = signal<AuthUser | null>(null);
  logoutInProgress = false;

  private authService = inject(AuthService);
  private router = inject(Router);

  constructor(private sidebarState: SidebarStateService) {}

  ngOnInit(): void {
    this.authService.getCurrentUser().subscribe({
      next: (user) => this.currentUser.set(user),
      error: () => this.currentUser.set(null),
    });
  }

  toggleSidebar(): void {
    this.sidebarState.toggle();
  }

  toggleUserMenu(): void {
    this.userMenuOpen = !this.userMenuOpen;
  }

  closeUserMenu(): void {
    this.userMenuOpen = false;
  }

  logout(): void {
    if (this.logoutInProgress) {
      return;
    }

    this.logoutInProgress = true;
    this.authService
      .logout()
      .pipe(
        finalize(() => {
          this.logoutInProgress = false;
          this.closeUserMenu();
          void this.router.navigateByUrl('/login');
        }),
      )
      .subscribe({ error: () => {} });
  }

  @HostListener('document:keydown.escape')
  closeMenuOnEscape(): void {
    this.closeUserMenu();
  }
}
