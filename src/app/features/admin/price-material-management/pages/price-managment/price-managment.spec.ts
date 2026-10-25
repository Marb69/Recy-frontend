import { ComponentFixture, TestBed } from '@angular/core/testing';

import { PriceManagment } from './price-managment';

describe('PriceManagment', () => {
  let component: PriceManagment;
  let fixture: ComponentFixture<PriceManagment>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [PriceManagment],
    }).compileComponents();

    fixture = TestBed.createComponent(PriceManagment);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
