import { ComponentFixture, TestBed } from '@angular/core/testing';
import { provideRouter } from '@angular/router';

import { AdminTopbar } from './admin-topbar';

describe('AdminTopbar', () => {
  let component: AdminTopbar;
  let fixture: ComponentFixture<AdminTopbar>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [AdminTopbar],
      providers: [provideRouter([])],
    }).compileComponents();

    fixture = TestBed.createComponent(AdminTopbar);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
