import { Routes } from '@angular/router';
import { AUTH_ROUTES } from './auth/auth.routes';
import { authGuard } from './core/guards/auth.guard';
import { MainLayoutComponent } from './layout/main-layout/main-layout.component';

export const routes: Routes = [

  // AUTH PAGES (NO LAYOUT)
  {
    path: 'auth',
    children: AUTH_ROUTES
  },

  // PROTECTED PAGES (WITH LAYOUT)
  {
    path: '',
    component: MainLayoutComponent,
    canActivate: [authGuard],
    children: [
      {
        path: 'dashboard',
        loadComponent: () =>
          import('./dashboard/dashboard.component').then(c => c.DashboardComponent)
      },
      {
        path: 'profile',
        loadComponent: () =>
          import('./user/profile/profile.component').then(m => m.ProfileComponent)
      },
      {
        path: 'user/settings',
        loadComponent: () =>
          import('./user/settings/settings.component').then(m => m.SettingsComponent)
      },

      // Default child route inside layout
      {
        path: '',
        redirectTo: 'dashboard',
        pathMatch: 'full'
      }
    ]
  },

  // REMOVE THIS — it breaks routing
  // {
  //   path: '',
  //   redirectTo: 'auth/login',
  //   pathMatch: 'full'
  // }
];
