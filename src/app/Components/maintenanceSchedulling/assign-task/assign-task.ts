import { Component, EventEmitter, OnInit, Output, signal } from '@angular/core';
import { CommonModule } from '@angular/common';
import {
  FormControl,
  FormGroup,
  FormsModule,
  Validators,
  ReactiveFormsModule,
} from '@angular/forms';
import { EngineerData } from '../engineerData.model';
import { MaintenanceService } from '../../../apis/maintenance/maintenance-service';
import { NewFleetTask } from '../newFleetTask.model';

@Component({
  selector: 'app-assign-task',
  imports: [CommonModule, FormsModule, ReactiveFormsModule],
  templateUrl: './assign-task.html',
  styleUrl: './assign-task.scss',
})
export class AssignTask implements OnInit {
  constructor(private maintenanceDetailService: MaintenanceService) {}

  primary = 'primary';
  taskData: any;
  engineerData = signal<EngineerData[]>([]);
  fleetDetail = signal<NewFleetTask[]>([]);

  ngOnInit() {
    this.maintenanceDetailService.getEngineersData().subscribe({
      next: (data) => {
        this.engineerData.set(data);
      },
    });

    this.maintenanceDetailService.getNewTask().subscribe({
      next: (data) => {
        this.fleetDetail.set(data);
      },
    });
  }

  maintenanceForm = new FormGroup({
    maintenanceScheduleDate: new FormControl('', Validators.required),
    maintenanceStatus: new FormControl('', Validators.required),
    fleetID: new FormControl('', Validators.required),
    engineerId: new FormControl('', Validators.required),
    requiredPart: new FormControl('', Validators.required),
  });

  @Output() newmessage = new EventEmitter<boolean>();
  showValue: boolean = true;

  @Output() updateMessage = new EventEmitter<boolean>();
  maintenanceUpdate: boolean = false;

  toggelState() {
    this.showValue = !this.showValue;
    this.newmessage.emit(this.showValue);
    this.maintenanceDetailService.toggleState();
    this.showValue = !this.showValue;
  }

  submit() {
    this.taskData = this.maintenanceForm.value;
    this.maintenanceDetailService.assignNewMaintenance(this.taskData).subscribe({
      next: (response) => console.log('Success!', response),
      error: (err) => console.log('Oops!', err),
    });
    this.maintenanceForm.reset();
    this.taskData = [];

    this.maintenanceUpdate = !this.maintenanceUpdate;
    this.updateMessage.emit(this.maintenanceUpdate);
    this.maintenanceUpdate = !this.maintenanceUpdate;
    console.log('maintenancevalue:', this.maintenanceUpdate);
  }
}
