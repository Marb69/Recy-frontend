import { ComponentFixture, TestBed } from '@angular/core/testing';

import { JunkshopManagement } from './junkshop-management';

describe('JunkshopManagement', () => {
  let component: JunkshopManagement;
  let fixture: ComponentFixture<JunkshopManagement>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [JunkshopManagement],
    }).compileComponents();

    fixture = TestBed.createComponent(JunkshopManagement);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
