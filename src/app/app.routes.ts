import { Routes } from '@angular/router';
import { roleGuard } from './core/guards/role-guard';
import { tagumLocationGuard } from './core/guards/tagum-location.guard';
import { fallbackGuard } from './core/guards/fallback-guard';

export const routes: Routes = [
  {
    path: '',
    pathMatch: 'full',
    loadComponent: () =>
      import('./shared/layout/landing-layout/landing-root-layout/landing-root-layout').then(
        (m) => m.LandingRootLayout,
      ),
  },
  {
    path: 'admin',
    canActivate: [roleGuard],
    data: { role: 'admin' },
    loadChildren: () => import('./features/admin/admin.routes').then((m) => m.ADMINROUTES),
  },
  {
    path: 'user',
    canActivate: [roleGuard, tagumLocationGuard],
    data: { role: 'user' },
    loadChildren: () => import('./features/user/user.routes').then((m) => m.USERROUTES),
  },
  {
    path: 'location-restricted',
    loadComponent: () => import('./features/location/pages/location-restricted/location-restricted').then((m) => m.LocationRestricted),
  },
  {
    path: 'location-required',
    loadComponent: () => import('./features/location/pages/location-required/location-required').then((m) => m.LocationRequired),
  },
  {
    path: '',
    loadChildren: () => import('./features/auth/auth.routes').then((m) => m.AUTHROUTES),
  },
  {
    path: '**',
    canActivate: [fallbackGuard],
    redirectTo: '',
  },
];
