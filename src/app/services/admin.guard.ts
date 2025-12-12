import { inject } from '@angular/core';
import { CanActivateFn, Router } from '@angular/router';
import { AdminAuthService } from './admin-auth.service';

export const adminGuard: CanActivateFn = (route, state) => {
  const router = inject(Router);
  const auth = inject(AdminAuthService);

  if (auth.isAuthenticated() && auth.isAdmin()) return true;

  // Usuario logueado pero NO admin → es dirigido al dashboard
  if (auth.isAuthenticated()) {
    router.navigate(['/admin/stats']);
    return false;
  }

  router.navigate(['/login']);
  return false;
};