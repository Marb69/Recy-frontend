import { ComponentFixture, TestBed } from '@angular/core/testing';

import { LandingRootLayout } from './landing-root-layout';

describe('LandingRootLayout', () => {
  let component: LandingRootLayout;
  let fixture: ComponentFixture<LandingRootLayout>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [LandingRootLayout],
    }).compileComponents();

    fixture = TestBed.createComponent(LandingRootLayout);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
