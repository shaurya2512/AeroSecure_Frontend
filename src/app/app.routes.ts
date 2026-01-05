import { Routes } from '@angular/router';
import { authGuard } from './auth-guard';
import { PageNotFound } from './Components/page-not-found/page-not-found';

export const routes: Routes = [
  {
    path: '',
    loadComponent: () => import('./Components/login/login').then((m) => m.Login),
  },
  {
    path: 'admin',
    canActivate: [authGuard],
    loadComponent: () =>
      import('./Components/admin-dashboard/admin-dashboard').then((m) => m.AdminDashboard),
  },
  {
    path: 'air-reg',
    canActivate: [authGuard],

    loadComponent: () =>
      import('./Components/aircraft-registration/aircraft-registration').then(
        (m) => m.AircraftRegistration
      ),
  },
  {
    path: 'maintenance-load',
    canActivate: [authGuard],

    loadComponent: () =>
      import('./Components/maintenanceSchedulling/maintenance/maintenance').then(
        (m) => m.Maintenance
      ),
  },
  {
    path: 'inventory-mana',
    canActivate: [authGuard],

    loadComponent: () =>
      import('./Components/spare-inventory-component/spare-inventory-component').then(
        (m) => m.SpareInventoryComponent
      ),
  },
  {
    path: 'comp-safe',
    canActivate: [authGuard],

    loadComponent: () =>
      import('./Components/compliance-safetyaudits/compliance-safetyaudits').then(
        (m) => m.ComplianceSafetyaudits
      ),
  },
  {
    path: 'anal-rep',
    canActivate: [authGuard],

    loadComponent: () =>
      import('./Components/analysisReports/all-analysis/all-analysis').then((m) => m.AllAnalysis),
  },
  {
    path: 'fleet-mana/:aircraftId',
    canActivate: [authGuard],

    loadComponent: () =>
      import('./Components/fleet-management/fleet-management').then((m) => m.FleetManagement),
  },
  {
    path: 'eng-dash',
    canActivate: [authGuard],

    loadComponent: () =>
      import('./Components/engineer-dashboard/engineer-dashboard').then((m) => m.EngineerDashboard),
  },
  {
    path: '**',
    component: PageNotFound,
  },
];
