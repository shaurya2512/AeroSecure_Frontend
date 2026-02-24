import { HttpClient, HttpParams } from '@angular/common/http';
import { Injectable } from '@angular/core';
import { Observable } from 'rxjs';
import { MaintenanceRecord } from '../../Components/maintenanceSchedulling/maintenance.model';
import { EngineerData } from '../../Components/maintenanceSchedulling/engineerData.model';
import { NewFleetTask } from '../../Components/maintenanceSchedulling/newFleetTask.model';
import { PageResponse } from '../../Components/maintenanceSchedulling/maintenancePage.model';

@Injectable({
  providedIn: 'root',
})
export class MaintenanceService {
  update(): string {
    throw new Error('Method not implemented.');
  }

  private getFilterMaintenanceDataUrl =
    'http://localhost:9090/api/maintenanceSchedulling/filterData';

  private getNewTaskUrl = 'http://localhost:9090/api/maintenanceSchedulling/newTask';

  private getEngineerDataUrl = 'http://localhost:9090/api/engineer/engineerRead';

  private getMaintenanceDataUrl =
    'http://localhost:9090/api/maintenanceSchedulling/maintenancedataRead';

  private postMaintenanceDataUrl =
    'http://localhost:9090/api/maintenanceSchedulling/maintenanceCreate';

  constructor(private http: HttpClient) {}

  getFilterData(id: string): Observable<MaintenanceRecord[]> {
    const params = new HttpParams().set('id', id);
    return this.http.get<MaintenanceRecord[]>(this.getFilterMaintenanceDataUrl, { params });
  }

  //for getting data from the database
  getMaintenanceTasks(page: number, size: number): Observable<PageResponse<MaintenanceRecord>> {
    const params = new HttpParams().set('page', page).set('size', size);
    return this.http.get<PageResponse<MaintenanceRecord>>(this.getMaintenanceDataUrl, { params });
  }

  //for posting data to the database
  assignNewMaintenance(taskData: any): Observable<any> {
    return this.http.post(this.postMaintenanceDataUrl, taskData);
  }

  //for getting engineers record from the database
  getEngineersData(): Observable<EngineerData[]> {
    return this.http.get<EngineerData[]>(this.getEngineerDataUrl);
  }

  //for getting new fleet task from the database

  getNewTask(): Observable<NewFleetTask[]> {
    return this.http.get<NewFleetTask[]>(this.getNewTaskUrl);
  }

  //for showing the assigned form
  private isToggled: boolean = false;

  toggleState() {
    this.isToggled = !this.isToggled;
  }

  getToggleState() {
    return this.isToggled;
  }
}
