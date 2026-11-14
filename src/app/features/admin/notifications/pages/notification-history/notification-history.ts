import { CommonModule } from '@angular/common';
import { Component, DestroyRef, OnInit, inject, signal } from '@angular/core';
import { ActivatedRoute, Router } from '@angular/router';
import { Subject } from 'rxjs';
import { debounceTime, distinctUntilChanged, take } from 'rxjs/operators';
import { AdminNotification, PaginatedNotifications, AdminNotificationService } from '../../../../../shared/services/admin-notification.service';
import { PaginationComponent } from '../../../../../shared/components/pagination/pagination.component';

@Component({
  selector: 'app-notification-history',
  standalone: true,
  imports: [CommonModule, PaginationComponent],
  templateUrl: './notification-history.html',
})
export class NotificationHistory implements OnInit {
  private readonly notificationService = inject(AdminNotificationService);
  private readonly destroyRef = inject(DestroyRef);
  private readonly route = inject(ActivatedRoute);
  private readonly router = inject(Router);

  readonly notifications = signal<AdminNotification[]>([]);
  readonly loadingState = signal<'idle' | 'loading' | 'success' | 'error'>('idle');
  readonly errorMessage = signal<string | null>(null);
  readonly currentPage = signal(1);
  readonly pageSize = signal(20);
  readonly totalPages = signal(1);
  readonly totalItems = signal(0);

  private requestSequence = 0;

  ngOnInit(): void {
    this.loadNotifications();
  }

  loadNotifications(): void {
    const requestId = ++this.requestSequence;
    this.loadingState.set('loading');
    this.errorMessage.set(null);

    this.notificationService.getNotifications(this.currentPage(), this.pageSize()).subscribe({
      next: (response) => {
        if (requestId !== this.requestSequence) return;
        this.notifications.set(response.data);
        this.currentPage.set(response.current_page);
        this.totalPages.set(response.last_page);
        this.totalItems.set(response.total);
        this.loadingState.set('success');
      },
      error: () => {
        if (requestId !== this.requestSequence) return;
        this.errorMessage.set('Could not load notifications. Please try again.');
        this.loadingState.set('error');
      },
    });
  }

  onPageChange(page: number): void {
    if (page === this.currentPage()) return;
    this.currentPage.set(page);
    this.loadNotifications();
  }

  onPageSizeChange(size: number): void {
    if (size === this.pageSize()) return;
    this.pageSize.set(size);
    this.currentPage.set(1);
    this.loadNotifications();
  }

  openNotification(notification: AdminNotification): void {
    if (!notification.read_at) {
      this.notificationService.markAsRead(notification.id).subscribe({
        next: () => {
          notification.read_at = new Date().toISOString();
        },
      });
    }
    
    if (notification.data.report_id) {
      void this.router.navigate(['/admin/identification-reports'], { 
        queryParams: { reportId: notification.data.report_id } 
      });
    }
  }

  formatDate(dateString: string): string {
    return new Date(dateString).toLocaleDateString(undefined, {
      year: 'numeric',
      month: 'short',
      day: 'numeric',
      hour: '2-digit',
      minute: '2-digit',
    });
  }
}