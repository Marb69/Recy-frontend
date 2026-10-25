import { Component } from '@angular/core';
import { RouterLink } from '@angular/router';
import { SidebarStateService } from '../../../services/sidebar-state.service';

@Component({
  selector: 'app-admin-topbar',
  imports: [RouterLink],
  templateUrl: './admin-topbar.html',
  styleUrl: './admin-topbar.css',
})
export class AdminTopbar {
  userMenuOpen = false;

  constructor(private sidebarState: SidebarStateService) {}

  toggleSidebar() {
    this.sidebarState.toggle();
  }

  toggleUserMenu() {
    this.userMenuOpen = !this.userMenuOpen;
  }

  closeUserMenu() {
    this.userMenuOpen = false;
  }

  logout() {
    // TODO: call auth service logout, then navigate to /auth/login
    console.log('Logout triggered');
    this.closeUserMenu();
  }
}
