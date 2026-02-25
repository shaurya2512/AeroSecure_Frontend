import { CommonModule } from '@angular/common';
import { Component, signal, computed } from '@angular/core';
import { FormControl, FormGroup, ReactiveFormsModule, Validators } from '@angular/forms';
import { RouterLink } from '@angular/router';

import { AircraftService } from '../../apis/aircraft/aircraft-service';

//prime ng imports
import { InputTextModule } from 'primeng/inputtext';
import { RegisteredAircraftsRecord } from './aircraft.registration.model';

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

    registeredAircraftsModel = signal<RegisteredAircraftsRecord[]>([]);

    totalPages: number = 0;


allAircraftsForSearch = signal<any[]>([]); // New signal to hold all aircrafts for searching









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

    
      this.loadSearchMasterList();

   this.fetchAircrafts();
  }

 




 

  
//getting all the registered aircrafts
    loadSearchMasterList() {
  // We call page 0 with a very large size (e.g., 1000) 
  // to get most of your records into memory
  this.aircraftService.getAllAircrafts(0, 1000).subscribe({
    next: (data) => this.allAircraftsForSearch.set(data.content),
    error: (err) => console.error('Search preload error:', err)
  });
}




  filteredAircrafts = computed(() => {
   const query = this.searchQuery().toLowerCase().trim();
  
  // If no search, show the current paginated view
  if (!query) {
    return this.recentlyRegistered();
  }

  // If searching, look through the master list (all pages)
  return this.allAircraftsForSearch().filter(ac => 
    ac.aircraftId.toLowerCase().includes(query)
  );
  });



 
 
  //This method will updated the searched aircraft signal as the user types

  onSearchChange(event: Event) {
    const input = event.target as HTMLInputElement;
    this.searchQuery.set(input.value);
  }







fetchAircrafts() {
  this.aircraftService.getAllAircrafts(this.pageNumber, this.pageSize).subscribe({
    next: (data) => {
      console.log('Data received from DB:', data.content);

      // update this signal so the table sees it
      this.recentlyRegistered.set(data.content);
      this.totalPages = data.totalPages;
  
    },
    error: (err) => console.error('Fetch error:', err)
  });
}



  //next and previous page function
  pageNumber: number = 0;
  pageSize: number = 4;
  nextpage() {
    
   if (this.pageNumber < this.totalPages - 1) {
    this.pageNumber++;
    this.fetchAircrafts();
  } else {
    console.warn('You are already on the last page');
  }
  }

  previousPage() {


    if (this.pageNumber > 0) {
    this.pageNumber--;
    this.fetchAircrafts();
  } else {
    console.warn('Already on the first page');
  }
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

        //refresh all the records by fetching them again
        this.fetchAircrafts();

        // refresh the search master list
      this.loadSearchMasterList();
     
        setTimeout(() => (this.showToast = false), 2000);
      },
      error: (err) => console.error('Database error:', err),
    });
    
  }





  resetForm() {
    this.aircraftService.resetFormValues(this.AircraftsRegistered);
  }
}
