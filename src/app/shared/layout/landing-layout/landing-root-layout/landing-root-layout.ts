import { Component } from '@angular/core';
import { LandingNavbar } from '../landing-navbar/landing-navbar';
import { LandingFooter } from '../landing-footer/landing-footer';
import { Landing } from '../../../../features/landing/pages/landing/landing';

@Component({
  selector: 'app-landing-root-layout',
  imports: [LandingNavbar, LandingFooter, Landing],
  templateUrl: './landing-root-layout.html',
  styleUrl: './landing-root-layout.css',
})
export class LandingRootLayout {}
