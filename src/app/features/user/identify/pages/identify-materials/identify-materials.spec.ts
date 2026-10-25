import { ComponentFixture, TestBed } from '@angular/core/testing';

import { IdentifyMaterials } from './identify-materials';

describe('IdentifyMaterials', () => {
  let component: IdentifyMaterials;
  let fixture: ComponentFixture<IdentifyMaterials>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [IdentifyMaterials],
    }).compileComponents();

    fixture = TestBed.createComponent(IdentifyMaterials);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
