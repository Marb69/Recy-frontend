import { inject } from '@angular/core';
import { CanActivateFn, Router } from '@angular/router';
import { catchError, map, of } from 'rxjs';

import { AuthService } from '../auth/auth.service';

export const roleGuard: CanActivateFn = (route, state) => {
  const authService = inject(AuthService);
  const router = inject(Router);

  const requiredRole = route.data['role'] as 'admin' | 'user';

  // Validate the server session before allowing the protected route to render.
  return authService.getCurrentUser().pipe(
    map((user) => {
      const role = user.role?.trim().toLowerCase();
      const isAdmin = user.is_admin === true || role === 'admin';

      if (requiredRole === 'admin' && isAdmin) {
        return true;
      }

      if (requiredRole === 'user' && !isAdmin) {
        return true;
      }

      // Wrong role — redirect to the user's own section
      // (fail closed: if role is missing/unrecognized, user is non-admin and sent to user home)
      return router.createUrlTree([isAdmin ? '/admin/overview' : '/user/home']);
    }),
    catchError(() => {
      // A 401 or unavailable session fails closed and returns the user to login.
      authService.clearSession();
      return of(router.createUrlTree(['/login']));
    }),
  );
};
