import { Component } from '@angular/core';
import { RouterOutlet } from '@angular/router';
import { AdminSidebar } from '../admin-sidebar/admin-sidebar';
import { AdminTopbar } from '../admin-topbar/admin-topbar';
import { SidebarStateService } from '../../../services/sidebar-state.service';

@Component({
  selector: 'app-admin-root-layout',
  imports: [AdminSidebar, AdminTopbar, RouterOutlet],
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
