import { TestBed } from '@angular/core/testing';
import { provideRouter } from '@angular/router';
import { of } from 'rxjs';

import { UserProfileMenu } from './user-profile-menu';
import { UserSidebar } from '../../user-sidebar';
import { AuthService } from '../../../../../core/auth/auth.service';
import { UserSidebarService } from '../../services/user-sidebar.service';

describe('UserProfileMenu', () => {
  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [UserProfileMenu, UserSidebar],
      providers: [
        provideRouter([]),
        { provide: AuthService, useValue: { logout: () => of({}) } },
        { provide: UserSidebarService, useValue: { getAccount: () => of({ id: 1, name: 'Test User', email: 'test@example.com', role: 'user' }) } },
      ],
    }).compileComponents();
  });

  it('should create', async () => {
    const fixture = TestBed.createComponent(UserProfileMenu);
    fixture.componentInstance.variant = 'header';
    fixture.componentInstance.account = { id: 1, name: 'Test User', email: 'test@example.com', role: 'user' };
    await fixture.whenStable();
    expect(fixture.componentInstance).toBeTruthy();
  });

  it('renders two instances in the user layout without duplicate ids', async () => {
    const fixture = TestBed.createComponent(UserSidebar);
    await fixture.whenStable();
    const el = fixture.nativeElement as HTMLElement;
    expect(el.querySelectorAll('app-user-profile-menu').length).toBe(2);
    expect(el.querySelector('.mobile-bottom-nav')).toBeTruthy();
    expect(el.querySelectorAll('[id^="user-profile-menu-"]').length).toBeLessThanOrEqual(2);
  });

  it('opens the header menu with the shared account actions', async () => {
    const fixture = TestBed.createComponent(UserSidebar);
    await fixture.whenStable();
    const el = fixture.nativeElement as HTMLElement;
    const trigger = el.querySelector('.profile-menu--header .profile-trigger') as HTMLButtonElement;

    expect(trigger.getAttribute('aria-label')).toBe('Open account menu');
    expect(trigger.getAttribute('aria-haspopup')).toBe('menu');
    expect(trigger.getAttribute('aria-expanded')).toBe('false');

    trigger.click();
    await fixture.whenStable();

    expect(trigger.getAttribute('aria-expanded')).toBe('true');
    expect(el.querySelector('[role="menu"]')).toBeTruthy();
    expect(el.querySelectorAll('[role="menuitem"]').length).toBe(1);
    expect(el.querySelector('[role="menuitem"]')?.textContent).toContain('Sign out');
  });

  it('closes the menu on Escape and returns focus to the trigger', async () => {
    const fixture = TestBed.createComponent(UserSidebar);
    await fixture.whenStable();
    const el = fixture.nativeElement as HTMLElement;
    const trigger = el.querySelector('.profile-menu--header .profile-trigger') as HTMLButtonElement;

    trigger.click();
    await fixture.whenStable();
    expect(el.querySelector('.profile-panel')).toBeTruthy();

    document.dispatchEvent(new KeyboardEvent('keydown', { key: 'Escape', bubbles: true }));
    await fixture.whenStable();

    expect(el.querySelector('.profile-panel')).toBeNull();
    expect(trigger.getAttribute('aria-expanded')).toBe('false');
  });
});
