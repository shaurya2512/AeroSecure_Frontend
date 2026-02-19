import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';

@Injectable({
  providedIn: 'root',
})
export class EngineerService {
  private baseUrl = 'http://localhost:9090/api/maintenance'; // Matches your Backend Controller

  constructor(private http: HttpClient) {}

  // Calls the /start/{id} endpoint
  startTask(id: number): Observable<string> {
    return this.http.put(`${this.baseUrl}/start/${id}`, {}, { responseType: 'text' });
  }

  // Calls the /end/{id} endpoint
  endTask(id: number): Observable<string> {
    return this.http.put(`${this.baseUrl}/end/${id}`, {}, { responseType: 'text' });
  }

  // Gets all tasks to refresh the table
  getAllTasks(): Observable<any[]> {
    return this.http.get<any[]>(`${this.baseUrl}/all`);
  }
}
