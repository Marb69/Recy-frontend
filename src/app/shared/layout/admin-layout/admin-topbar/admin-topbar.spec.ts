import { Component } from '@angular/core';
import { ComponentFixture, TestBed } from '@angular/core/testing';
import { provideRouter, Router } from '@angular/router';
import { Observable, of } from 'rxjs';

import { AuthService, AuthUser } from '../../../../core/auth/auth.service';
import { SidebarStateService } from '../../../services/sidebar-state.service';
import { AdminTopbar } from './admin-topbar';

@Component({ standalone: true, template: '' })
class RoutePlaceholder {}

describe('AdminTopbar', () => {
  let fixture: ComponentFixture<AdminTopbar>;
  let router: Router;
  let logoutResult: Observable<unknown>;
  let logoutCalls: number;
  const user: AuthUser = {
    id: 7,
    name: 'Taylor Admin',
    email: 'taylor@example.com',
    role: 'admin',
  };

  beforeEach(async () => {
    logoutResult = of({ message: 'Logout successful.' });
    logoutCalls = 0;

    await TestBed.configureTestingModule({
      imports: [AdminTopbar],
      providers: [
        provideRouter([
          { path: 'admin/profile', component: RoutePlaceholder },
          { path: 'login', component: RoutePlaceholder },
        ]),
        {
          provide: AuthService,
          useValue: {
            getCurrentUser: () => of(user),
            logout: () => {
              logoutCalls += 1;
              return logoutResult;
            },
          },
        },
        { provide: SidebarStateService, useValue: { toggle: () => {} } },
      ],
    }).compileComponents();

    fixture = TestBed.createComponent(AdminTopbar);
    router = TestBed.inject(Router);
    fixture.detectChanges();
    await fixture.whenStable();
    fixture.detectChanges();
  });

  it('shows identity from the authenticated user endpoint', () => {
    expect(fixture.nativeElement.textContent).toContain('Taylor Admin');
    expect(fixture.nativeElement.textContent).not.toContain('Austin Metro');
    expect(fixture.nativeElement.textContent).not.toContain('42 Hubs');
    expect(fixture.nativeElement.querySelector('input[type="search"]')?.disabled).toBe(true);
    expect(fixture.nativeElement.querySelector('[aria-label="Notifications are not available"]')?.disabled).toBe(true);
  });

  it('opens the account menu and navigates to the profile route', async () => {
    const trigger = fixture.nativeElement.querySelector('[aria-label="User menu"]') as HTMLButtonElement;
    trigger.click();
    fixture.detectChanges();

    const profileLink = fixture.nativeElement.querySelector('a[routerLink="/admin/profile"]') as HTMLAnchorElement;
    expect(profileLink).toBeTruthy();
    profileLink.click();
    await fixture.whenStable();

    expect(router.url).toBe('/admin/profile');
    expect(fixture.componentInstance.userMenuOpen).toBe(false);
  });

  it('redirects to login after a successful logout', async () => {
    fixture.componentInstance.userMenuOpen = true;
    fixture.detectChanges();

    const logoutButton = fixture.nativeElement.querySelector('[role="menuitem"][type="button"]') as HTMLButtonElement;
    logoutButton.click();
    await fixture.whenStable();

    expect(logoutCalls).toBe(1);
    expect(router.url).toBe('/login');
    expect(fixture.componentInstance.userMenuOpen).toBe(false);
  });

  it('redirects to login if the logout request fails', async () => {
    logoutResult = new Observable((subscriber) => subscriber.error(new Error('offline')));
    fixture.componentInstance.logout();
    await fixture.whenStable();

    expect(router.url).toBe('/login');
  });

  it('closes the account menu on Escape', () => {
    fixture.componentInstance.userMenuOpen = true;
    fixture.detectChanges();

    document.dispatchEvent(new KeyboardEvent('keydown', { key: 'Escape', bubbles: true }));

    expect(fixture.componentInstance.userMenuOpen).toBe(false);
  });
});
