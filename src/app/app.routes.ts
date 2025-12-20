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
  {
    path: 'inventory-mana',
    loadComponent: () =>
      import('./Components/inventory-management/inventory-management').then(
        (m) => m.InventoryManagement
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
      import('./Components/analysis-reports/analysis-reports').then((m) => m.AnalysisReports),
  },
];
