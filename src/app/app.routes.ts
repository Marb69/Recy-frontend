import { Routes } from '@angular/router';

export const routes: Routes = [
  {
    path: '',
    pathMatch: 'full',
    loadComponent: () => import('./shared/layout/landing-layout/landing-root-layout/landing-root-layout').then((m) => m.LandingRootLayout),
  },
  {
    path: 'admin',
    loadChildren: () => import('./features/admin/admin.routes').then((m) => m.ADMINROUTES),
  },
  {

     path:'user',
     loadChildren: () =>import ('./features/user/user.routes').then((m)=>m.USERROUTES)
  },
  {
    path: '',
    loadChildren: () => import('./features/auth/auth.routes').then((m) => m.AUTHROUTES),
  }
];
