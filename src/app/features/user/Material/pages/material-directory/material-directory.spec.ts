import { ComponentFixture, TestBed } from '@angular/core/testing';

import { MaterialDirectory } from './material-directory';

describe('MaterialDirectory', () => {
  let component: MaterialDirectory;
  let fixture: ComponentFixture<MaterialDirectory>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [MaterialDirectory],
    }).compileComponents();

    fixture = TestBed.createComponent(MaterialDirectory);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
