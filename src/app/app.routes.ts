import { Routes } from '@angular/router';
import { FleetManagement } from './Components/fleet-management/fleet-management';
import { PageNotFound } from './Components/page-not-found/page-not-found';

export const routes: Routes = [
  {
    path: '',
    loadComponent: () => import('./Components/login/login').then((m) => m.Login),
  },
  {
    path: 'admin',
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
  {
    path: 'inventory-mana',
    loadComponent: () =>
      import('./Components/spare-inventory-component/spare-inventory-component').then(
        (m) => m.SpareInventoryComponent
      ),
  },
  {
    path: 'comp-safe',
    loadComponent: () =>
      import('./Components/compliance-safetyaudits/compliance-safetyaudits').then(
        (m) => m.ComplianceSafetyaudits
      ),
  },
  {
    path: 'anal-rep',
    loadComponent: () =>
      import('./Components/analysisReports/all-analysis/all-analysis').then((m) => m.AllAnalysis),
  },
  {
    path: 'fleet-mana/:aircraftId',
    loadComponent: () =>
      import('./Components/fleet-management/fleet-management').then((m) => m.FleetManagement),
  },
  {
    path: 'eng-dash',
    loadComponent: () =>
      import('./Components/engineer-dashboard/engineer-dashboard').then((m) => m.EngineerDashboard),
  },
  {
    path: '**',
    component: PageNotFound,
  },
];
