import { Component, DestroyRef, OnInit, inject } from '@angular/core';
import { RouterOutlet } from '@angular/router';
import { AdminSidebar } from '../admin-sidebar/admin-sidebar';
import { AdminTopbar } from '../admin-topbar/admin-topbar';
import { SidebarStateService } from '../../../services/sidebar-state.service';
import { ConfirmationModalComponent } from '../../../components/confirmation-modal/confirmation-modal.component';
import { NotificationContainerComponent } from '../../../components/notification-container/notification-container.component';
import { AuthService } from '../../../../core/auth/auth.service';
import { RealtimeBroadcastService } from '../../../../core/realtime/realtime-broadcast.service';
import { takeUntilDestroyed } from '@angular/core/rxjs-interop';

@Component({
  selector: 'app-admin-root-layout',
  imports: [AdminSidebar, AdminTopbar, RouterOutlet, ConfirmationModalComponent, NotificationContainerComponent],
  templateUrl: './admin-root-layout.html',
  styleUrl: './admin-root-layout.css',
})
export class AdminRootLayout implements OnInit {
  sidebarOpen = false;
  private readonly auth = inject(AuthService);
  private readonly realtime = inject(RealtimeBroadcastService);
  private readonly destroyRef = inject(DestroyRef);

  constructor(private sidebarState: SidebarStateService) {
    this.sidebarState.isOpen.pipe(takeUntilDestroyed(this.destroyRef)).subscribe((open) => {
      this.sidebarOpen = open;
    });
  }

  ngOnInit(): void {
    this.auth.getCurrentUser().pipe(takeUntilDestroyed(this.destroyRef)).subscribe({
      next: (user) => {
        if (user.role === 'admin' || user.is_admin) {
          this.realtime.connectToAdmin();
        }
      },
      error: () => this.realtime.disconnect(),
    });
    this.destroyRef.onDestroy(() => this.realtime.disconnect());
  }

  closeSidebar() {
    this.sidebarState.closeSidebar();
  }
}
