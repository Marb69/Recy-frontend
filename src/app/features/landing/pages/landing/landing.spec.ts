import { ComponentFixture, TestBed } from '@angular/core/testing';
import { provideRouter } from '@angular/router';

import { Landing } from './landing';

describe('Landing interactions', () => {
  let component: Landing;
  let fixture: ComponentFixture<Landing>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [Landing],
      providers: [provideRouter([])],
    }).compileComponents();

    fixture = TestBed.createComponent(Landing);
    component = fixture.componentInstance;
    fixture.detectChanges();
    await fixture.whenStable();
  });

  it('updates the sample preview for every sample button', () => {
    const buttons = Array.from(
      (fixture.nativeElement as HTMLElement).querySelectorAll<HTMLButtonElement>(
        '[role="group"] button',
      ),
    );

    expect(buttons.length).toBe(component.samples.length);

    for (const button of buttons) {
      button.click();
      fixture.detectChanges();

      expect(button.getAttribute('aria-pressed')).toBe('true');
      expect(component.activeSample().label).toBe(button.textContent?.trim());
    }
  });
});
