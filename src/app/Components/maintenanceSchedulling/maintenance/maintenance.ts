import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { DataService } from '../../../apis/data-service';
import { AssignTask } from '../assign-task/assign-task';
import { MaintenanceHeader } from '../maintenance-header/maintenance-header';

@Component({
  selector: 'app-maintenance',
  imports: [MaintenanceHeader, CommonModule, AssignTask],
  templateUrl: './maintenance.html',
  styleUrl: './maintenance.scss',
})
export class Maintenance implements OnInit {
  constructor(private schedule: DataService) {}
  scheduleDeatil: any = [];
  value: any;

  ngOnInit() {
    this.scheduleDeatil = this.schedule.aircraftDetail();
  }

  toggleState = () => {
    return this.schedule.getToggleState();
  };
}
