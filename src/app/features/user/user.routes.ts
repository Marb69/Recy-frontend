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
        loadComponent: () => import('./home/pages/home/home').then((m) => m.Home),
      },
    ],
  },
];
