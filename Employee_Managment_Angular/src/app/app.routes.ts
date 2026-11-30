
import { Routes } from '@angular/router';

import { Login } from './login/login';
import { EmployeeList } from './employee-list/employee-list';
import { EmployeeForm } from './employee-form/employee-form';

import { authGuard } from './guards/auth-guard';
import { adminGuard } from './guards/admin-guard';

export const routes: Routes = [
    { path: '', redirectTo: 'login', pathMatch: 'full' },


  {
    path: 'employees',
    component: EmployeeList,
     canActivate: [authGuard]
  },

  {
    path: 'employees/add',
    component: EmployeeForm,
    canActivate: [authGuard, adminGuard]
  },

   { path: '**', redirectTo: 'login' },

    { path: 'login', component: Login },

  {
    path: 'employees',
    component: EmployeeList,
    canActivate: [authGuard, adminGuard]
  },

  {
    path: 'employees/add',
    component: EmployeeForm,
  canActivate: [authGuard, adminGuard]
  },

  {
  path: 'employees/edit/:id',
  component: EmployeeForm,
  canActivate: [authGuard, adminGuard]
},

];
