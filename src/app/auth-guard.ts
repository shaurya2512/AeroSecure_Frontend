import { CanActivateFn, Router } from '@angular/router';
import { inject } from '@angular/core';

export const authGuard: CanActivateFn = (route, state) => {
  const router = inject(Router);

  // 1. We removed 'token' from localStorage, so don't check for it!
  // Instead, check if the user has a Role.
  const userRole = localStorage.getItem('role');

  // If there is no role, they are not logged in.
  if (!userRole) {
    router.navigate(['']);
    return false;
  }

  // 2. Check Permissions (This part was already good!)
  const requiredRoles = route.data?.['roles'] as Array<string>;

  if (requiredRoles) {
    // Check if the saved role matches the required role
    if (requiredRoles.includes(userRole || '')) {
      return true;
    } else {
      alert('You do not have permission to access this page');
      // router.navigate(['']);
      return false;
    }
  }

  return true;
};
