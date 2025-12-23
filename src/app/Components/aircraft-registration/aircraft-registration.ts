import { CommonModule } from '@angular/common';
import { Component } from '@angular/core';
import { FormControl, FormGroup, ReactiveFormsModule, Validators } from '@angular/forms';
import { RouterLink } from "@angular/router";
@Component({
  selector: 'app-aircraft-registration',
  imports: [ReactiveFormsModule, CommonModule, RouterLink],
  templateUrl: './aircraft-registration.html',
  styleUrl: './aircraft-registration.scss',
})
export class AircraftRegistration {
  AircraftsRegistered: FormGroup = new FormGroup({
    aircraftId: new FormControl('', [
      Validators.required,
      Validators.minLength(5),
      Validators.maxLength(10),
    ]),
    aircraftModel: new FormControl('', [Validators.required]),
    manufacturer: new FormControl('', [Validators.required]),
    aircraftType: new FormControl('', [Validators.required]),
    currentLocation: new FormControl('', [Validators.required]),

    status: new FormControl('', [Validators.required]),
    registrationDate: new FormControl('', [Validators.required]),
  });

  temporaryVariable: any;
  recentlyRegistered: any = [];

  registerAircraft() {
    this.temporaryVariable = this.AircraftsRegistered.value;

    this.recentlyRegistered.push(this.AircraftsRegistered.value);
  }
}
