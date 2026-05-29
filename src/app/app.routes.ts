import { Routes } from '@angular/router';
import { authGuard } from './guards/auth.guard';

export const routes: Routes = [

  // Ruta raíz — carga la página principal de La Cueva
  {
    path: '',
    loadComponent: () => import('./app-home/app-home').then(m => m.AppHome)
  },

  // Rutas públicas — cualquiera puede acceder
  {
    path: 'login',
    loadComponent: () => import('./pages/login/login').then(m => m.LoginComponent)
  },
  {
    path: 'signup',
    loadComponent: () => import('./pages/signup/signup').then(m => m.SignupComponent)
  },

  // Rutas protegidas — solo con sesión activa
  {
    path: 'perfil',
    loadComponent: () => import('./pages/perfil/perfil').then(m => m.PerfilComponent),
    canActivate: [authGuard]
  },

  // Comodín — redirige rutas desconocidas al inicio
  { path: '**', redirectTo: '' }
];