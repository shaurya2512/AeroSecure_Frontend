import { HttpClient, HttpParams } from '@angular/common/http';
import { Injectable } from '@angular/core';
import { ArrowDownIcon } from 'primeng/icons/arrowdown';
import { Observable } from 'rxjs';

@Injectable({
  providedIn: 'root',
})
export class AnalyticsService {
  constructor(private http: HttpClient) {}

  private baseUrl = 'http://localhost:9090/api/analytics';

  private kpiUrl = 'http://localhost:9090/api/analytics/summary';

  private overallAvgUrl = 'http://localhost:9090/api/analytics/all';

  getKpiData(data: string): Observable<any> {
    const params = new HttpParams().set('id', data);
    return this.http.get<any>(this.kpiUrl, { params });
  }

  getAircraftForDropdown() {
    return this.http.get<any[]>(`${this.baseUrl}/dropdown-list`);
  }

  getOverallAverageDownTime(): Observable<string> {
    return this.http.get(this.overallAvgUrl, { responseType: 'text' });
  }

  getFleetChartData(): Observable<any[]> {
    return this.http.get<any[]>(`${this.baseUrl}/fleet-chart-data`);
  }
}
