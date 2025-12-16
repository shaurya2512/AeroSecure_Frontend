import { Routes } from '@angular/router';

export const routes: Routes = [
  {
    path: '',
    pathMatch: 'full',
    loadComponent: () =>
      import('./Components/admin-dashboard/admin-dashboard').then((m) => m.AdminDashboard),
  },
  {
    path: 'air-reg',
    loadComponent: () =>
      import('./Components/aircraft-registration/aircraft-registration').then(
        (m) => m.AircraftRegistration
      ),
  },
  {
    path: 'maintenance-load',
    loadComponent: () =>
      import('./Components/maintenance-scheduling/maintenance-scheduling').then(
        (m) => m.MaintenanceScheduling
      ),
  },
];
