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

  loginObj = { emailId: '', password: '', loginType: '' };
  router = inject(Router);
  http = inject(HttpClient);

  showPassword = false;

  updateValue(form: NgForm) {
    if (form.invalid) return;

    const payload = { ...this.loginObj };

    localStorage.setItem('loginData', JSON.stringify(payload));

    switch (payload.loginType) {
      case 'Admin':
        this.router.navigate(['/admin']);
        break;

      case 'Manager':
        this.router.navigate([
          '/fleet-mana',
          'A320',
          'A320',
          'Airbus',
          'Passenger',
          'Delhi',
          'Active',
        ]);
        break;

      case 'Engineer':
        this.router.navigate(['/maintenance-load']);
        break;

      default:
        console.error('Invalid role selected');
    }
  }
}
