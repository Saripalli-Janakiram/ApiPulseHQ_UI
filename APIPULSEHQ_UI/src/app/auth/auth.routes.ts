import { Routes } from '@angular/router';

export const AUTH_ROUTES: Routes = [
  {
    path: 'login',
    loadComponent: () => import('./login/login.component').then(c => c.LoginComponent)
  },
  {
    path: 'register',
    loadComponent: () => import('./register/register.component').then(c => c.RegisterComponent)
  },
  {
    path: 'forgot-password',
    loadComponent: () => import('./forgot-password/forgot-password.component').then(c => c.ForgotPasswordComponent)
  },
  {
    path: 'reset-password',
    loadComponent: () => import('./reset-password/reset-password.component').then(c => c.ResetPasswordComponent)
  },
  {
  path: 'profile',
  loadComponent: () => import('../user/profile/profile.component').then(m => m.ProfileComponent)
},
{
  path: 'user/settings',
  loadComponent: () => import('../user/settings/settings.component').then(m => m.SettingsComponent)
},
{
  path: 'auth/logout',
  loadComponent: () => import('./logout/logout.component').then(m => m.LogoutComponent)
}

];
