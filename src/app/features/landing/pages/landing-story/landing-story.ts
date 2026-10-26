import { Component, inject } from '@angular/core';
import { RouterLink } from '@angular/router';
import { LucideArrowRight } from '@lucide/angular';
import { Materials } from '../../models/materials';
import { LandingAuthState } from '../../../../shared/layout/landing-layout/landing-auth-state';

const MATERIALS: readonly Materials[] = [
  {
    key: 'plastic',
    name: 'Plastic',
    examples: 'Bottles, containers, sachets',
    prep: 'Rinse and dry. Caps and labels may need separating.',
    image: 'images/landing/plastic-bottles.jpg',
    alt: 'Clear plastic bottles waiting to be recycled',
  },
  {
    key: 'paper',
    name: 'Paper',
    examples: 'Cardboard, office paper, newsprint',
    prep: 'Keep dry and clean. Flatten boxes before the trip.',
    image: 'images/landing/paper-cardboard.jpg',
    alt: 'Cardboard boxes stacked for recycling',
  },
  {
    key: 'glass',
    name: 'Glass',
    examples: 'Jars, bottles, food containers',
    prep: 'Rinse, remove lids, and handle broken pieces safely.',
    image: 'images/landing/glass-jars.jpg',
    alt: 'Glass jars and bottles on a shelf',
  },
  {
    key: 'metal',
    name: 'Metal',
    examples: 'Cans, tins, scrap metal',
    prep: 'Empty and rinse. Sharp edges need wrapping.',
    image: 'images/landing/metal-cans.jpg',
    alt: 'Used metal cans piled together',
  },
];

@Component({
  selector: 'app-landing-story',
  imports: [RouterLink, LucideArrowRight],
  templateUrl: './landing-story.html',
  styleUrl: './landing-story.css',
})
export class LandingStory {
  readonly authState = inject(LandingAuthState);
  readonly materials = MATERIALS;
}
