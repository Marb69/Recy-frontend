import { ComponentFixture, TestBed } from '@angular/core/testing';

import { MaterialManagement } from './material-management';

describe('MaterialManagement', () => {
  let component: MaterialManagement;
  let fixture: ComponentFixture<MaterialManagement>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [MaterialManagement],
    }).compileComponents();

    fixture = TestBed.createComponent(MaterialManagement);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
