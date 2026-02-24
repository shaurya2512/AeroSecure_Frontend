import { CanActivateFn, Router } from '@angular/router';
import { inject } from '@angular/core';

export const authGuard: CanActivateFn = (route, state) => {
  const router = inject(Router);

  const userRole = localStorage.getItem('role');

  if (!userRole) {
    router.navigate(['']);
    return false;
  }

  const requiredRoles = route.data?.['roles'] as Array<string>;

  if (requiredRoles) {
    if (requiredRoles.includes(userRole || '')) {
      return true;
    } else {
      alert('You do not have permission to access this page');
      return false;
    }
  }

  return true;
};
