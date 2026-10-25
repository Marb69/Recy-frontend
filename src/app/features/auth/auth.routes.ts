import { Routes } from "@angular/router";

export const AUTHROUTES:Routes = [


     {

         path:'login',
         loadComponent: ()=>import ('./login/login').then((m)=>m.LoginPage)
     },{

         path:'register',
         loadComponent: ()=>import ('./register/register').then((m)=>m.RegisterPage)
     }
]