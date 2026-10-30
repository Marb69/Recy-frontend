import { ComponentFixture, TestBed } from '@angular/core/testing';
import { provideRouter, Router } from '@angular/router';
import { of, throwError } from 'rxjs';

import { AuthService } from '../../../../core/auth/auth.service';
import { LandingNavbar } from './landing-navbar';

describe('LandingNavbar interactions', () => {
  let component: LandingNavbar;
  let fixture: ComponentFixture<LandingNavbar>;
  let router: Router;
  const authService = {
    isAuthenticated: vi.fn(() => false),
    getCurrentUser: vi.fn(() => of({ id: 1, name: 'Test User', email: 'test@example.com', role: 'user' })),
    logout: vi.fn(() => of({})),
    clearSession: vi.fn(),
  };

  beforeEach(async () => {
    vi.clearAllMocks();
    authService.isAuthenticated.mockReturnValue(false);
    authService.logout.mockReturnValue(of({}));

    await TestBed.configureTestingModule({
      imports: [LandingNavbar],
      providers: [
        provideRouter([]),
        { provide: AuthService, useValue: authService },
      ],
    }).compileComponents();

    fixture = TestBed.createComponent(LandingNavbar);
    component = fixture.componentInstance;
    router = TestBed.inject(Router);
    vi.spyOn(router, 'navigateByUrl').mockResolvedValue(true);
    fixture.detectChanges();
    await fixture.whenStable();
    fixture.detectChanges();
  });

  it('opens and closes the responsive menu', () => {
    const root = fixture.nativeElement as HTMLElement;
    const toggle = root.querySelector<HTMLButtonElement>('button[aria-controls="mobile-menu"]');

    toggle!.click();
    fixture.detectChanges();
    expect(component.menuOpen()).toBe(true);
    expect(toggle!.getAttribute('aria-expanded')).toBe('true');

    component.closeMenu();
    fixture.detectChanges();
    expect(component.menuOpen()).toBe(false);
    expect(toggle!.getAttribute('aria-expanded')).toBe('false');
  });

  it('shows sign-in and registration routes in the guest mobile menu', () => {
    component.toggleMenu();
    fixture.detectChanges();

    const menu = (fixture.nativeElement as HTMLElement).querySelector<HTMLElement>('#mobile-menu');

    expect(menu!.querySelector('a[routerLink="/login"]')?.getAttribute('href')).toBe('/login');
    expect(menu!.querySelector('a[routerLink="/register"]')?.getAttribute('href')).toBe('/register');
    expect(menu!.textContent).toContain('Sign In');
    expect(menu!.textContent).toContain('Get Started');
  });

  it('shows the authenticated dashboard destination in the mobile menu', async () => {
    authService.isAuthenticated.mockReturnValue(true);
    authService.getCurrentUser.mockReturnValue(
      of({ id: 1, name: 'Test Admin', email: 'admin@example.com', role: 'admin' }),
    );
    fixture.destroy();
    fixture = TestBed.createComponent(LandingNavbar);
    component = fixture.componentInstance;
    fixture.detectChanges();
    await fixture.whenStable();
    component.toggleMenu();
    fixture.detectChanges();

    const menu = (fixture.nativeElement as HTMLElement).querySelector<HTMLElement>('#mobile-menu');
    const dashboardLink = menu!.querySelector<HTMLAnchorElement>('a[href="/admin/overview"]');

    expect(dashboardLink?.textContent?.trim()).toBe('Dashboard');
    expect(menu!.textContent).toContain('Logout');
    expect(menu!.querySelector('a[href="/login"]')).toBeNull();
    expect(menu!.querySelector('a[href="/register"]')).toBeNull();
  });

  it('clears the authenticated navigation and opens login after logout succeeds', async () => {
    authService.isAuthenticated.mockReturnValue(true);
    fixture.destroy();
    fixture = TestBed.createComponent(LandingNavbar);
    component = fixture.componentInstance;
    fixture.detectChanges();
    await fixture.whenStable();

    const logoutButton = (fixture.nativeElement as HTMLElement).querySelector<HTMLButtonElement>('button');
    expect(logoutButton!.textContent).toContain('Logout');
    logoutButton!.click();

    expect(component.isLoggedIn).toBe(false);
    expect(component.isAdmin).toBe(false);
    expect(router.navigateByUrl).toHaveBeenCalledWith('/login');
  });

  it('opens login and clears the authenticated navigation when logout fails', async () => {
    authService.isAuthenticated.mockReturnValue(true);
    authService.logout.mockReturnValue(throwError(() => new Error('offline')));
    fixture.destroy();
    fixture = TestBed.createComponent(LandingNavbar);
    component = fixture.componentInstance;
    fixture.detectChanges();
    await fixture.whenStable();

    component.logout();

    expect(component.isLoggedIn).toBe(false);
    expect(component.isAdmin).toBe(false);
    expect(router.navigateByUrl).toHaveBeenCalledWith('/login');
  });
});
