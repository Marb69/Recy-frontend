import { Routes } from '@angular/router';
import { AdminRootLayout } from '../../shared/layout/admin-layout/admin-root-layout/admin-root-layout';

export const ADMINROUTES: Routes = [
  {
    path: '',
    component: AdminRootLayout,
    children: [
      {
        path: '',
        pathMatch: 'full',
        redirectTo: 'overview',
      },
      {
        path: 'overview',
        loadComponent: () =>
          import('./dashboard/pages/dashboard/dashboard').then((m) => m.Dashboard),
      },
      {
        path: 'profile',
        loadComponent: () =>
          import('./profile/pages/admin-profile/admin-profile').then((m) => m.AdminProfile),
      },
      {
        path: 'materials',
        loadComponent: () =>
          import('./material-management/pages/material-management/material-management').then(
            (m) => m.MaterialManagement,
          ),
      },
      {
        path: 'material-categories',
        loadComponent: () => import('./material-management/pages/category-management/category-management').then((m) => m.CategoryManagement),
      },
      {
        path: 'buying-prices',
        loadComponent: () =>
          import('./price-material-management/pages/price-managment/price-managment').then(
            (m) => m.PriceManagment,
          ),
      },
      {
        path: 'junkshops',
        loadComponent: () =>
          import('./junkshop-management/pages/junkshop-management/junkshop-management').then(
            (m) => m.JunkshopManagement,
          ),
      },
      {
        path: 'access-control',
        loadComponent: () =>
          import('./access-control/pages/access-control/access-control').then(
            (m) => m.AccessControl,
          ),
      },
      {
        path: 'identification-reports',
        loadComponent: () =>
          import('./identification-reports/pages/identification-reports/identification-reports').then(
            (m) => m.IdentificationReports,
          ),
      },
      {
        path: 'notifications',
        loadComponent: () =>
          import('./notifications/pages/notification-history/notification-history').then(
            (m) => m.NotificationHistory,
          ),
      },
      {
        path: '**',
        redirectTo: 'overview',
      },
    ],
  },
];
