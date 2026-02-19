import { Component, OnInit, signal } from '@angular/core';
import { CommonModule } from '@angular/common';
import { DataService } from '../../../apis/data-service';
import { AssignTask } from '../assign-task/assign-task';
import { MaintenanceHeader } from '../maintenance-header/maintenance-header';
import { MaintenanceRecord } from '../maintenance.model';
import { NewFleetTask } from '../newFleetTask.model';

@Component({
  selector: 'app-maintenance',
  imports: [MaintenanceHeader, CommonModule, AssignTask],
  standalone: true,
  templateUrl: './maintenance.html',
  styleUrl: './maintenance.scss',
})
export class Maintenance implements OnInit {
  constructor(private maintenanceScheduleService: DataService) {}
  maintenanceScheduleDetail = signal<MaintenanceRecord[]>([]);
  newFleetTask = signal<NewFleetTask[]>([]);
  // value: any;

  ngOnInit() {
    this.maintenanceScheduleService.getMaintenanceTasks().subscribe({
      next: (data) => {
        this.maintenanceScheduleDetail.set(data);
        console.log('Data received :', this.maintenanceScheduleDetail);
      },
    });

    this.maintenanceScheduleService.getNewTask().subscribe({
      next: (data) => {
        this.newFleetTask.set(data);
        console.log('received new task:', this.newFleetTask);
      },
    });
  }
  // dataValue = this.maintenanceScheduleDeatil;

  toggleState = () => {
    return this.maintenanceScheduleService.getToggleState();
  };
}
