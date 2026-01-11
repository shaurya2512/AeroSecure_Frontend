import { Routes } from '@angular/router';
import { authGuard } from './auth-guard';
import { PageNotFound } from './Components/page-not-found/page-not-found';
import { ManageInventory } from './Components/spare-inventory/manage-inventory/manage-inventory';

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
      import(
        './Components/spare-inventory/spare-inventory-component/spare-inventory-component'
      ).then((m) => m.SpareInventoryComponent),
  },
  {
    path: 'automated-procurement',
    loadComponent: () =>
      import('./Components/spare-inventory/automated-procurement/automated-procurement').then(
        (m) => m.AutomatedProcurement
      ),
  },
  {
    path: 'manage-inventory',
    component: ManageInventory,
    // loadComponent: () =>
    //   import('./Components/spare-inventory/manage-inventory/manage-inventory').then(
    //     (m) => m.ManageInventory
    //   ),
  },
  {
    path: 'supplier-directior',
    loadComponent: () =>
      import('./Components/spare-inventory/supplier-directory/supplier-directory').then(
        (m) => m.SupplierDirectory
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
    path: 'analysis-reports',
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
