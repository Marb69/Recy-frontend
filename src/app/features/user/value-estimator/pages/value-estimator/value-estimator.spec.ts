import { ComponentFixture, TestBed } from '@angular/core/testing';

import { ValueEstimator } from './value-estimator';

describe('ValueEstimator', () => {
  let component: ValueEstimator;
  let fixture: ComponentFixture<ValueEstimator>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [ValueEstimator],
    }).compileComponents();

    fixture = TestBed.createComponent(ValueEstimator);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
