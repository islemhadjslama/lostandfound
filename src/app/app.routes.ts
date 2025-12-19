import { Routes } from '@angular/router';

import { Register } from './components/register/register';
import { Login } from './components/login/login';
import { ItemViewComponent } from './components/item-detail/item-detail';

import { AddItemComponent } from './components/add-item/add-item';
import { MyItemsComponent } from './components/my-items/my-items';

import { AuthGuard } from './guards/auth-guard';
import { AllItemsComponent } from './components/all-items/all-items';

export const routes: Routes = [
  { path: '', redirectTo: 'items', pathMatch: 'full' },

  // 🌍 Public routes
  { path: 'register', component: Register },
  { path: 'login', component: Login },
  { path: 'items', component: AllItemsComponent },
  { path: 'items/:id', component: ItemViewComponent },

  // 🔒 Protected routes
  {
    path: 'add-item',
    component: AddItemComponent,
    canActivate: [AuthGuard]
  },
  {
    path: 'my-items',
    component: MyItemsComponent,
    canActivate: [AuthGuard]
  },

  // ❓ Fallback
  { path: '**', redirectTo: 'items' }
];
