import { Component, OnInit, signal } from '@angular/core';
import { CommonModule } from '@angular/common';
import { MaintenanceService } from '../../../apis/maintenance/maintenance-service';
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
  constructor(private maintenanceScheduleService: MaintenanceService) {}
  maintenanceScheduleDetail = signal<MaintenanceRecord[]>([]);
  newFleetTask = signal<NewFleetTask[]>([]);
  // value: any;

  ngOnInit() {
    this.maintenanceScheduleService.getMaintenanceTasks().subscribe({
      next: (data) => {
        this.maintenanceScheduleDetail.set(data);
      },
    });

    this.maintenanceScheduleService.getNewTask().subscribe({
      next: (data) => {
        this.newFleetTask.set(data);
      },
    });
  }
  // dataValue = this.maintenanceScheduleDeatil;

  toggleState = () => {
    return this.maintenanceScheduleService.getToggleState();
  };

  id = signal<string>('');
  show = signal<string>('');

  receivedata(num: string) {
    this.id.set(num);
    this.maintenanceScheduleService.getFilterData(this.id()).subscribe({
      next: (data) => {
        this.maintenanceScheduleDetail.set(data);
      },
    });
  }
}
