import { ComponentFixture, TestBed } from '@angular/core/testing';
import { provideHttpClient } from '@angular/common/http';
import { provideHttpClientTesting } from '@angular/common/http/testing';

import { FindJunkshop } from './find-junkshop';

describe('FindJunkshop', () => {
  let component: FindJunkshop;
  let fixture: ComponentFixture<FindJunkshop>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [FindJunkshop],
      providers: [provideHttpClient(), provideHttpClientTesting()],
    }).compileComponents();

    fixture = TestBed.createComponent(FindJunkshop);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
