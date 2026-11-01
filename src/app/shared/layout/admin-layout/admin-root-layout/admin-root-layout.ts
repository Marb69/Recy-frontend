import { Component } from '@angular/core';
import { RouterOutlet } from '@angular/router';
import { AdminSidebar } from '../admin-sidebar/admin-sidebar';
import { AdminTopbar } from '../admin-topbar/admin-topbar';
import { SidebarStateService } from '../../../services/sidebar-state.service';
import { ConfirmationModalComponent } from '../../../components/confirmation-modal/confirmation-modal.component';
import { NotificationContainerComponent } from '../../../components/notification-container/notification-container.component';

@Component({
  selector: 'app-admin-root-layout',
  imports: [AdminSidebar, AdminTopbar, RouterOutlet, ConfirmationModalComponent, NotificationContainerComponent],
  templateUrl: './admin-root-layout.html',
  styleUrl: './admin-root-layout.css',
})
export class AdminRootLayout {
  sidebarOpen = false;

  constructor(private sidebarState: SidebarStateService) {
    this.sidebarState.isOpen.subscribe((open) => {
      this.sidebarOpen = open;
    });
  }

  closeSidebar() {
    this.sidebarState.closeSidebar();
  }
}
