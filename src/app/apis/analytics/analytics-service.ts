import { HttpClient } from '@angular/common/http';
import { Injectable } from '@angular/core';

@Injectable({
  providedIn: 'root',
})
export class AnalyticsService {
  constructor(private http: HttpClient) {}

  private baseUrl = 'http://localhost:9090/api/analytics';

  getAircraftForDropdown() {
    return this.http.get<any[]>(`${this.baseUrl}/dropdown-list`);
  }
}
