import { Component, inject } from '@angular/core';
import { ActivatedRoute, Router, RouterLink } from '@angular/router';
import { LocationAccessError, LocationService, LocationFailure } from '../../../../core/location/location.service';

@Component({
  standalone: true,
  imports: [RouterLink],
  template: `
    <main class="min-h-screen bg-paper px-5 py-12 text-forest sm:grid sm:place-items-center">
      <section class="mx-auto w-full max-w-xl rounded-3xl border border-line bg-white p-7 text-center shadow-sm sm:p-10" aria-labelledby="location-title">
        <div class="mx-auto mb-6 grid h-16 w-16 place-items-center rounded-full bg-mint/20 text-leaf" aria-hidden="true">
          <svg class="h-8 w-8" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><path d="M12 22s8-4 8-11a8 8 0 1 0-16 0c0 7 8 11 8 11Z"/><circle cx="12" cy="11" r="2.5"/><path d="M12 3v2"/></svg>
        </div>
        <p class="mb-2 text-xs font-bold uppercase tracking-[.16em] text-leaf">Location verification</p>
        <h1 id="location-title" class="font-display text-3xl font-semibold tracking-tight sm:text-4xl">Location Required</h1>
        <p class="mt-4 text-sm leading-6 text-muted-ink">{{ message }}</p>
        <div class="mt-8 flex flex-col justify-center gap-3 sm:flex-row">
          <button type="button" (click)="retry()" [disabled]="busy" class="inline-flex min-h-12 items-center justify-center rounded-full bg-leaf px-6 text-sm font-semibold text-white transition hover:bg-forest disabled:opacity-60">{{ busy ? 'Checking location…' : 'Retry Location Verification' }}</button>
          <a routerLink="/" class="inline-flex min-h-12 items-center justify-center rounded-full border border-line px-6 text-sm font-semibold text-forest transition hover:bg-paper">Return to Landing Page</a>
        </div>
      </section>
    </main>
  `,
})
export class LocationRequired {
  private readonly location = inject(LocationService);
  private readonly router = inject(Router);
  private readonly route = inject(ActivatedRoute);
  busy = false;
  private readonly messages: Record<LocationFailure, string> = {
    'permission-denied': 'Location permission was denied. Allow location access in your browser settings, then retry.',
    unavailable: 'Your device could not determine your location. Check GPS or location services and try again.',
    timeout: 'The location request timed out. Move to an area with a clearer GPS signal and retry.',
    inaccurate: 'Your location reading is not accurate enough. Improve your GPS signal and retry.',
    restricted: 'Your current location is outside Tagum City.',
    verification: 'We could not verify your location right now. Check your connection and retry.',
    unauthorized: 'Your session has expired. Sign in again to continue.',
  };
  get message(): string {
    const reason = this.route.snapshot.queryParamMap.get('reason') as LocationFailure | null;
    return this.messages[reason ?? 'verification'] ?? this.messages.verification;
  }

  async retry(): Promise<void> {
    this.busy = true;
    try {
      await this.location.verify();
      await this.router.navigateByUrl('/user/home');
    } catch (error) {
      if (error instanceof LocationAccessError && error.reason === 'restricted') await this.router.navigateByUrl('/location-restricted');
      else if (error instanceof LocationAccessError && error.reason === 'unauthorized') await this.router.navigateByUrl('/login');
      else await this.router.navigate([], { relativeTo: this.route, queryParams: { reason: error instanceof LocationAccessError ? error.reason : 'verification' } });
    } finally {
      this.busy = false;
    }
  }
}
