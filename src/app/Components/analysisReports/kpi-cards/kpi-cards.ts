import { CommonModule } from '@angular/common';
import { Component, OnInit } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { SelectModule } from 'primeng/select'; // The updated import
import { HttpClient } from '@angular/common/http';
import { AnalyticsService } from '../../../apis/analytics/analytics-service';

@Component({
  selector: 'app-kpi-cards',
  standalone: true,
  imports: [CommonModule, FormsModule, SelectModule],
  templateUrl: './kpi-cards.html',
  styleUrl: './kpi-cards.scss',
})
export class KpiCards implements OnInit {
  constructor(
    private analyticService: AnalyticsService,
    private http: HttpClient,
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
    this.analyticService.getAircraftForDropdown().subscribe({
      next: (data) => {
        this.aircraftOptions = data;
      },
      error: (err) => {
        console.error('Failed to load aircrafts', err);
      },
    });
  }

  onAircraftChange(event: any) {
    const aircraftId = event.value;
    if (aircraftId) {
      this.fetchAnalytics(aircraftId);
    }
  }

  fetchAnalytics(aircraftId: string) {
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
}
