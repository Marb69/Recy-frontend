import { Routes } from '@angular/router';
import { UserRootLayout } from '../../shared/layout/user-layout/user-root-layout/user-root-layout';

export const USERROUTES: Routes = [
  {
    path: '',
    component: UserRootLayout,
    children: [
      {
        path: '',
        pathMatch: 'full',
        redirectTo: 'home',
      },
      {
        path: 'home',
        loadComponent: () =>
          import('./home/pages/home/home').then((m) => m.Home),
      },
      {
        path: 'profile',
        loadComponent: () =>
          import('./profile/pages/user-profile/user-profile').then((m) => m.UserProfile),
      },
      {
        path: 'identify/nearby',
        loadComponent: () =>
          import('./identify-waste/pages/nearby-junkshops/nearby-junkshops').then(
            (m) => m.IdentifyNearbyJunkshops,
          ),
      },
      {
        path: 'identify',
        loadComponent: () =>
          import('./identify-waste/pages/identify-materials/identify-materials').then(
            (m) => m.IdentifyMaterials,
          ),
      },
      {
        path: 'directory',
        loadComponent: () =>
          import('./material-guide/pages/material-directory/material-directory').then(
            (m) => m.MaterialDirectory,
          ),
      },
      {
        path: 'junkshops',
        loadComponent: () =>
          import('./find-junkshop/pages/find-junkshop/find-junkshop').then(
            (m) => m.FindJunkshop,
          ),
      },
      {
        path: 'estimator',
        loadComponent: () =>
          import('./value-estimator/pages/value-estimator/value-estimator').then(
            (m) => m.ValueEstimator,
          ),
      },
      {
        path: '**',
        redirectTo: 'home',
      },
    ],
  },
];
