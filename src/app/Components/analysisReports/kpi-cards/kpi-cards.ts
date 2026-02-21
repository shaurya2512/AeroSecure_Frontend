// import { CommonModule } from '@angular/common';
// import { Component } from '@angular/core';

// @Component({
//   selector: 'app-kpi-cards',
//   imports: [CommonModule],
//   templateUrl: './kpi-cards.html',
//   styleUrl: './kpi-cards.scss',
// })
// export class KpiCards {
//   kpis = [
//     {
//       title: 'Downtime',
//       value: '94.25%',
//       color: 'blue',
//     },
//     {
//       title: 'MTBF',
//       value: '850 hrs',
//       color: 'green',
//     },
//     {
//       title: 'Compliance Score',
//       value: 'LOW(2)',
//       color: 'yellow',
//     },
//   ];
// }

import { CommonModule } from '@angular/common';
import { Component, OnInit } from '@angular/core';
import { FormsModule } from '@angular/forms'; 
import { SelectModule } from 'primeng/select'; // The updated import
import { AircraftService } from '../../../apis/aircraft/aircraft-service';
import { HttpClient } from '@angular/common/http';

@Component({
  selector: 'app-kpi-cards',
  standalone: true,
  imports: [CommonModule, FormsModule, SelectModule], // Add Select here
  templateUrl: './kpi-cards.html',
  styleUrl: './kpi-cards.scss',
})
export class KpiCards implements OnInit {


  // . We inject both the aircraftService and the httpClient
  constructor(
    private aircraftService: AircraftService,
    private http: HttpClient 
  ) {}

  aircraftOptions: any[] = [];
  selectedAircraft: any = null;

  kpis = [
    { title: 'Downtime', value: '0 hrs', color: 'blue' },
    { title: 'MTBF', value: '0 hrs', color: 'green' },
    { title: 'Compliance Score', value: '0%', color: 'yellow' },
  ];

  ngOnInit() {
    this.loadAircraftList();
  }

  loadAircraftList() {
    this.aircraftService.getAircraftForDropdown().subscribe({
      next: (data) => {
        this.aircraftOptions = data; // Fills the dropdown with real DB data
      },
      error: (err) => {
        console.error('Failed to load aircrafts', err);
      }
    });
  }

  onAircraftChange(event: any) {

    const aircraftId = event.value; // event.value contains the ID like 'A1001'
    if (aircraftId) {
      this.fetchAnalytics(aircraftId);
    }
    
  }

  fetchAnalytics(aircraftId: string) {
    // We will build this API call next to fill your cards with real math!
    console.log('Fetching live analytics for:', aircraftId);

    this.http.get<any>(`http://localhost:9090/api/analytics/summary/${aircraftId}`)
      .subscribe({
        next: (data) => {
          // Mapping backend JSON to our UI cards
          this.kpis[0].value = data.downtime;   // Updates Downtime
          this.kpis[1].value = data.mtbf;       // Updates MTBF
          this.kpis[2].value = data.compliance; // Updates Compliance Score
        },
        error: (err) => {
          console.error('Error fetching analytics:', err);
        }
      });
  }
  }


