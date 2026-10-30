import { inject } from '@angular/core';
import { CanActivateFn, Router } from '@angular/router';
import { catchError, map, of } from 'rxjs';

import { AuthService } from '../auth/auth.service';

export const guestGuard: CanActivateFn = (route, state) => {
  const authService = inject(AuthService);
  const router = inject(Router);

  // If no token at all, allow access to guest pages
  if (!authService.isAuthenticated()) {
    return true;
  }

  // Token exists - verify with Laravel
  return authService.getCurrentUser().pipe(
    map((user) => {
      const role = user.role?.trim().toLowerCase();
      const isAdmin = user.is_admin === true || role === 'admin';

      // Redirect authenticated users to their respective area
      return router.parseUrl(isAdmin ? '/admin/overview' : '/user/home');
    }),
    catchError(() => {
      // Invalid token - clear it and allow access to guest pages
      authService.clearSession();
      return of(true);
    }),
  );
};