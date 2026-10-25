import { ComponentFixture, TestBed } from '@angular/core/testing';
import { provideRouter } from '@angular/router';

import { AdminRootLayout } from './admin-root-layout';

describe('AdminRootLayout', () => {
  let component: AdminRootLayout;
  let fixture: ComponentFixture<AdminRootLayout>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [AdminRootLayout],
      providers: [provideRouter([])],
    }).compileComponents();

    fixture = TestBed.createComponent(AdminRootLayout);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
