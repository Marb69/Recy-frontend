import { ComponentFixture, TestBed } from '@angular/core/testing';

import { UserSidebar } from './user-sidebar';
import { UserSidebarService } from './services/user-sidebar.service';
import { of } from 'rxjs';
import { provideRouter } from '@angular/router';
import { AuthService } from '../../../core/auth/auth.service';

describe('UserSidebar', () => {
  let component: UserSidebar;
  let fixture: ComponentFixture<UserSidebar>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [UserSidebar],
      providers: [
        provideRouter([]),
        { provide: UserSidebarService, useValue: {
          account$: of({ id: 1, name: 'Test User', email: 'test@example.com', role: 'user' }),
          getAccount: () => of({ id: 1, name: 'Test User', email: 'test@example.com', role: 'user' }),
          clearAccount: () => {},
        } },
        { provide: AuthService, useValue: { clearSession: () => {} } },
      ],
    }).compileComponents();

    fixture = TestBed.createComponent(UserSidebar);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
    expect(component.account()?.name).toBe('Test User');
    expect(component.loadingAccount()).toBe(false);
  });
});
