import { Component, inject, signal } from '@angular/core';
import { toSignal } from '@angular/core/rxjs-interop';
import { NgTemplateOutlet } from '@angular/common';
import { HttpErrorResponse } from '@angular/common/http';
import { Router, RouterLink, RouterLinkActive } from '@angular/router';
import { finalize } from 'rxjs';
import { AuthService } from '../../../core/auth/auth.service';
import {
  LucideBookOpen,
  LucideCamera,
  LucideCircleDollarSign,
  LucideHouse,
  LucideMapPin,
  LucideScanLine,
  LucideStore,
  LucideWallet,
} from '@lucide/angular';
import { UserProfileMenu } from './components/user-profile-menu/user-profile-menu';
import { UserSidebarService } from './services/user-sidebar.service';

type NavIcon =
  | 'home'
  | 'identify'
  | 'guide'
  | 'junkshops'
  | 'estimator'
  | 'scan';

export interface UserNavItem {
  path: string;
  label: string;
  icon: NavIcon;
  exact?: boolean;
  center?: boolean;
}

@Component({
  selector: 'app-user-sidebar',
  imports: [
    NgTemplateOutlet,
    RouterLink,
    RouterLinkActive,
    LucideBookOpen,
    LucideCamera,
    LucideCircleDollarSign,
    LucideHouse,
    LucideMapPin,
    LucideScanLine,
    LucideStore,
    LucideWallet,
    UserProfileMenu,
  ],
  templateUrl: './user-sidebar.html',
  styleUrl: './user-sidebar.css',
})
export class UserSidebar {
  private readonly sidebarService = inject(UserSidebarService);
  private readonly authService = inject(AuthService);
  private readonly router = inject(Router);
  readonly account = toSignal(this.sidebarService.account$, { initialValue: null });
  readonly loadingAccount = signal(true);
  readonly accountError = signal<string | null>(null);

  constructor() {
    this.loadAccount();
  }

  loadAccount(): void {
    this.loadingAccount.set(true);
    this.accountError.set(null);
    this.sidebarService
      .getAccount()
      .pipe(finalize(() => this.loadingAccount.set(false)))
      .subscribe({
        next: (account) => {
          const role = account.role?.trim().toLowerCase();
          const isAdmin = account.is_admin === true || role === 'admin';
          if (isAdmin) {
            this.sidebarService.clearAccount();
            void this.router.navigateByUrl('/admin/overview');
            return;
          }
        },
        error: (error: HttpErrorResponse) => {
          this.sidebarService.clearAccount();
          if (error.status === 401) {
            this.authService.clearSession();
            void this.router.navigateByUrl('/login');
            return;
          }
          this.accountError.set('Could not load your account. Try again.');
        },
      });
  }

  readonly navItems: UserNavItem[] = [
    { path: '/user/home', label: 'Home', icon: 'home', exact: true },
    { path: '/user/identify', label: 'Identify Waste', icon: 'identify' },
    { path: '/user/directory', label: 'Material Guide', icon: 'guide' },
    { path: '/user/junkshops', label: 'Find Junkshops', icon: 'junkshops' },
    { path: '/user/estimator', label: 'Value Estimator', icon: 'estimator' },
  ];

  /**
   * Mobile order is fixed: two destinations either side of the raised scanner.
   * Paths mirror the desktop nav so no route is duplicated or invented.
   */
  readonly mobileNavItems: UserNavItem[] = [
    { path: '/user/home', label: 'Home', icon: 'home', exact: true },
    { path: '/user/directory', label: 'Guide', icon: 'guide' },
    { path: '/user/identify', label: 'Scan', icon: 'scan', center: true },
    { path: '/user/junkshops', label: 'Junkshops', icon: 'junkshops' },
    { path: '/user/estimator', label: 'Estimator', icon: 'estimator' },
  ];
}
