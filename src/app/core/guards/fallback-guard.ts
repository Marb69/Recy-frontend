import { inject } from '@angular/core';
import { CanActivateFn, Router } from '@angular/router';
import { catchError, map, of } from 'rxjs';
import { AuthService } from '../auth/auth.service';

export const fallbackGuard: CanActivateFn = () => {
  const authService = inject(AuthService);
  const router = inject(Router);

  if (!authService.isAuthenticated()) {
    return router.parseUrl('/');
  }

  return authService.getCurrentUser().pipe(
    map((user) => {
      const role = user.role?.trim().toLowerCase();
      const isAdmin = user.is_admin === true || role === 'admin';
      return router.parseUrl(isAdmin ? '/admin/overview' : '/user/home');
    }),
    catchError(() => {
      authService.clearSession();
      return of(router.parseUrl('/login'));
    }),
  );
};