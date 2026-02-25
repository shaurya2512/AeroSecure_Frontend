import { Component, inject, signal } from '@angular/core';
import { Router, RouterLink } from '@angular/router';
import { CommonModule } from '@angular/common';
import { HttpClient } from '@angular/common/http';
import { PopoverModule } from 'primeng/popover';

@Component({
  selector: 'app-navbar',
  imports: [RouterLink, CommonModule, PopoverModule],
  templateUrl: './navbar.html',
  styleUrl: './navbar.scss',
})
export class Navbar {
  http = inject(HttpClient);
  router = inject(Router);

  firstName = signal<string>('');
  lastName = signal<string>('');
  role = signal<string>('');

  baseUrl = 'http://localhost:9090/auth';

  ngOnInit() {
    this.http.get<any>(`${this.baseUrl}/getUserData`).subscribe({
      next: (data) => {
        this.firstName.set(data.firstName);
        this.lastName.set(data.lastName);
        this.role.set(data.role);
      },
      error: (err) => {
        console.error('Failed to load user profile', err);
      },
    });
  }

  logout() {
    this.http
      .post(
        `${this.baseUrl}/public/logout`,
        {},
        {
          withCredentials: true,
          responseType: 'text',
        },
      )
      .subscribe({
        next: (response) => {
          alert(response);

          localStorage.removeItem('role');
          localStorage.removeItem('userId');

          this.router.navigate(['/']);
        },
        error: (err) => {
          console.error('Logout failed', err);
          localStorage.clear();
          this.router.navigate(['/']);
        },
      });
  }
}
