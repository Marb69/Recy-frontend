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
        { provide: UserSidebarService, useValue: {
          account$: of({ id: 1, name: 'Test User', email: 'test@example.com', role: 'user' }),
          getAccount: () => of({ id: 1, name: 'Test User', email: 'test@example.com', role: 'user' }),
          clearAccount: () => {},
        } },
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

  it('renders desktop and header profile links in the user layout', async () => {
    const fixture = TestBed.createComponent(UserSidebar);
    await fixture.whenStable();
    const el = fixture.nativeElement as HTMLElement;
    expect(el.querySelectorAll('app-user-profile-menu').length).toBe(2);
    expect(el.querySelector('.mobile-bottom-nav')).toBeTruthy();
    const profileLinks = el.querySelectorAll<HTMLAnchorElement>('a.profile-menu');
    expect(profileLinks.length).toBe(2);
    expect([...profileLinks].every((link) => link.getAttribute('href') === '/user/profile')).toBe(true);
    expect(el.querySelector('[role="menu"]')).toBeNull();
  });
});
