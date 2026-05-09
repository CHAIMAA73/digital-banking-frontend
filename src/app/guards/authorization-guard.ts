import { inject } from '@angular/core';
import { CanActivateFn, Router } from '@angular/router';
import { AuthService } from '../services/auth';

export const authorizationGuard: CanActivateFn = (route, state) => {
  const authService    = inject(AuthService);
  const router         = inject(Router);
  const requiredRoles  = route.data['roles'] as Array<string>;

  if (requiredRoles) {
    const hasRole = requiredRoles.some(role =>
      authService.roles?.includes(role)
    );
    if (!hasRole) {
      router.navigateByUrl('/not-authorized');
      return false;
    }
  }
  return true;
};