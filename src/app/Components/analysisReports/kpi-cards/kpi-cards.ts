import { CommonModule } from '@angular/common';
import { Component, computed, OnInit, signal } from '@angular/core';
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
  overallAverageDownTime = signal<any>('');

  downtime = signal<string>('0 hrs');
  mtbf = signal<string>('0 hrs');
  compliance = signal<string>('0%');

  kpis = computed(() => [
    { title: 'Downtime', value: this.downtime(), color: 'blue' },
    { title: 'MTBF', value: this.mtbf(), color: 'green' },
    { title: 'Compliance Score', value: this.compliance(), color: 'yellow' },
  ]);

  ngOnInit() {
    this.loadAircraftList();
    this.fetchOverallAverageDownTime();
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
    setTimeout(() => {
      this.analyticService.getKpiData(this.selectedAircraft.value).subscribe({
        next: (data) => {
          this.downtime.set(data.downtime || '0 hrs');
          this.mtbf.set(data.mtbf || '0 hrs');
          this.compliance.set(data.compliance || '0 %');
        },
        error: (err) => {
          console.error('Error fetching analytics:', err);
        },
      });
    });
  }

  fetchOverallAverageDownTime() {
    this.analyticService.getOverallAverageDownTime().subscribe({
      next: (rawData: string) => {
        const cleanValue = rawData.replace('{downtime : =', '').replace('}', '').trim();

        console.log('cleaned data:', cleanValue);

        this.downtime.set(cleanValue);
        this.mtbf.set('0 hrs');
        this.compliance.set('0 %');
      },
      error: (err) => console.error('Fetch error:', err),
    });
  }
}

