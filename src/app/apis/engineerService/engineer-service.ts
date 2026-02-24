import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';

@Injectable({
  providedIn: 'root',
})
export class EngineerService {
  private baseUrl = 'http://localhost:9090/api/engineer';

  constructor(private http: HttpClient) {}

  startTask(id: number): Observable<string> {
    return this.http.put(`${this.baseUrl}/start/${id}`, {}, { responseType: 'text' });
  }

  endTask(id: number): Observable<string> {
    return this.http.put(`${this.baseUrl}/end/${id}`, {}, { responseType: 'text' });
  }

  getAllTasks(): Observable<any[]> {
    return this.http.get<any[]>(`${this.baseUrl}/all`);
  }
}
