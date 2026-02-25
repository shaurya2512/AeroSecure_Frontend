import { Injectable, inject } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { tap } from 'rxjs/operators';

@Injectable({
  providedIn: 'root',
})
export class AuthService {
  private http = inject(HttpClient);
  private apiUrl = 'http://localhost:9090/auth/public'; // Your Backend URL

  login(credentials: any) {
    return this.http.post<any>(`${this.apiUrl}/login`, credentials).pipe(
      tap((response) => {
        if (response.jwt) {
          localStorage.setItem('token', response.jwt);
        }
      }),
    );
  }

  getToken() {
    return localStorage.getItem('token');
  }
}
