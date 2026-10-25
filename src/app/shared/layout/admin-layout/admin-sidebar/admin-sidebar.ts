import { Component, HostListener, OnDestroy } from '@angular/core';
import { RouterLink, RouterLinkActive } from '@angular/router';
import { SidebarStateService } from '../../../services/sidebar-state.service';
import { Subscription } from 'rxjs';

@Component({
  selector: 'app-admin-sidebar',
  imports: [RouterLink, RouterLinkActive],
  templateUrl: './admin-sidebar.html',
  styleUrl: './admin-sidebar.css',
})
export class AdminSidebar implements OnDestroy {
  isOpen = false;
  private sub: Subscription;

  constructor(private sidebarState: SidebarStateService) {
    this.sub = this.sidebarState.isOpen.subscribe((open) => {
      this.isOpen = open;
      if (open) {
        document.body.classList.add('overflow-hidden');
      } else {
        document.body.classList.remove('overflow-hidden');
      }
    });
  }

  toggle() {
    this.sidebarState.toggle();
  }

  close() {
    this.sidebarState.closeSidebar();
  }

  @HostListener('document:keydown.escape')
  onEscape() {
    if (this.isOpen) this.close();
  }

  ngOnDestroy() {
    this.sub.unsubscribe();
    document.body.classList.remove('overflow-hidden');
  }
}
