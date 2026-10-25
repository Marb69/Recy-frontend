import {
  Component,
  ElementRef,
  HostListener,
  Input,
  QueryList,
  ViewChild,
  ViewChildren,
} from '@angular/core';
import { NgTemplateOutlet } from '@angular/common';
import { Router } from '@angular/router';
import { LucideChevronDown, LucideLogOut, LucideUserRound } from '@lucide/angular';

export type ProfileMenuVariant = 'sidebar' | 'header';

interface AccountSummary {
  displayName: string;
  email: string;
  avatarUrl: string;
  avatarInitial: string;
}

@Component({
  selector: 'app-user-profile-menu',
  imports: [NgTemplateOutlet, LucideChevronDown, LucideLogOut, LucideUserRound],
  templateUrl: './user-profile-menu.html',
  styleUrl: './user-profile-menu.css',
})
export class UserProfileMenu {
  private static instanceCount = 0;

  /** 'sidebar' = desktop, the menu rises above the trigger. 'header' = mobile, it drops down. */
  @Input({ required: true }) variant: ProfileMenuVariant = 'sidebar';

  @ViewChild('trigger') private trigger?: ElementRef<HTMLButtonElement>;
  @ViewChildren('menuItem') private menuItems?: QueryList<ElementRef<HTMLButtonElement>>;

  open = false;

  /** Both instances stay in the DOM (one is hidden by CSS), so ids must never collide. */
  readonly menuId = `user-profile-menu-${(UserProfileMenu.instanceCount += 1)}`;

  /**
   * The account the desktop sidebar already displays, kept here as the single
   * source so the desktop and mobile menus can never drift apart.
   */
  readonly account: AccountSummary = {
    displayName: 'User Account',
    email: 'user@example.com',
    avatarUrl: '',
    avatarInitial: 'U',
  };

  constructor(
    private readonly host: ElementRef<HTMLElement>,
    private readonly router: Router,
  ) {}

  onTriggerClick(): void {
    if (this.open) {
      this.closeMenu();
    } else {
      this.openMenu('first');
    }
  }

  onTriggerArrow(focus: 'first' | 'last'): void {
    this.openMenu(focus);
  }

  /** The panel only exists once `open` is true, so focus lands one tick later. */
  openMenu(focus: 'first' | 'last' | 'none' = 'first'): void {
    if (this.open) {
      return;
    }
    this.open = true;
    setTimeout(() => {
      if (focus === 'none') {
        this.trigger?.nativeElement.focus();
      } else {
        this.focusEdgeItem(focus);
      }
    });
  }

  closeMenu(restoreFocus = false): void {
    if (!this.open) {
      return;
    }
    this.open = false;
    if (restoreFocus) {
      this.trigger?.nativeElement.focus();
    }
  }

  /** The one sign-out path shared by the desktop sidebar and the mobile header. */
  signOut(): void {
    this.closeMenu(true);
    // No auth/session service exists in this app yet, so there is no token to
    // clear here; this lands on the real /login route registered in app.routes.
    void this.router.navigateByUrl('/login');
  }

  onMenuKeydown(event: KeyboardEvent): void {
    const items = this.menuItems?.toArray() ?? [];
    if (items.length === 0) {
      return;
    }
    const current = items.findIndex((item) => item.nativeElement === document.activeElement);

    switch (event.key) {
      case 'ArrowDown':
        event.preventDefault();
        this.focusItemAt(items, current < 0 ? 0 : current + 1);
        break;
      case 'ArrowUp':
        event.preventDefault();
        this.focusItemAt(items, current < 0 ? items.length - 1 : current - 1);
        break;
      case 'Home':
        event.preventDefault();
        this.focusItemAt(items, 0);
        break;
      case 'End':
        event.preventDefault();
        this.focusItemAt(items, items.length - 1);
        break;
      case 'Tab':
        // Never strand focus in the void left by the removed panel.
        event.preventDefault();
        this.closeMenu(true);
        break;
    }
  }

  @HostListener('document:click', ['$event'])
  onDocumentClick(event: MouseEvent): void {
    if (!this.open) {
      return;
    }
    const target = event.target;
    if (target instanceof Node && this.host.nativeElement.contains(target)) {
      return;
    }
    this.closeMenu();
  }

  @HostListener('document:keydown.escape')
  onEscape(): void {
    this.closeMenu(true);
  }

  private focusEdgeItem(which: 'first' | 'last'): void {
    const items = this.menuItems?.toArray() ?? [];
    const target = which === 'first' ? items[0] : items[items.length - 1];
    target?.nativeElement.focus();
  }

  private focusItemAt(items: ElementRef<HTMLButtonElement>[], index: number): void {
    const normalized = ((index % items.length) + items.length) % items.length;
    items[normalized]?.nativeElement.focus();
  }
}