import { ComponentFixture, TestBed } from '@angular/core/testing';

import { UserRootLayout } from './user-root-layout';

describe('UserRootLayout', () => {
  let component: UserRootLayout;
  let fixture: ComponentFixture<UserRootLayout>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [UserRootLayout],
    }).compileComponents();

    fixture = TestBed.createComponent(UserRootLayout);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
