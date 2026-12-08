import { Routes } from '@angular/router';

import { Dashboard } from './features/dashboard/dashboard';
import { Users } from './features/users/users';
import { Products } from './features/products/products';
import { Login } from './features/login/login';

export const routes: Routes = [
  {
    path: '',
    redirectTo: 'dashboard',
    pathMatch: 'full'
  },
  {
    path: 'dashboard',
    component: Dashboard
  },
  {
    path: 'users',
    component: Users
  },
  {
    path: 'products',
    component: Products
  },
  {
    path: 'login',
    component: Login
  },
  {
    path: '**',
    redirectTo: 'dashboard'
  }
];
