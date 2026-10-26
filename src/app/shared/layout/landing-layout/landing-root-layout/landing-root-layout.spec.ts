import { ComponentFixture, TestBed } from '@angular/core/testing';
import { provideRouter, Router, UrlTree } from '@angular/router';
import { RouterTestingHarness } from '@angular/router/testing';
import { firstValueFrom, Observable, of } from 'rxjs';

import { AuthService } from '../../../../core/auth/auth.service';
import { guestGuard } from '../../../../core/guards/guest-guard';
import { routes } from '../../../../app.routes';
import { LandingAuthState } from '../landing-auth-state';
import { LandingRootLayout } from './landing-root-layout';

describe('LandingRootLayout interactions', () => {
  let fixture: ComponentFixture<LandingRootLayout>;
  const authService = {
    isAuthenticated: vi.fn(() => false),
    getCurrentUser: vi.fn(() => of({ id: 1, name: 'Test User', email: 'test@example.com', role: 'user' })),
    logout: vi.fn(() => of({})),
    clearSession: vi.fn(),
  };

  beforeEach(async () => {
    vi.clearAllMocks();
    authService.isAuthenticated.mockReturnValue(false);

    await TestBed.configureTestingModule({
      imports: [LandingRootLayout],
      providers: [
        provideRouter(routes),
        { provide: AuthService, useValue: authService },
      ],
    }).compileComponents();

    fixture = TestBed.createComponent(LandingRootLayout);
    fixture.detectChanges();
    await fixture.whenStable();
    fixture.detectChanges();
  });

  it('resolves every in-page link to an existing section', () => {
    const root = fixture.nativeElement as HTMLElement;
    const sectionIds = new Set(
      Array.from(root.querySelectorAll<HTMLElement>('[id]')).map((element) => element.id),
    );
    const fragmentLinks = Array.from(root.querySelectorAll<HTMLAnchorElement>('a[href^="#"]'));

    expect(fragmentLinks.length).toBeGreaterThan(0);

    for (const link of fragmentLinks) {
      expect(sectionIds.has(link.hash.slice(1))).toBe(true);
    }
  });

  it('points account links and Get started calls to the correct Angular routes', () => {
    const root = fixture.nativeElement as HTMLElement;
    const loginLinks = Array.from(root.querySelectorAll<HTMLAnchorElement>('a[href="/login"]'));
    const registerLinks = Array.from(root.querySelectorAll<HTMLAnchorElement>('a[href="/register"]'));

    expect(loginLinks.length).toBeGreaterThan(0);
    expect(registerLinks.length).toBeGreaterThan(0);
    expect(loginLinks.every((link) => link.getAttribute('href') === '/login')).toBe(true);
    expect(registerLinks.every((link) => link.getAttribute('href') === '/register')).toBe(true);
  });

  it('keeps every landing account action on guarded login or registration routes for guests', () => {
    const root = fixture.nativeElement as HTMLElement;
    const accountLinks = Array.from(
      root.querySelectorAll<HTMLAnchorElement>('a[href="/login"], a[href="/register"]'),
    );

    const labels = accountLinks.map((link) => link.textContent?.trim().toLowerCase()).join(' ');
    expect(labels).toContain('sign in');
    expect(labels).toContain('get started');
    expect(labels).toContain('create account');
    expect(accountLinks.every((link) => ['/login', '/register'].includes(link.getAttribute('href') ?? ''))).toBe(true);
  });

  it('shows dashboard actions throughout the landing page for signed-in users', () => {
    authService.isAuthenticated.mockReturnValue(true);
    authService.getCurrentUser.mockReturnValue(
      of({ id: 1, name: 'Test User', email: 'test@example.com', role: 'user' }),
    );
    TestBed.inject(LandingAuthState).refresh();
    fixture.detectChanges();

    const root = fixture.nativeElement as HTMLElement;
    const heroActions = root.querySelectorAll<HTMLAnchorElement>('section[aria-labelledby="final-title"] a');
    const junkshopAction = root.querySelector<HTMLAnchorElement>('#junkshops a[href="/user/home"]');
    const footerActions = root.querySelectorAll<HTMLAnchorElement>('nav[aria-labelledby="footer-account"] a[href="/user/home"]');

    expect(Array.from(heroActions).map((link) => link.textContent?.trim()).join(' ')).toContain('Start Recycling');
    expect(Array.from(heroActions).map((link) => link.textContent?.trim()).join(' ')).toContain('Go to Dashboard');
    expect(Array.from(heroActions).every((link) => link.getAttribute('href') === '/user/home')).toBe(true);
    expect(junkshopAction?.textContent?.trim()).toContain('Start Recycling');
    expect(Array.from(footerActions).map((link) => link.textContent?.trim())).toEqual(['Dashboard', 'Start Recycling']);
    expect(Array.from(footerActions).every((link) => link.getAttribute('href') === '/user/home')).toBe(true);
  });

  it('uses the admin dashboard destination for signed-in administrators', () => {
    authService.isAuthenticated.mockReturnValue(true);
    authService.getCurrentUser.mockReturnValue(
      of({ id: 1, name: 'Test Admin', email: 'admin@example.com', role: 'admin' }),
    );
    TestBed.inject(LandingAuthState).refresh();
    fixture.detectChanges();

    const root = fixture.nativeElement as HTMLElement;
    const actions = Array.from(root.querySelectorAll<HTMLAnchorElement>('a[href="/admin/overview"]'));
    expect(actions.length).toBeGreaterThanOrEqual(6);
    expect(actions.every((link) => link.getAttribute('href') === '/admin/overview')).toBe(true);
  });

  it('opens the mobile menu and closes it after choosing a section', () => {
    const root = fixture.nativeElement as HTMLElement;
    const menuToggle = root.querySelector<HTMLButtonElement>('button[aria-controls="mobile-menu"]');

    expect(menuToggle).not.toBeNull();
    menuToggle!.click();
    fixture.detectChanges();

    expect(menuToggle!.getAttribute('aria-expanded')).toBe('true');
    const menu = root.querySelector<HTMLElement>('#mobile-menu');
    const materialsLink = menu?.querySelector<HTMLAnchorElement>('a[href="#materials"]');

    expect(materialsLink).not.toBeNull();
    materialsLink!.click();
    fixture.detectChanges();

    expect(root.querySelector('button[aria-controls="mobile-menu"]')?.getAttribute('aria-expanded')).toBe('false');
  });

  it('navigates the Get started CTA to registration', async () => {
    const harness = await RouterTestingHarness.create();
    await harness.navigateByUrl('/', LandingRootLayout);

    const root = harness.routeNativeElement as HTMLElement;
    const getStarted = root.querySelector<HTMLAnchorElement>('.section-dark a[href="/register"]');
    const router = TestBed.inject(Router);

    expect(getStarted).not.toBeNull();
    getStarted!.click();
    await harness.fixture.whenStable();

    expect(router.url).toBe('/register');
  });

  it('allows guest login and registration actions through the existing guest guard', () => {
    authService.isAuthenticated.mockReturnValue(false);
    const result = TestBed.runInInjectionContext(() =>
      guestGuard({} as never, { url: '/register' } as never),
    );

    expect(result).toBe(true);
  });

  it('redirects authenticated landing login and registration actions to the user dashboard', async () => {
    authService.isAuthenticated.mockReturnValue(true);
    authService.getCurrentUser.mockReturnValue(
      of({ id: 1, name: 'Test User', email: 'user@example.com', role: 'user' }),
    );
    const router = TestBed.inject(Router);
    const result = TestBed.runInInjectionContext(() =>
      guestGuard({} as never, { url: '/register' } as never),
    );

    const redirect = await firstValueFrom(result as Observable<UrlTree>);
    expect(router.serializeUrl(redirect)).toBe('/user/home');
  });

  it('redirects authenticated admin landing login and registration actions to the admin dashboard', async () => {
    authService.isAuthenticated.mockReturnValue(true);
    authService.getCurrentUser.mockReturnValue(
      of({ id: 1, name: 'Test Admin', email: 'admin@example.com', role: 'admin' }),
    );
    const router = TestBed.inject(Router);
    const result = TestBed.runInInjectionContext(() =>
      guestGuard({} as never, { url: '/login' } as never),
    );

    const redirect = await firstValueFrom(result as Observable<UrlTree>);
    expect(router.serializeUrl(redirect)).toBe('/admin/overview');
  });
});

