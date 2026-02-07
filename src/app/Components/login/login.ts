import { CommonModule } from '@angular/common';
import { HttpClient } from '@angular/common/http';
import { Component, signal, OnInit, OnDestroy, inject } from '@angular/core';
import { FormsModule, NgForm } from '@angular/forms';
import { Router } from '@angular/router';

@Component({
  selector: 'app-login',
  standalone: true,
  imports: [FormsModule, CommonModule],
  templateUrl: './login.html',
  styleUrls: ['./login.scss'],
})
export class Login implements OnInit, OnDestroy {
  images = [
    'https://photos.flightaware.com/photos/retriever/547e8960441e03c1f85309c6078452664e677ee6',
    '/assets/images/Aeroplane-2.jpg',
    '/assets/images/Aeroplane-1.jpg',
  ];

  index = signal(0);
  bgImage = signal('');
  nextBgImage = signal('');
  intervalId!: number;

  ngOnInit() {
    this.bgImage.set(this.buildBg(this.images[0]));

    this.intervalId = window.setInterval(() => {
      const nextIndex = (this.index() + 1) % this.images.length;
      this.nextBgImage.set(this.buildBg(this.images[nextIndex]));

      const slider = document.querySelector('.auth-image');
      slider?.classList.add('animate');

      setTimeout(() => {
        this.bgImage.set(this.nextBgImage());
        this.index.set(nextIndex);
        slider?.classList.remove('animate');
      }, 1000);
    }, 4500);
  }

  ngOnDestroy() {
    clearInterval(this.intervalId);
  }

  buildBg(img: string) {
    return `linear-gradient(rgba(30,27,53,.55), rgba(30,27,53,.55)), url(${img})`;
  }

  loginObj = { emailId: '', password: '' };
  router = inject(Router);

  http = inject(HttpClient);

  showPassword = false;

  // Keep your imports and existing properties (images, index, loginObj, etc.) exactly as they are.

  updateValue(form: NgForm) {
    if (form.invalid) return;

    const loginRequest = {
      username: this.loginObj.emailId,
      password: this.loginObj.password,
    };

    this.http.post<any>('http://localhost:9090/auth/login', loginRequest).subscribe({
      next: (response: any) => {
        // Response is now: { jwt: "...", userId: "...", role: "Admin" }

        if (response && response.jwt) {
          localStorage.setItem('token', response.jwt);

          // SECURITY FIX: We switch based on the BACKEND response, not the frontend dropdown
          // सुरक्षा सुधार: हम अब बैकएंड से आए रोल को चेक करेंगे, यूजर के सिलेक्शन को नहीं
          const userRole = response.role;

          switch (userRole) {
            case 'Admin':
              this.router.navigate(['/admin']);
              break;

            case 'Manager':
              this.router.navigate(['/maintenance-load']);
              break;

            case 'Engineer':
              this.router.navigate(['/eng-dash']);
              break;

            default:
              console.error('Unknown role received from backend:', userRole);
              alert('Login successful, but you have no assigned role.');
          }
        }
      },
      error: (error) => {
        console.error('Login Failed', error);
        alert('Invalid Credentials');
      },
    });
  }
}
