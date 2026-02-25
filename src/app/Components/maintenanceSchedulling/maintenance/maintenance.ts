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


  


  ngOnInit() {
    this.fetchMaintenanceTasks();
    this.maintenanceScheduleService.getMaintenanceTasks(this.pageNumber, this.pageSize).subscribe({
      next: (data) => {
        this.maintenanceScheduleDetail.set(data.content);
      },
    });

    this.maintenanceScheduleService.getNewTask().subscribe({
      next: (data) => {
        this.newFleetTask.set(data);
      },
    });
  }

  // Centralized fetch method
  fetchMaintenanceTasks() {
    this.maintenanceScheduleService
      .getMaintenanceTasks(this.pageNumber, this.pageSize)
      .subscribe({
        next: (data) => {
          this.maintenanceScheduleDetail.set(data.content);
          this.totalPages = data.totalPages; // Store total pages from backend
        },
        error: (err) => console.error('Error fetching tasks', err)
      });
  }

  // dataValue = this.maintenanceScheduleDeatil;

  toggleState = () => {
    return this.maintenanceScheduleService.getToggleState();
  };

  //updateting the maintenanceScheduleDetail when the new maintenance is assign
  maintenanceUpdate = signal<boolean>(false);
  updateMaintenanceDetail(bolValue: boolean) {
    this.maintenanceUpdate.set(bolValue);
   // If the assignment was successful, refresh the list
  if (bolValue === true) {
    // Reset to page 0 so the user sees the newly assigned task immediately
    this.pageNumber = 0; 
    
    // Reused the centralized fetch method instead of rewriting the subscribe block
    this.fetchMaintenanceTasks();
  }
  }


  //update the new fleet task
  showValue = signal<boolean>(true);
  receivedValued(bolValue: boolean) {
    this.showValue.set(bolValue);
    if (this.showValue() === false) {
      setTimeout(() => {
        this.maintenanceScheduleService.getNewTask().subscribe({
          next: (data) => {
            this.newFleetTask.set(data);
          },
          error: (err) => console.error('Error refreshing tasks', err),
        });
      }, 300);
    }
  }

  //filtering maintenanceSchedule detail with id
  id = signal<string>('');
  receivedata(num: string) {
    this.id.set(num);
    this.maintenanceScheduleService.getFilterData(this.id()).subscribe({
      next: (data) => {

        this.maintenanceScheduleDetail.set(data);
        
      },
    });
  }

  //next and previous page function
  pageNumber: number = 0;
  pageSize: number = 4;
      totalPages: number = 0;

  nextpage() {

   
    if (this.pageNumber < this.totalPages - 1) {
      this.pageNumber++;
      this.fetchMaintenanceTasks();
    }
  }

  previousPage() {
  if (this.pageNumber > 0) {
      this.pageNumber--;
      this.fetchMaintenanceTasks();
    }
  }
}
