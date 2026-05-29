import { inject } from '@angular/core';
import { CanActivateFn, Router } from '@angular/router';
import { AuthService } from '../services/auth.service';

// Se ejecuta ANTES de cargar el componente de la ruta
export const authGuard: CanActivateFn = (route, state) => {
  const authService = inject(AuthService);
  const router = inject(Router);

  if (authService.estaAutenticado()) {
    return true; // Permite el acceso
  } else {
    return router.createUrlTree(['/login']); // Bloquea y redirige al login
  }
};