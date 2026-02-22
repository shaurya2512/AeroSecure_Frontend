import { CommonModule } from '@angular/common';
import { Component, signal, computed } from '@angular/core';
import { FormControl, FormGroup, ReactiveFormsModule, Validators } from '@angular/forms';
import { RouterLink } from '@angular/router';

import { AircraftService } from '../../apis/aircraft/aircraft-service';

//prime ng imports
import { InputTextModule } from 'primeng/inputtext';

@Component({
  selector: 'app-aircraft-registration',
  imports: [ReactiveFormsModule, CommonModule, RouterLink, InputTextModule],
  templateUrl: './aircraft-registration.html',
  styleUrl: './aircraft-registration.scss',
})
export class AircraftRegistration {
  

  AircraftsRegistered!: FormGroup;
  
recentlyRegistered = signal<any[]>([]);
  showToast: boolean = false;

 
  searchQuery = signal<string>(''); //signal for the search text bar of the primeng

  filteredAircrafts = computed(() => {
    const query = this.searchQuery().toLowerCase().trim();
    if (!query) return this.recentlyRegistered();

    return this.recentlyRegistered().filter(ac => 
      ac.aircraftId.toLowerCase().includes(query)
    );
  });

  constructor( private aircraftService : AircraftService) {}

  ngOnInit(): void {
    this.AircraftsRegistered = new FormGroup({
      aircraftId: new FormControl('', [
        Validators.required,
        Validators.pattern('^[A-Z][0-9]{4}$')
      ]),

      aircraftModel: new FormControl('', [Validators.required]),
      manufacturer: new FormControl('', [Validators.required]),
      aircraftType: new FormControl('', [Validators.required]),
      currentLocation: new FormControl('', [Validators.required]),

      registrationDate: new FormControl('', [Validators.required]),


    });

   this.fetchAircrafts();
  }

 
 
 
 
  //This method will updated the searched aircraft signal as the user types

  onSearchChange(event: Event) {
    const input = event.target as HTMLInputElement;
    this.searchQuery.set(input.value);
  }


fetchAircrafts() {
  this.aircraftService.getAllAircrafts().subscribe({
    next: (data) => {
      console.log('Data received from DB:', data); // Add this!
      this.recentlyRegistered.set(data);
    },
    error: (err) => console.error('Fetch error:', err)
  });
}




registerAircraft() {
    if (this.AircraftsRegistered.invalid) return;

    const aricraftData = {
      ...this.AircraftsRegistered.value,
      status: 'ACTIVE',
    };



    this.aircraftService.addAircraft(aricraftData).subscribe({
      next: (res) => {
        console.log('Saved to SQL :', res);
        this.showToast = true;
        this.AircraftsRegistered.reset();

        this.fetchAircrafts();
        setTimeout(() => (this.showToast = false), 2000);
      },
      error: (err) => console.error('Database error:', err),
    });
    
  }

  resetForm() {
    this.aircraftService.resetFormValues(this.AircraftsRegistered);
  }
}
