import { CommonModule } from '@angular/common';
import { ChangeDetectorRef, Component, OnInit, signal } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { TableModule } from 'primeng/table';
import { Button } from 'primeng/button';
import { IconField } from 'primeng/iconfield';
import { InputIcon } from 'primeng/inputicon';
import { EngineerService } from '../../apis/engineerService/engineer-service';
@Component({
  selector: 'app-engineer-dashboard',
  standalone: true, // Based on your imports list
  imports: [CommonModule, FormsModule, InputIcon, TableModule, IconField, Button],
  templateUrl: './engineer-dashboard.html',
  styleUrls: ['./engineer-dashboard.scss'],
})
export class EngineerDashboard implements OnInit {
  aircraftList: any[] = [];

  // constructor(private engnineerService: EngineerService) {}
  constructor(
    private engnineerService: EngineerService,
    private cdr: ChangeDetectorRef,
  ) {}

  ngOnInit() {
    this.loadTasks();
  }

  // Fetch real data from Backend
  loadTasks() {
    this.engnineerService.getAllTasks().subscribe({
      next: (data) => {
        this.aircraftList = data;
        // 3. Manually trigger a check to stop the NG0100 error
        this.cdr.detectChanges();
      },
      error: (err) => console.error('Error fetching tasks', err),
    });
  }

  startMaintenance(aircraft: any) {
    // Calls Backend PutMapping: /api/maintenance/start/{id}
    this.engnineerService.startTask(aircraft.maintenanceId).subscribe({
      next: () => {
        console.log('Task Started');
        this.loadTasks(); // Refresh table to show "IN-PROGRESS" and save timestamp
      },
    });
  }

  completeMaintenance(aircraft: any) {
    // Calls Backend PutMapping: /api/maintenance/end/{id}
    this.engnineerService.endTask(aircraft.maintenanceId).subscribe({
      next: () => {
        console.log('Task Completed');
        this.loadTasks(); // Refresh table to show "COMPLETED" and save timestamp
        // This is where your reporting module will eventually trigger!
      },
    });
  }
}
