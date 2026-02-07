import { CommonModule } from '@angular/common';
import { Component } from '@angular/core';
import { FormControl, FormGroup, ReactiveFormsModule, Validators } from '@angular/forms';
import { RouterLink } from '@angular/router';
import { DataService } from '../../apis/data-service';
import { validate } from '@angular/forms/signals';
import { HttpClient } from '@angular/common/http';
@Component({
  selector: 'app-aircraft-registration',
  imports: [ReactiveFormsModule, CommonModule, RouterLink],
  templateUrl: './aircraft-registration.html',
  styleUrl: './aircraft-registration.scss',
})
export class AircraftRegistration {
  AircraftsRegistered!: FormGroup;

  // 1. Change type to Array
  recentlyRegistered: any[] = [];
  showToast: boolean = false;

  constructor(
    private dataService: DataService,
    private http: HttpClient,
  ) {}

  ngOnInit(): void {
    this.AircraftsRegistered = new FormGroup({
      // Ideally, remove aircraftId from here if Backend generates it
      aircraftId: new FormControl(''),
      aircraftModel: new FormControl('', [Validators.required]),
      manufacturer: new FormControl('', [Validators.required]),
      aircraftType: new FormControl('', [Validators.required]),
      currentLocation: new FormControl('', [Validators.required]),
      registrationDate: new FormControl('', [Validators.required]),
    });

    // 2. Fetch data immediately when page loads
    this.getAllAircrafts();
  }

  // Helper function to get data
  getAllAircrafts() {
    const url = 'http://localhost:9090/api/getAircrafts';
    this.http.get(url).subscribe(
      (data: any) => {
        // 3. Assign data directly (It is already a List)
        this.recentlyRegistered = data;
        console.log('Data fetched:', this.recentlyRegistered);
      },
      (error) => {
        console.error('Error fetching data:', error);
      },
    );
  }

  registerAircraft() {
    if (this.AircraftsRegistered.invalid) {
      alert('Form is invalid!');
      return;
    }

    const aircraftData = {
      ...this.AircraftsRegistered.value,
      status: 'ACTIVE',
    };

    // Remove ID if it's empty so Backend generates a new one
    if (!aircraftData.aircraftId) {
      delete aircraftData.aircraftId;
    }

    const url = 'http://localhost:9090/api/aircrafts';

    this.http.post(url, aircraftData).subscribe(
      (response) => {
        alert('Data Saved in MySQL!');

        // 4. Call GET only AFTER POST is successful
        this.getAllAircrafts();

        this.AircraftsRegistered.reset();
        this.showToast = true;
        setTimeout(() => {
          this.showToast = false;
        }, 2000);
      },
      (error) => {
        alert('Error connecting to Backend');
        console.error('Error:', error);
      },
    );
  }
}
