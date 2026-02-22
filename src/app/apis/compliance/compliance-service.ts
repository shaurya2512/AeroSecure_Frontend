import { HttpClient } from '@angular/common/http';
import { inject, Injectable } from '@angular/core';
import { Observable } from 'rxjs';

@Injectable({
  providedIn: 'root',
})
export class ComplianceService {
  private http = inject(HttpClient);

  private url = 'http://localhost:9090/api';

  public newMaintenance: any[] = [];

  // Get New Maintenance Data
  getNewMaintenance(): Observable<any[]> {
    return this.http.get<any[]>(`${this.url}/newMaintenance`);
  }

  // Get Compliance Record
  getComplianceRecord(): Observable<any[]> {
    return this.http.get<any[]>(`${this.url}/getAllCompliance`);
  }

  // Create Compliance
  addCompliance(data: any): Observable<any> {
    return this.http.post(`${this.url}/create`, data, { responseType: 'text' });
  }

  getStatsCompliance(): Observable<any[]> {
    return this.http.get<any[]>(`${this.url}/statsCompliance`);
  }
}
