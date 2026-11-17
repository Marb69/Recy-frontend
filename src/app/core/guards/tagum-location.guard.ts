import { inject } from '@angular/core';
import { CanActivateFn, Router } from '@angular/router';
import { catchError, from, map, of } from 'rxjs';
import { LocationAccessError, LocationService } from '../location/location.service';

export const tagumLocationGuard: CanActivateFn = () => {
  const location = inject(LocationService);
  const router = inject(Router);
  if (location.hasFreshAuthorization()) return true;
  return from(location.verify()).pipe(
    map(() => true),
    catchError((error: unknown) => {
      const reason = error instanceof LocationAccessError ? error.reason : 'verification';
      if (reason === 'unauthorized') return of(router.createUrlTree(['/login']));
      return of(router.createUrlTree([reason === 'restricted' ? '/location-restricted' : '/location-required'], reason === 'restricted' ? undefined : { queryParams: { reason } }));
    }),
  );
};
