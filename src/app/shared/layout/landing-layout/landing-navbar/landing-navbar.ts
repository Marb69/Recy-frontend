import { Component, HostListener, inject, signal, OnInit } from '@angular/core';
import { DOCUMENT } from '@angular/common';
import { Router, RouterLink } from '@angular/router';

import {
  LucideArrowRight,
  LucideMenu,
  LucideX,
} from '@lucide/angular';
import { AuthService } from '../../../../core/auth/auth.service';
import { LandingAuthState } from '../landing-auth-state';

@Component({
  selector: 'app-landing-navbar',
  standalone: true,
  imports: [RouterLink, LucideArrowRight, LucideMenu, LucideX],
  templateUrl: './landing-navbar.html',
  styleUrl: './landing-navbar.css',
})
export class LandingNavbar implements OnInit {
  private readonly document = inject(DOCUMENT);
  private readonly authService = inject(AuthService);
  private readonly router = inject(Router);
  readonly authState = inject(LandingAuthState);

  readonly scrolled = signal(false);
  readonly menuOpen = signal(false);

  get isLoggedIn(): boolean {
    return this.authState.authenticated();
  }

  get isAdmin(): boolean {
    return this.authState.dashboardUrl() === '/admin/overview';
  }

  get dashboardUrl(): string {
    return this.authState.dashboardUrl();
  }

  ngOnInit(): void {
    this.authState.refresh();
  }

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

  logout(): void {
    this.closeMenu();
    this.authService.logout().subscribe({
      next: () => this.finishLogout(),
      error: () => this.finishLogout(),
    });
  }

  private finishLogout(): void {
    this.authState.markLoggedOut();
    this.router.navigateByUrl('/login');
  }
}
