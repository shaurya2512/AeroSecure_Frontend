import { Component, inject } from '@angular/core';
import { Router, RouterLink } from '@angular/router';
import { CommonModule } from '@angular/common';
import { HttpClient } from '@angular/common/http';

@Component({
  selector: 'app-navbar',
  imports: [RouterLink, CommonModule],
  templateUrl: './navbar.html',
  styleUrl: './navbar.scss',
})
export class Navbar {
  // Inject HttpClient
  http = inject(HttpClient);
  router = inject(Router);

  logout() {
    this.http
      .post(
        'http://localhost:9090/auth/logout',
        {},
        {
          withCredentials: true, // Keep this! It deletes the cookie.
          responseType: 'text', // <--- ADD THIS LINE (The Fix)
        },
      )
      .subscribe({
        next: (response) => {
          // console.log('Logout success:', response); // Now you can see the text!
          alert(response);

          // Clear frontend data
          localStorage.removeItem('role');
          localStorage.removeItem('userId');

          // Redirect to Login
          this.router.navigate(['/']);
        },
        error: (err) => {
          console.error('Logout failed', err);
          // Force logout anyway
          localStorage.clear();
          this.router.navigate(['/']);
        },
      });
  }
}
