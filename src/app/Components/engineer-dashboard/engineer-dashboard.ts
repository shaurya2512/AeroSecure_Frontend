import { CommonModule } from '@angular/common';
import { Component } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { TableModule } from 'primeng/table';
import { Button, ButtonIcon } from 'primeng/button';

import { IconField } from 'primeng/iconfield';
import { InputIcon } from 'primeng/inputicon';
@Component({
  selector: 'app-engineer-dashboard',
  imports: [CommonModule, FormsModule, InputIcon, TableModule, IconField, Button, ButtonIcon],
  templateUrl: './engineer-dashboard.html',
  styleUrl: './engineer-dashboard.scss',
})
export class EngineerDashboard {
  aircraftList: any = [];
  ngOnInit() {
    this.aircraftList = [
      {
        aircraftId: 'A1001',
        aircraftType: 'Passenger',
        manufacturer: 'Boeing',
        scheduledDate: '2025-01-12',
        maintenanceStatus: 'PENDING',
        engineer: 'Sahil Dande',
      },
      {
        aircraftId: 'A1002',
        aircraftType: 'Cargo',
        manufacturer: 'Boeing',
        scheduledDate: '2025-10-12',
        maintenanceStatus: 'IN-PROGRESS',
        engineer: 'Aman Saklani',
      },
      {
        aircraftId: 'A1003',
        aircraftType: 'Business/Private Jet',
        manufacturer: 'ATR',
        scheduledDate: '2025-11-12',
        maintenanceStatus: 'COMPLETED',
        engineer: 'Shaurya Agarwal',
      },
      {
        aircraftId: 'A1003',
        aircraftType: 'Business/Private Jet',
        manufacturer: 'ATR',
        scheduledDate: '2025-11-12',
        maintenanceStatus: 'COMPLETED',
        engineer: 'Shaurya Agarwal',
      },
      {
        aircraftId: 'A1003',
        aircraftType: 'Business/Private Jet',
        manufacturer: 'ATR',
        scheduledDate: '2025-11-12',
        maintenanceStatus: 'COMPLETED',
        engineer: 'Shaurya Agarwal',
      },
      {
        aircraftId: 'A1003',
        aircraftType: 'Business/Private Jet',
        manufacturer: 'ATR',
        scheduledDate: '2025-11-12',
        maintenanceStatus: 'COMPLETED',
        engineer: 'Shaurya Agarwal',
      },
      {
        aircraftId: 'A1003',
        aircraftType: 'Business/Private Jet',
        manufacturer: 'ATR',
        scheduledDate: '2025-11-12',
        maintenanceStatus: 'COMPLETED',
        engineer: 'Shaurya Agarwal',
      },
      {
        aircraftId: 'A1003',
        aircraftType: 'Business/Private Jet',
        manufacturer: 'ATR',
        scheduledDate: '2025-11-12',
        maintenanceStatus: 'COMPLETED',
        engineer: 'Shaurya Agarwal',
      },
      {
        aircraftId: 'A1003',
        aircraftType: 'Business/Private Jet',
        manufacturer: 'ATR',
        scheduledDate: '2025-11-12',
        maintenanceStatus: 'COMPLETED',
        engineer: 'Shaurya Agarwal',
      },
      {
        aircraftId: 'A1003',
        aircraftType: 'Business/Private Jet',
        manufacturer: 'ATR',
        scheduledDate: '2025-11-12',
        maintenanceStatus: 'COMPLETED',
        engineer: 'Shaurya Agarwal',
      },
    ];
  }

  startMaintenance(aircraft: any) {
    aircraft.status = 'In-Progress';
  }
  completeMaintenance(aircraft: any) {
    aircraft.status = 'Completed';
  }
}
