import { Component, inject } from '@angular/core';
import { RouterLink } from '@angular/router';
import { LandingAuthState } from '../landing-auth-state';

@Component({
  selector: 'app-landing-footer',
  standalone: true,
  imports: [RouterLink],
  templateUrl: './landing-footer.html',
  styleUrl: './landing-footer.css',
})
export class LandingFooter {
  readonly authState = inject(LandingAuthState);
  readonly currentYear = new Date().getFullYear();
}
