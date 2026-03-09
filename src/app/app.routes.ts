import { Routes } from '@angular/router';
import { authGuard } from './auth-guard';
import { PageNotFound } from './Components/page-not-found/page-not-found';
import { Login } from './Components/login/login';

export const routes: Routes = [
  { path: '', component: Login },
  {
    path: 'admin',
    canActivate: [authGuard],
    data: { roles: ['Admin'] },
    loadComponent: () =>
      import('./Components/admin-dashboard/admin-dashboard').then((m) => m.AdminDashboard),
  },
  {
    path: 'air-reg',
    canActivate: [authGuard],
    data: { roles: ['Admin', 'FleetManager'] },
    loadComponent: () =>
      import('./Components/aircraft-registration/aircraft-registration').then(
        (m) => m.AircraftRegistration,
      ),
  },
  {
    path: 'maintenance-load',
    canActivate: [authGuard],
    data: { roles: ['Admin', 'MaintenanceManager'] },
    loadComponent: () =>
      import('./Components/maintenanceSchedulling/maintenance/maintenance').then(
        (m) => m.Maintenance,
      ),
  },
  {
    path: 'inventory-mana',
    canActivate: [authGuard],
    data: { roles: ['Admin', 'InventoryManager'] },
    loadComponent: () =>
      import('./Components/spare-inventory-component/spare-inventory-component').then(
        (m) => m.SpareInventoryComponent,
      ),
  },
  {
    path: 'comp-safe',
    canActivate: [authGuard],
    data: { roles: ['Admin', 'ComplianceManager'] },
    loadComponent: () =>
      import('./Components/compliance-safetyaudits/compliance-safetyaudits').then(
        (m) => m.ComplianceSafetyaudits,
      ),
  },

  {
    path: 'analysis-reports',
    canActivate: [authGuard],
    data: { roles: ['Admin'] },

    loadComponent: () =>
      import('./Components/analysisReports/all-analysis/all-analysis').then((m) => m.AllAnalysis),
  },
  {
    path: 'fleet-mana/:aircraftId',
    canActivate: [authGuard],
    data: { roles: ['Admin', 'FleetManager'] },

    loadComponent: () =>
      import('./Components/fleet-management/fleet-management').then((m) => m.FleetManagement),
  },
  {
    path: 'eng-dash',
    canActivate: [authGuard],
    data: { roles: ['Engineer', 'Admin'] },
    loadComponent: () =>
      import('./Components/engineer-dashboard/engineer-dashboard').then((m) => m.EngineerDashboard),
  },
  {
    path: '**',
    canActivate: [authGuard],
    component: PageNotFound,
  },
];
