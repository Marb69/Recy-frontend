import { Component, inject } from '@angular/core';
import { Router, RouterLink } from '@angular/router';
import { LocationAccessError, LocationService } from '../../../../core/location/location.service';

@Component({
  standalone: true,
  imports: [RouterLink],
  template: `
    <main class="min-h-screen bg-paper px-5 py-12 text-forest sm:grid sm:place-items-center">
      <section class="mx-auto w-full max-w-xl rounded-3xl border border-line bg-white p-7 text-center shadow-sm sm:p-10" aria-labelledby="restricted-title">
        <div class="mx-auto mb-6 grid h-16 w-16 place-items-center rounded-full bg-mint/20 text-leaf" aria-hidden="true">
          <svg class="h-8 w-8" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><path d="M20 10c0 5-8 11-8 11S4 15 4 10a8 8 0 1 1 16 0Z"/><circle cx="12" cy="10" r="2.5"/><path d="M5 4 3 2m16 2 2-2"/></svg>
        </div>
        <p class="mb-2 text-xs font-bold uppercase tracking-[.16em] text-leaf">Service area</p>
        <h1 id="restricted-title" class="font-display text-3xl font-semibold tracking-tight sm:text-4xl">Access Restricted</h1>
        <p class="mt-4 text-base font-medium leading-7 text-forest">RecycLens is only available within Tagum City, Davao del Norte.</p>
        <p class="mt-3 text-sm leading-6 text-muted-ink">Your current location is outside our supported service area. Please access RecycLens when you are physically within Tagum City.</p>
        <div class="mt-8 flex flex-col justify-center gap-3 sm:flex-row">
          <button type="button" (click)="retry()" [disabled]="busy" class="inline-flex min-h-12 items-center justify-center rounded-full bg-leaf px-6 text-sm font-semibold text-white transition hover:bg-forest disabled:opacity-60">{{ busy ? 'Checking location…' : 'Retry Location Verification' }}</button>
          <a routerLink="/" class="inline-flex min-h-12 items-center justify-center rounded-full border border-line px-6 text-sm font-semibold text-forest transition hover:bg-paper">Return to Landing Page</a>
        </div>
        @if (error) { <p class="mt-4 text-sm text-rose-700" role="alert">{{ error }}</p> }
      </section>
    </main>
  `,
})
export class LocationRestricted {
  private readonly location = inject(LocationService);
  private readonly router = inject(Router);
  busy = false;
  error = '';

  async retry(): Promise<void> {
    this.busy = true;
    this.error = '';
    try {
      await this.location.verify();
      await this.router.navigateByUrl('/user/home');
    } catch (reason) {
      if (reason instanceof LocationAccessError && reason.reason === 'restricted') {
        this.error = 'Your location is still outside Tagum City.';
        return;
      }
      const key = reason instanceof LocationAccessError ? reason.reason : 'verification';
      await this.router.navigateByUrl(`/location-required?reason=${key}`);
    } finally {
      this.busy = false;
    }
  }
}
