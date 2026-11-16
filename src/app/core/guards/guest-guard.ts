import { inject } from '@angular/core';
import { CanActivateFn, Router } from '@angular/router';
import { catchError, map, of } from 'rxjs';

import { AuthService } from '../auth/auth.service';

export const guestGuard: CanActivateFn = (route, state) => {
  const authService = inject(AuthService);
  const router = inject(Router);

  // Check the server session so browser-restored sessions redirect by role.
  return authService.getCurrentUser().pipe(
    map((user) => {
      const role = user.role?.trim().toLowerCase();
      const isAdmin = user.is_admin === true || role === 'admin';

      // Redirect authenticated users to their respective area
      return router.parseUrl(isAdmin ? '/admin/overview' : '/user/home');
    }),
    catchError(() => {
      // Invalid or expired session: clear local state and allow guest access.
      authService.clearSession();
      return of(true);
    }),
  );
};
