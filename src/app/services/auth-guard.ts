import { inject } from '@angular/core';
import { CanActivateFn, Router } from '@angular/router';
import { AdminAuthService } from './admin-auth.service';

export const authGuard: CanActivateFn = (route, state) => {
  const router = inject(Router);
  const auth = inject(AdminAuthService);

  if (auth.isAuthenticated()) return true;

  router.navigate(['/login']);
  return false;
};
