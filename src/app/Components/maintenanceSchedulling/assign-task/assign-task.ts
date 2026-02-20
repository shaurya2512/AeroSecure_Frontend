import { Component, OnInit, signal } from '@angular/core';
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

  ngOnInit() {
    this.maintenanceDetailService.getEngineersData().subscribe({
      next: (data) => {
        this.engineerData.set(data);
      },
    });
  }

  maintenanceForm = new FormGroup({
    maintenanceScheduleDate: new FormControl('', Validators.required),
    maintenanceStatus: new FormControl('', Validators.required),
    fleet_id: new FormControl('', Validators.required),
    engineer_id: new FormControl('', Validators.required),
  });

  toggelState() {
    this.maintenanceDetailService.toggleState();
  }

  submit() {
    this.taskData = this.maintenanceForm.value;
    this.maintenanceDetailService.assignNewMaintenance(this.taskData).subscribe({
      next: (response) => console.log('Success!', response),
      error: (err) => console.log('Oops!', err),
    });
    this.maintenanceForm.reset();
    this.taskData = [];
  }
}
