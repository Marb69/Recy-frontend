import { Component, HostListener, inject, OnDestroy, OnInit, signal } from '@angular/core';
import { Router, RouterLink } from '@angular/router';
import { finalize, interval, Subscription } from 'rxjs';
import { SidebarStateService } from '../../../services/sidebar-state.service';
import { AuthService, AuthUser } from '../../../../core/auth/auth.service';
import { AdminNotification, AdminNotificationService } from '../../../services/admin-notification.service';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-admin-topbar',
  standalone: true,
  imports: [CommonModule, RouterLink],
  templateUrl: './admin-topbar.html',
  styleUrl: './admin-topbar.css',
})
export class AdminTopbar implements OnInit, OnDestroy {
  userMenuOpen = false;
  notificationsOpen = false;
  currentUser = signal<AuthUser | null>(null);
  logoutInProgress = false;

  notifications = signal<AdminNotification[]>([]);
  unreadCount = signal(0);
  loadingNotifications = signal(false);

  private authService = inject(AuthService);
  private router = inject(Router);
  private notificationService = inject(AdminNotificationService);
  private pollingSub?: Subscription;

  constructor(private sidebarState: SidebarStateService) {}

  ngOnInit(): void {
    this.authService.getCurrentUser().subscribe({
      next: (user) => {
        this.currentUser.set(user);
        if (user?.role === 'admin') {
          this.refreshUnreadCount();
          this.startPolling();
        }
      },
      error: () => this.currentUser.set(null),
    });
  }

  ngOnDestroy(): void {
    this.stopPolling();
  }

  startPolling(): void {
    this.stopPolling();
    this.pollingSub = interval(30000).subscribe(() => this.refreshUnreadCount());
  }

  stopPolling(): void {
    this.pollingSub?.unsubscribe();
  }

  refreshUnreadCount(): void {
    this.notificationService.getUnreadCount().subscribe({
      next: (res) => this.unreadCount.set(res.unread_count),
    });
  }

  toggleNotifications(): void {
    this.notificationsOpen = !this.notificationsOpen;
    if (this.notificationsOpen) {
      this.userMenuOpen = false;
      this.loadNotifications();
    }
  }

  loadNotifications(): void {
    this.loadingNotifications.set(true);
    this.notificationService.getNotifications(1, 5).pipe(
      finalize(() => this.loadingNotifications.set(false))
    ).subscribe({
      next: (res) => this.notifications.set(res.data),
    });
  }

  markAsRead(notification: AdminNotification): void {
    if (!notification.read_at) {
      this.notificationService.markAsRead(notification.id).subscribe({
        next: () => {
          this.refreshUnreadCount();
          notification.read_at = new Date().toISOString();
        },
      });
    }
    
    this.notificationsOpen = false;
    if (notification.data.report_id) {
      void this.router.navigate(['/admin/identification-reports'], { 
        queryParams: { reportId: notification.data.report_id } 
      });
    }
  }

  markAllAsRead(): void {
    this.notificationService.markAllRead().subscribe({
      next: () => {
        this.unreadCount.set(0);
        this.notifications().forEach(n => n.read_at = new Date().toISOString());
      },
    });
  }

  toggleSidebar(): void {
    this.sidebarState.toggle();
  }

  toggleUserMenu(): void {
    this.userMenuOpen = !this.userMenuOpen;
    if (this.userMenuOpen) {
      this.notificationsOpen = false;
    }
  }

  closeUserMenu(): void {
    this.userMenuOpen = false;
    this.notificationsOpen = false;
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
