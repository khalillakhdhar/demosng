import { Routes } from '@angular/router';

export const routes: Routes = [
  {
 path: '',
 redirectTo: 'home',
 pathMatch: 'full'
 },
  {
    path:'home', loadComponent: () => import('./home/home').then(m => m.Home) // injection
    // component:Home  static call
  },
  {
    path:'form', loadComponent :() => import('./my-form/my-form').then(m => m.MyForm)
  },
  {
    path:'choix/:id', loadComponent :() => import('./choix/choix').then(m => m.Choix)
  },
  {
    path:'**', loadComponent :() => import('./notfound/notfound').then(m => m.Notfound)
  }
];
