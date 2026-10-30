import { Routes } from '@angular/router';
import { AuthLayoutComponent } from '../../shared/layout/auth-layout/auth-layout.component';
import { guestGuard } from '../../core/guards/guest-guard';


export const AUTHROUTES: Routes = [
  {
    path: '',
    component: AuthLayoutComponent,
    canActivate: [guestGuard],
    children: [
      {
        path: 'login',
        loadComponent: () => import('./login/login.component').then((m)=>m.LoginComponent)
      },
      {
        path: 'register',
        loadComponent: () => import ('./register/register.component').then((m)=>m.RegisterComponent)
      },{

         path: 'forgot',
         loadComponent: () => import ('./forgot-password/forgot-password.component').then((m)=>m.ForgotPasswordComponent)
      }
    ],
  },
];
