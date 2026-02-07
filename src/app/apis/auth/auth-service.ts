import { Injectable, inject } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { tap } from 'rxjs/operators';

@Injectable({
  providedIn: 'root',
})
export class AuthService {
  private http = inject(HttpClient);
  private apiUrl = 'http://localhost:9090/auth'; // Your Backend URL

  // Login Method
  login(credentials: any) {
    return this.http.post<any>(`${this.apiUrl}/login`, credentials).pipe(
      tap((response) => {
        // Save the token to LocalStorage when login is successful
        // लॉगिन सफल होने पर टोकन को LocalStorage में सेव करें
        if (response.jwt) {
          localStorage.setItem('token', response.jwt);
        }
      }),
    );
  }

  // Helper to get token
  getToken() {
    return localStorage.getItem('token');
  }
}
