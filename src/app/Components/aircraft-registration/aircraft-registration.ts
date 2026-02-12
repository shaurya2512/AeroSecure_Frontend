import { CommonModule } from '@angular/common';
import { Component } from '@angular/core';
import { FormControl, FormGroup, ReactiveFormsModule, Validators } from '@angular/forms';
import { RouterLink } from '@angular/router';
import { DataService } from '../../apis/data-service';
import { validate } from '@angular/forms/signals';
@Component({
  selector: 'app-aircraft-registration',
  imports: [ReactiveFormsModule, CommonModule, RouterLink],
  templateUrl: './aircraft-registration.html',
  styleUrl: './aircraft-registration.scss',
})
export class AircraftRegistration {
  // AircraftsRegistered: FormGroup = new FormGroup({
  //   aircraftId: new FormControl('', [
  //     Validators.required,
  //     Validators.minLength(5),
  //     Validators.maxLength(10),
  //   ]),
  //   aircraftModel: new FormControl('', [Validators.required]),
  //   manufacturer: new FormControl('', [Validators.required]),
  //   aircraftType: new FormControl('', [Validators.required]),
  //   currentLocation: new FormControl('', [Validators.required]),

  //   status: new FormControl('', [Validators.required]),
  //   registrationDate: new FormControl('', [Validators.required]),
  // });

  // temporaryVariable: any;
  // recentlyRegistered: any = [];

  // registerAircraft() {
  //   this.temporaryVariable = this.AircraftsRegistered.value;

  //   this.recentlyRegistered.push(this.AircraftsRegistered.value);
  // }

  AircraftsRegistered!: FormGroup;

  recentlyRegistered: any[] = [];
  showToast: boolean = false;

  constructor(private dataService: DataService) {}

  ngOnInit(): void {
    this.AircraftsRegistered = new FormGroup({
      aircraftId: new FormControl('', [
        Validators.required,
        Validators.minLength(5),
        Validators.maxLength(10),
      ]),

      aircraftModel: new FormControl('', [Validators.required]),
      manufacturer: new FormControl('', [Validators.required]),
      aircraftType: new FormControl('', [Validators.required]),
      currentLocation: new FormControl('', [Validators.required]),

      registrationDate: new FormControl('', [Validators.required]),
    });

    this.recentlyRegistered = this.dataService.getAircrafts();
  }

  registerAircraft() {
    if (this.AircraftsRegistered.invalid) return;

    //instead of this line
    //  this.dataService.addAircraft(this.AircraftsRegistered.value);
    //we are writing the below code just because we want the status by default as ACTIVE.

    const aricraftData = {
      ...this.AircraftsRegistered.value,
      status: 'ACTIVE',
    };

    this.dataService.addAircraft(aricraftData).subscribe({
      next: (res) => {
        console.log('Saved to SQL :', res);
        this.showToast = true;
        this.AircraftsRegistered.reset();
        setTimeout(() => (this.showToast = false), 2000);
      },
      error: (err) => console.error('Database error:', err),
    });

    this.recentlyRegistered = this.dataService.getAircrafts();

    //code before the spring backend

    // this.AircraftsRegistered.reset();
    // this.showToast = true;
    // setTimeout(() => {
    //   this.showToast = false;
    // }, 2000);
  }

  resetForm() {
    this.dataService.resetFormValues(this.AircraftsRegistered);
  }
}
