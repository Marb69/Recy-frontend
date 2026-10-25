import { ComponentFixture, TestBed } from '@angular/core/testing';

import { LandingStory } from './landing-story';

describe('LandingStory', () => {
  let component: LandingStory;
  let fixture: ComponentFixture<LandingStory>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [LandingStory],
    }).compileComponents();

    fixture = TestBed.createComponent(LandingStory);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
