import {
  afterNextRender,
  ChangeDetectionStrategy,
  Component,
  computed,
  DOCUMENT,
  inject,
  OnDestroy,
  signal,
} from '@angular/core';
import { Sample, SampleKey } from '../../models/sample';
import { LandingStory } from '../landing-story/landing-story';
import { LucideScanLine } from '@lucide/angular';

const SAMPLES: readonly Sample[] = [
  {
    key: 'bottle',
    label: 'Plastic bottle',
    image: 'images/landing/plastic-bottles.jpg',
    alt: 'Clear plastic bottles clustered together',
    material: 'PET plastic',
    guidance: 'Empty it, rinse it, leave the cap on, and crush it lightly if space is tight.',
  },
  {
    key: 'jar',
    label: 'Glass jar',
    image: 'images/landing/glass-jars.jpg',
    alt: 'Clear glass jars and bottles lined up',
    material: 'Glass',
    guidance:
      'Rinse away food residue, remove the lid, and keep the jar whole. Wrap broken glass before disposal.',
  },
  {
    key: 'can',
    label: 'Aluminum can',
    image: 'images/landing/metal-cans.jpg',
    alt: 'A heap of used aluminum cans',
    material: 'Metal',
    guidance: 'Empty and rinse the can, then flatten it if your junkshop accepts flattened cans.',
  },
  {
    key: 'box',
    label: 'Cardboard box',
    image: 'images/landing/paper-cardboard.jpg',
    alt: 'Stacked cardboard boxes ready for sorting',
    material: 'Paper and cardboard',
    guidance:
      'Remove tape and packing material, flatten the box, and keep it dry until you hand it over.',
  },
];

@Component({
  selector: 'app-landing',
  imports: [LandingStory, LucideScanLine],
  templateUrl: './landing.html',
  styleUrl: './landing.css',
  host: {
    class: 'block overflow-x-clip bg-paper font-sans text-ink',
  },
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class Landing implements OnDestroy {
  private readonly document = inject(DOCUMENT);
  private revealObserver: IntersectionObserver | null = null;

  private readonly reducedMotion = (() => {
    const view = this.document.defaultView;
    return view && typeof view.matchMedia === 'function'
      ? view.matchMedia('(prefers-reduced-motion: reduce)').matches
      : false;
  })();

  private scanTimer: ReturnType<typeof setTimeout> | null = null;

  readonly samples = SAMPLES;

  readonly activeSampleKey = signal<SampleKey>('bottle');
  readonly activeSample = computed(
    () => this.samples.find((sample) => sample.key === this.activeSampleKey()) ?? this.samples[0],
  );
  readonly scanning = signal(false);

  readonly lensX = signal(50);
  readonly lensY = signal(50);
  readonly lensOn = signal(false);

  readonly currentYear = new Date().getFullYear();

  constructor() {
    afterNextRender(() => this.setupReveals());
  }

  private setupReveals(): void {
    const view = this.document.defaultView;

    if (!view || this.reducedMotion || typeof view.IntersectionObserver !== 'function') {
      return;
    }

    const items = Array.from(this.document.querySelectorAll<HTMLElement>('[data-reveal]'));

    if (!items.length) {
      return;
    }

    const observer = new view.IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (!entry.isIntersecting) {
            continue;
          }

          (entry.target as HTMLElement).classList.add('is-revealed');
          observer.unobserve(entry.target);
        }
      },
      { threshold: 0.12, rootMargin: '0px 0px -6% 0px' },
    );

    for (const item of items) {
      item.classList.add('is-reveal-ready');
      observer.observe(item);
    }

    this.revealObserver = observer;
  }

  selectSample(key: SampleKey): void {
    this.activeSampleKey.set(key);
    this.scanning.set(!this.reducedMotion);

    if (this.scanTimer !== null) {
      clearTimeout(this.scanTimer);
    }

    if (this.reducedMotion) {
      this.scanTimer = null;
      return;
    }

    this.scanTimer = setTimeout(() => {
      this.scanning.set(false);
      this.scanTimer = null;
    }, 700);
  }

  moveLens(event: MouseEvent): void {
    const target = event.currentTarget as HTMLElement | null;

    if (!target) {
      return;
    }

    const rect = target.getBoundingClientRect();
    const x = ((event.clientX - rect.left) / rect.width) * 100;
    const y = ((event.clientY - rect.top) / rect.height) * 100;

    this.lensX.set(Math.min(100, Math.max(0, x)));
    this.lensY.set(Math.min(100, Math.max(0, y)));
    this.lensOn.set(true);
  }

  hideLens(): void {
    this.lensOn.set(false);
  }

  ngOnDestroy(): void {
    if (this.scanTimer !== null) {
      clearTimeout(this.scanTimer);
    }

    this.revealObserver?.disconnect();
  }
}
