import { Component, HostListener, inject, signal } from '@angular/core';
import { DOCUMENT } from '@angular/common';
import { RouterLink } from '@angular/router';

import {
  LucideArrowRight,
  LucideMapPin,
  LucideMenu,
  LucideX,
} from '@lucide/angular';




@Component({
  selector: 'app-landing-navbar',
  standalone: true,
  imports: [RouterLink,
    LucideArrowRight,
    LucideMenu,
    LucideX,],
  templateUrl: './landing-navbar.html',
  styleUrl: './landing-navbar.css',
})
export class LandingNavbar {
  private readonly document = inject(DOCUMENT);
  readonly scrolled = signal(false);
  readonly menuOpen = signal(false);

  @HostListener('window:scroll')
  onWindowScroll(): void {
    this.scrolled.set((this.document.defaultView?.scrollY ?? 0) > 12);
  }

  toggleMenu(): void {
    this.menuOpen.update((open) => !open);
  }

  closeMenu(): void {
    this.menuOpen.set(false);
  }
}
